"""
Planogram Compliance Engine

Implements robust real-world matching between:
- expected planogram rows (JSON)
- model detections (bbox + predicted label)

Key capabilities:
- label normalization
- fuzzy matching
- row clustering by Y coordinate
- left-to-right slot comparison
"""
from difflib import SequenceMatcher
import re
from statistics import median
from typing import Any, Dict, List, Tuple


# Default product catalog for revenue impact estimation
DEFAULT_PRODUCT_PRICES = {
    "Alpro-Soy-Milk": 120, "Arla-Ecological-Medium-Fat-Milk": 95,
    "Arla-Lactose-Medium-Fat-Milk": 110, "Arla-Medium-Fat-Milk": 85,
    "Arla-Standard-Milk": 75, "Bravo-Apple-Juice": 90,
    "Bravo-Orange-Juice": 90, "Garant-Ecological-Medium-Fat-Milk": 100,
    "Garant-Ecological-Standard-Milk": 90, "God-Morgon-Apple-Juice": 130,
    "God-Morgon-Orange-Juice": 130, "God-Morgon-Orange-Red-Grapefruit-Juice": 140,
    "God-Morgon-Red-Grapefruit-Juice": 140, "Juice-Fruit-Passion": 110,
    "Oatly-Oat-Milk": 150, "Oatly-Natural-Oatghurt": 160,
    "Tropicana-Apple-Juice": 180, "Tropicana-Golden-Grapefruit": 200,
    "Tropicana-Juice-Smooth": 190, "Tropicana-Mandarin-Morning": 195,
    "Valio-Vanilla-Yoghurt": 80, "Yoggi-Strawberry-Yoghurt": 70,
    "Yoggi-Vanilla-Yoghurt": 70, "Arla-Ecological-Sour-Cream": 65,
    "Arla-Sour-Cream": 55, "Arla-Sour-Milk": 60,
    "Garant-Sour-Cream": 50, "Garant-Sour-Milk": 55,
    "ICA-Sour-Cream": 45, "Valio-Gefilus": 90,
    "Apple-Braeburn": 40, "Apple-Golden-Delicious": 35,
    "Apple-Granny-Smith": 38, "Apple-Red-Delicious": 42,
    "Apple-Royal-Gala": 45, "Avocado": 80,
    "Banana": 30, "Kiwi": 50,
    "Lemon": 25, "Lime": 30,
    "Mango": 120, "Orange": 35,
    "Papaya": 150,
}

BBOX_COLORS = {
    "CORRECT": "green",
    "MISPLACED": "red",
    "MISSING": "yellow",
    "UNAUTHORIZED": "orange",
}


def normalize_label(label: str) -> str:
    """Normalize SKU names and model labels for robust comparison."""
    if label is None:
        return ""

    raw = str(label).strip().lower()
    compact = re.sub(r"[\s\-_]+", "", raw)
    compact = re.sub(r"[^a-z0-9]", "", compact)

    # Light canonicalization for common retail synonyms.
    if "cocacola" in compact or compact == "coke":
        return "coke"
    if compact.startswith("lays"):
        return "lays"

    return compact


def compute_similarity(a: str, b: str) -> float:
    """Compute fuzzy similarity score in [0, 1]."""
    na = normalize_label(a)
    nb = normalize_label(b)

    if not na or not nb:
        return 0.0
    if na == nb:
        return 1.0

    ratio = SequenceMatcher(None, na, nb).ratio()
    contains_bonus = 0.85 if (na in nb or nb in na) else 0.0
    return max(ratio, contains_bonus)


def _bbox_to_xyxy(bbox: List[float]) -> Tuple[float, float, float, float]:
    """Support both [x1,y1,x2,y2] and [x,y,w,h] formats."""
    if len(bbox) < 4:
        return 0.0, 0.0, 0.0, 0.0

    x1, y1, x2_or_w, y2_or_h = [float(v) for v in bbox[:4]]

    # Heuristic: if third/fourth values are smaller than starting coordinates,
    # treat as width/height.
    if x2_or_w <= x1 or y2_or_h <= y1:
        return x1, y1, x1 + max(0.0, x2_or_w), y1 + max(0.0, y2_or_h)
    return x1, y1, x2_or_w, y2_or_h


def _flatten_detections(detections: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Expand model detections into one record per bbox with best-available label."""
    flattened = []

    for det in detections or []:
        label = (
            det.get("predicted_label")
            or det.get("label")
            or det.get("class_name")
            or det.get("product_name")
            or det.get("productId")
            or ""
        )

        bboxes = []
        if isinstance(det.get("bbox"), list):
            bboxes = [det.get("bbox")]
        elif isinstance(det.get("boundingBoxes"), list) and det.get("boundingBoxes"):
            bboxes = det.get("boundingBoxes")

        # If no boxes are available, create synthetic slots so matching still runs.
        if not bboxes:
            count = max(1, int(det.get("count", 1)))
            bboxes = [[i * 10.0, 0.0, i * 10.0 + 8.0, 8.0] for i in range(count)]

        for bbox in bboxes:
            x1, y1, x2, y2 = _bbox_to_xyxy(bbox)
            cx = (x1 + x2) / 2.0
            cy = (y1 + y2) / 2.0
            flattened.append(
                {
                    "label": str(label),
                    "normalized_label": normalize_label(str(label)),
                    "bbox": [round(x1, 2), round(y1, 2), round(x2, 2), round(y2, 2)],
                    "cx": cx,
                    "cy": cy,
                    "h": max(1.0, y2 - y1),
                }
            )

    return flattened


def group_into_rows(
    detections: List[Dict[str, Any]], image_height: int = 480, row_tolerance: float = None
) -> List[List[Dict[str, Any]]]:
    """
    Group detections into shelf rows using Y clustering and sort each row by X.
    """
    if not detections:
        return []

    sorted_by_y = sorted(detections, key=lambda d: d["cy"])
    heights = [d.get("h", 24.0) for d in sorted_by_y]
    median_h = median(heights) if heights else 24.0
    tol = row_tolerance if row_tolerance is not None else max(18.0, median_h * 0.9, image_height * 0.06)

    clusters = []
    for det in sorted_by_y:
        if not clusters:
            clusters.append({"center": det["cy"], "items": [det]})
            continue

        last = clusters[-1]
        if abs(det["cy"] - last["center"]) <= tol:
            last["items"].append(det)
            last["center"] = sum(i["cy"] for i in last["items"]) / len(last["items"])
        else:
            clusters.append({"center": det["cy"], "items": [det]})

    rows = []
    for cl in clusters:
        rows.append(sorted(cl["items"], key=lambda d: d["cx"]))

    return rows


def _layout_to_rows(layout: List[Dict[str, Any]]) -> List[List[str]]:
    """Backward-compatible conversion from flat layout to row arrays."""
    if not layout:
        return []

    ordered = sorted(layout, key=lambda x: int(x.get("position", 9999)))
    row = []
    for item in ordered:
        sku = str(item.get("productId", "")).strip()
        facing = max(1, int(item.get("facing", 1)))
        for _ in range(facing):
            row.append(sku)
    return [row] if row else []


def extract_planogram_rows(
    planogram: Dict[str, Any], store_id: str = None, aisle: str = None, shelf_id: str = None
) -> List[List[str]]:
    """Extract rows from multiple supported planogram JSON formats."""
    if not planogram:
        return []

    if isinstance(planogram.get("rows"), list):
        return planogram.get("rows")

    if isinstance(planogram.get("layout"), list):
        return _layout_to_rows(planogram.get("layout"))

    stores = planogram.get("stores")
    if isinstance(stores, list):
        for store in stores:
            sid = store.get("store_id") or store.get("storeId")
            if store_id and sid != store_id:
                continue

            for aisle_obj in store.get("aisles", []):
                aid = aisle_obj.get("aisle_id") or aisle_obj.get("aisleId")
                if aisle and aid != aisle:
                    continue

                for shelf in aisle_obj.get("shelves", []):
                    shid = shelf.get("shelf_id") or shelf.get("shelfId")
                    if shelf_id and shid != shelf_id:
                        continue
                    rows = shelf.get("rows")
                    if isinstance(rows, list):
                        return rows

    return []


def expand_planogram_documents(payload: Dict[str, Any]) -> List[Dict[str, Any]]:
    """Expand payload into normalized shelf-level documents for DB storage."""
    docs = []

    stores = payload.get("stores")
    if isinstance(stores, list):
        for store in stores:
            store_id = store.get("store_id") or store.get("storeId")
            for aisle_obj in store.get("aisles", []):
                aisle_id = aisle_obj.get("aisle_id") or aisle_obj.get("aisleId")
                for shelf in aisle_obj.get("shelves", []):
                    shelf_id = shelf.get("shelf_id") or shelf.get("shelfId")
                    rows = shelf.get("rows", [])
                    if store_id and aisle_id and shelf_id and isinstance(rows, list):
                        docs.append(
                            {
                                "store_id": store_id,
                                "aisle": aisle_id,
                                "shelfId": shelf_id,
                                "rows": rows,
                            }
                        )
        return docs

    shelf_id = payload.get("shelf_id") or payload.get("shelfId")
    store_id = payload.get("store_id") or payload.get("storeId")
    aisle = payload.get("aisle") or payload.get("aisle_id") or payload.get("aisleId")

    if shelf_id and isinstance(payload.get("rows"), list):
        docs.append({"store_id": store_id, "aisle": aisle, "shelfId": shelf_id, "rows": payload.get("rows")})
    elif shelf_id and isinstance(payload.get("layout"), list):
        docs.append(
            {
                "store_id": store_id,
                "aisle": aisle,
                "shelfId": shelf_id,
                "layout": payload.get("layout"),
                "rows": _layout_to_rows(payload.get("layout")),
            }
        )

    return docs


def match_planogram(
    planogram_rows: List[List[str]],
    detected_rows: List[List[Dict[str, Any]]],
    similarity_threshold: float = 0.70,
) -> Dict[str, Any]:
    """Compare detected row grid against expected planogram rows."""
    result: Dict[str, Any] = {}
    violations = []

    total_slots = sum(len(r) for r in planogram_rows)
    correct_slots = 0

    max_rows = max(len(planogram_rows), len(detected_rows))
    for row_idx in range(max_rows):
        expected_row = planogram_rows[row_idx] if row_idx < len(planogram_rows) else []
        actual_row = detected_rows[row_idx] if row_idx < len(detected_rows) else []
        row_key = f"row_{row_idx + 1}"
        result[row_key] = []

        max_cols = max(len(expected_row), len(actual_row))
        for col_idx in range(max_cols):
            expected_label = expected_row[col_idx] if col_idx < len(expected_row) else None
            actual_det = actual_row[col_idx] if col_idx < len(actual_row) else None
            actual_label = actual_det.get("label") if actual_det else None
            sim = compute_similarity(expected_label or "", actual_label or "") if expected_label and actual_label else 0.0

            if expected_label and actual_label:
                if sim >= similarity_threshold:
                    status = "CORRECT"
                    correct_slots += 1
                else:
                    status = "MISPLACED"
                    violations.append(
                        {
                            "row": row_idx + 1,
                            "position": col_idx + 1,
                            "violation_type": "misplaced",
                            "expected_sku": expected_label,
                            "detected_sku": actual_label,
                            "revenue_impact": float(DEFAULT_PRODUCT_PRICES.get(expected_label, 100)),
                        }
                    )
            elif expected_label and not actual_label:
                status = "MISSING"
                violations.append(
                    {
                        "row": row_idx + 1,
                        "position": col_idx + 1,
                        "violation_type": "missing",
                        "expected_sku": expected_label,
                        "detected_sku": None,
                        "revenue_impact": float(DEFAULT_PRODUCT_PRICES.get(expected_label, 100)),
                    }
                )
            else:
                status = "UNAUTHORIZED"
                violations.append(
                    {
                        "row": row_idx + 1,
                        "position": col_idx + 1,
                        "violation_type": "unauthorized",
                        "expected_sku": None,
                        "detected_sku": actual_label,
                        "revenue_impact": 0.0,
                    }
                )

            result[row_key].append(
                {
                    "expected": expected_label,
                    "actual": actual_label,
                    "status": status,
                    "similarity": round(sim, 3),
                    "bbox": actual_det.get("bbox") if actual_det else None,
                    "bbox_color": BBOX_COLORS[status],
                }
            )

    compliance_score = round((correct_slots / total_slots) * 100, 2) if total_slots else 100.0
    shelf_health = "healthy" if compliance_score >= 85 else ("warning" if compliance_score >= 60 else "critical")

    return {
        **result,
        "compliance_score": compliance_score,
        "total_slots": total_slots,
        "correct_slots": correct_slots,
        "violations": violations,
        "shelf_health": shelf_health,
        "bbox_color_legend": BBOX_COLORS,
    }


def check_planogram_compliance(planogram: dict, detections: list, image_width: int = 640, image_height: int = 480):
    planogram_rows = extract_planogram_rows(planogram)
    if not planogram_rows:
        return {
            "compliance_score": 100.0,
            "total_slots": 0,
            "correct_slots": 0,
            "violations": [],
            "shelf_health": "healthy",
            "bbox_color_legend": BBOX_COLORS,
        }

    flattened = _flatten_detections(detections)
    grouped = group_into_rows(flattened, image_height=image_height)
    result = match_planogram(planogram_rows, grouped, similarity_threshold=0.70)

    # Convenience output for downstream consumers.
    result["detected_rows"] = [[d.get("normalized_label", "") for d in row] for row in grouped]
    result["expected_rows"] = [[normalize_label(sku) for sku in row] for row in planogram_rows]
    return result

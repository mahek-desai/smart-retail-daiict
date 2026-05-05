"""
Detection Service — Full pipeline: YOLO detection → ResNet classification → Annotated image
"""
import cv2
import numpy as np
from PIL import Image
from pathlib import Path
from datetime import datetime
import uuid
import os

from models.detector import detector
from models.classifier import classifier
from config import RESULTS_DIR, GROCERY_CLASSES


# Stock level classification based on detection density
STOCK_LEVELS = {
    "full": {"min_ratio": 0.6, "color": (0, 212, 170)},     # Green
    "low": {"min_ratio": 0.3, "color": (255, 215, 0)},       # Yellow
    "empty": {"min_ratio": 0.0, "color": (255, 71, 87)},     # Red
}


def analyze_shelf_image(image_path: str, store_id: str = "Store123", aisle: str = "A2", shelf: str = "S1"):
    """
    Full detection + classification pipeline on a shelf image.

    Returns:
        dict with detections, annotated image path, shelf status
    """
    # Step 1: YOLO Detection — find all products
    detections, raw_results = detector.detect(image_path)

    # Step 2: Load original image for cropping and annotation
    original_img = cv2.imread(image_path)
    if original_img is None:
        raise ValueError(f"Cannot read image: {image_path}")

    h, w = original_img.shape[:2]
    annotated_img = original_img.copy()

    # Step 3: Crop detected objects and classify with ResNet
    crops = []
    valid_detections = []

    for det in detections:
        x1, y1, x2, y2 = [int(v) for v in det["bbox"]]
        # Clamp to image bounds
        x1 = max(0, x1)
        y1 = max(0, y1)
        x2 = min(w, x2)
        y2 = min(h, y2)

        if x2 - x1 < 10 or y2 - y1 < 10:
            continue  # Skip tiny crops

        crop = original_img[y1:y2, x1:x2]
        crop_rgb = cv2.cvtColor(crop, cv2.COLOR_BGR2RGB)
        crop_pil = Image.fromarray(crop_rgb)
        crops.append(crop_pil)
        valid_detections.append(det)

    # Step 4: Batch classify all crops
    if crops:
        classifications = classifier.classify_batch(crops, top_k=3)
    else:
        classifications = []

    # Step 5: Merge detection + classification results
    enriched_detections = []
    class_counts = {}

    for i, det in enumerate(valid_detections):
        if i < len(classifications):
            cls_result = classifications[i]
            top_class = cls_result[0]["class"]
            top_conf = cls_result[0]["confidence"]
            det["class_name"] = top_class
            det["classification"] = cls_result

            class_counts[top_class] = class_counts.get(top_class, 0) + 1
        else:
            det["class_name"] = "Unknown"
            det["classification"] = []

        enriched_detections.append(det)

    # Step 6: Draw annotated bounding boxes on the image
    for det in enriched_detections:
        x1, y1, x2, y2 = [int(v) for v in det["bbox"]]
        cls_name = det["class_name"]
        yolo_conf = det["confidence"]
        cls_conf = det["classification"][0]["confidence"] if det["classification"] else 0

        # Color based on confidence
        if cls_conf > 0.7:
            color = (0, 212, 170)  # Green — high confidence
        elif cls_conf > 0.4:
            color = (255, 215, 0)  # Yellow — medium
        else:
            color = (255, 165, 0)  # Orange — low

        # Draw bounding box
        cv2.rectangle(annotated_img, (x1, y1), (x2, y2), color, 2)

        # Label background
        label = f"{cls_name} ({cls_conf:.0%})"
        label_size = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.45, 1)[0]
        cv2.rectangle(
            annotated_img,
            (x1, y1 - label_size[1] - 8),
            (x1 + label_size[0] + 4, y1),
            color,
            -1,
        )
        cv2.putText(
            annotated_img, label,
            (x1 + 2, y1 - 4),
            cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 1,
        )

    # Step 7: Save annotated image
    result_id = str(uuid.uuid4())[:8]
    timestamp_str = datetime.now().strftime("%Y%m%d_%H%M%S")
    annotated_filename = f"annotated_{timestamp_str}_{result_id}.jpg"
    annotated_path = os.path.join(RESULTS_DIR, annotated_filename)
    cv2.imwrite(annotated_path, annotated_img)

    # Step 8: Compute shelf status
    shelf_area = h * w
    total_bbox_area = sum(
        (det["bbox"][2] - det["bbox"][0]) * (det["bbox"][3] - det["bbox"][1])
        for det in enriched_detections
    )
    coverage_ratio = total_bbox_area / shelf_area if shelf_area > 0 else 0

    if coverage_ratio >= 0.5:
        stock_level = "full"
    elif coverage_ratio >= 0.25:
        stock_level = "low"
    else:
        stock_level = "empty"

    # Group detections by productId
    class_groups = {}
    for det in enriched_detections:
        pid = f"prod_{abs(hash(det.get('class_name', 'Unknown'))) % 43 + 1}" # mock mapping
        if pid not in class_groups:
            class_groups[pid] = {
                "productId": pid,
                "label": det.get("class_name", "Unknown"),
                "count": 0,
                "confidence": 0.0,
                "boundingBoxes": [],
            }
        class_groups[pid]["count"] += 1
        conf = det["classification"][0]["confidence"] if det.get("classification") else det.get("confidence", 0)
        class_groups[pid]["confidence"] = max(class_groups[pid]["confidence"], conf)
        class_groups[pid]["boundingBoxes"].append(det["bbox"])

    final_detections = list(class_groups.values())
    
    # Store additional UI data for backward compatibility while honoring schema
    shelf_status = {
        "stock_level": stock_level,
        "coverage_ratio": round(coverage_ratio, 4),
        "total_products_detected": len(enriched_detections),
        "unique_classes": len(class_counts),
        "class_distribution": class_counts,
    }

    return {
        "_id": result_id,
        "shelfId": shelf,
        "store_id": store_id,  # Kept for compatibility
        "aisle": aisle,        # Kept for compatibility
        "imageUrl": annotated_filename,
        "annotated_filename": annotated_filename,
        "stockStatus": stock_level,
        "shelf_status": shelf_status, # Kept for UI
        "detections": final_detections,
        "total_products": len(enriched_detections), # Kept for UI
        "timestamp": datetime.now().isoformat(),
    }


def analyze_video_frame(frame_np, store_id: str = "Store123", aisle: str = "A2", shelf: str = "S1"):
    """
    Full pipeline per frame: YOLO detect → ResNet classify → shelf_status.
    Mirrors analyze_shelf_image so video results are as rich as image results.
    """
    h, w = frame_np.shape[:2]
    detections, _ = detector.detect_from_numpy(frame_np)

    # Crop + classify valid detections
    crops = []
    valid_detections = []
    for det in detections:
        x1, y1, x2, y2 = [int(v) for v in det["bbox"]]
        x1, y1 = max(0, x1), max(0, y1)
        x2, y2 = min(w, x2), min(h, y2)
        if x2 - x1 < 10 or y2 - y1 < 10:
            continue
        crop_bgr = frame_np[y1:y2, x1:x2]
        crop_rgb = cv2.cvtColor(crop_bgr, cv2.COLOR_BGR2RGB)
        crops.append(Image.fromarray(crop_rgb))
        valid_detections.append(det)

    classifications = classifier.classify_batch(crops, top_k=3) if crops else []

    enriched = []
    class_counts = {}
    for i, det in enumerate(valid_detections):
        if i < len(classifications):
            top = classifications[i][0]
            det["class_name"] = top["class"]
            det["classification"] = classifications[i]
            class_counts[top["class"]] = class_counts.get(top["class"], 0) + 1
        else:
            det["class_name"] = "Unknown"
            det["classification"] = []
        enriched.append(det)

    # Shelf status
    total_bbox_area = sum(
        (d["bbox"][2] - d["bbox"][0]) * (d["bbox"][3] - d["bbox"][1])
        for d in enriched
    )
    coverage_ratio = total_bbox_area / (h * w) if h * w > 0 else 0
    if coverage_ratio >= 0.5:
        stock_level = "full"
    elif coverage_ratio >= 0.25:
        stock_level = "low"
    else:
        stock_level = "empty"

    # Annotate frame
    annotated_img = frame_np.copy()
    for det in enriched:
        x1, y1, x2, y2 = [int(v) for v in det["bbox"]]
        cls_name = det["class_name"]
        cls_conf = det["classification"][0]["confidence"] if det["classification"] else 0
        if cls_conf > 0.7: color = (0, 212, 170)
        elif cls_conf > 0.4: color = (255, 215, 0)
        else: color = (255, 165, 0)
        
        cv2.rectangle(annotated_img, (x1, y1), (x2, y2), color, 2)
        label = f"{cls_name} ({cls_conf:.0%})"
        label_size = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.45, 1)[0]
        cv2.rectangle(annotated_img, (x1, y1 - label_size[1] - 8), (x1 + label_size[0] + 4, y1), color, -1)
        cv2.putText(annotated_img, label, (x1 + 2, y1 - 4), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 1)

    result_id = str(uuid.uuid4())[:8]
    timestamp_str = datetime.now().strftime("%Y%m%d_%H%M%S")
    annotated_filename = f"annotated_frame_{timestamp_str}_{result_id}.jpg"
    annotated_path = os.path.join(RESULTS_DIR, annotated_filename)
    cv2.imwrite(annotated_path, annotated_img)

    return {
        "detections": enriched,
        "total_products": len(enriched),
        "annotated_filename": annotated_filename,
        "imageUrl": annotated_filename,
        "shelf_status": {
            "stock_level": stock_level,
            "coverage_ratio": round(coverage_ratio, 4),
            "total_products_detected": len(enriched),
            "unique_classes": len(class_counts),
            "class_distribution": class_counts,
        },
        "stockStatus": stock_level,
    }

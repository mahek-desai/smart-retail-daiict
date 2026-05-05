"""
Alert Service — Redis-based alert queue with priority scoring & email dispatch
"""
import json
import uuid
import asyncio
from datetime import datetime
from typing import List, Optional

import redis.asyncio as aioredis
from config import REDIS_URL
from services.planogram import DEFAULT_PRODUCT_PRICES
from services.localization import get_alert_text, normalize_language
from services.email_alerts import send_alert_email

# Redis keys
ALERT_QUEUE_KEY = "smartshelf:alerts"
ALERT_CHANNEL = "smartshelf:alert_notifications"
ACTIVE_ALERTS_KEY = "smartshelf:active_alerts"

# Global Redis client
redis_client: Optional[aioredis.Redis] = None
# WebSocket connections for live alerts
ws_connections: list = []


async def connect_redis():
    """Connect to Redis."""
    global redis_client
    try:
        redis_client = aioredis.from_url(REDIS_URL, decode_responses=True)
        await redis_client.ping()
        print(f"[Redis] Connected to {REDIS_URL} ✅")
        return redis_client
    except Exception as e:
        print(f"[Redis] Connection failed: {e}")
        print(f"[Redis] Alerts will be stored in MongoDB only (Redis optional)")
        redis_client = None
        return None


async def close_redis():
    """Close Redis connection."""
    global redis_client
    if redis_client is not None:
        await redis_client.close()
        print("[Redis] Connection closed")


def calculate_priority(alert_type: str, product_name: str = "", stock_level: str = ""):
    """
    Calculate alert priority score based on product value and urgency.

    Priority scoring formula:
    score = base_urgency × product_price × demand_multiplier
    """
    # Base urgency by alert type
    base_urgency = {
        "stockout": 10.0,
        "low_stock": 5.0,
        "planogram_violation": 3.0,
        "predictive_stockout": 8.0,
    }.get(alert_type, 1.0)

    # Product price factor
    price = DEFAULT_PRODUCT_PRICES.get(product_name, 100) / 100.0

    # Stock level urgency multiplier
    stock_multiplier = {
        "empty": 2.0,
        "low": 1.5,
        "full": 0.5,
    }.get(stock_level, 1.0)

    score = base_urgency * price * stock_multiplier

    # Priority label
    if score >= 15:
        priority = "CRITICAL"
    elif score >= 8:
        priority = "HIGH"
    elif score >= 4:
        priority = "MEDIUM"
    else:
        priority = "LOW"

    return round(score, 2), priority


def estimate_revenue_impact(product_name: str, alert_type: str, hours_to_depletion: float = 3.0):
    """
    Estimate ₹ revenue at risk based on product price and demand rate.
    """
    price = DEFAULT_PRODUCT_PRICES.get(product_name, 100)
    daily_demand = 10  # Default units per day assumption
    hourly_demand = daily_demand / 12  # Operating hours

    if alert_type == "stockout":
        # Revenue lost until restocking (assume 3 hour avg restock time for manual)
        impact = price * hourly_demand * hours_to_depletion
    elif alert_type == "predictive_stockout":
        impact = price * hourly_demand * hours_to_depletion * 0.7  # Probability factor
    elif alert_type == "low_stock":
        impact = price * hourly_demand * 1.5  # Minor impact
    else:
        impact = price * 0.5  # Planogram violation — small conversion impact

    return round(impact, 2)


async def create_alert(
    alert_type: str,
    sku: str = "",
    product_name: str = "",
    store_id: str = "store_1",
    shelf_id: str = "shelf_1",
    aisle: str = "",
    row: int = 1,
    position: int = 1,
    stock_level: str = "",
    message: str = "",
    language: str = "en",
    db=None,
):
    """
    Create a new alert, score it, push to Redis queue, and store in MongoDB.
    """
    alert_id = str(uuid.uuid4())[:12]
    priority_score, priority = calculate_priority(alert_type, product_name, stock_level)
    revenue_impact = estimate_revenue_impact(product_name, alert_type)
    suggested_action = _generate_suggested_action(alert_type, product_name or sku, language=language)

    if not message:
        message = _generate_alert_message(alert_type, product_name, sku, aisle or "A1", row, position, language=language)

    alert = {
        "_id": alert_id,
        "alert_id": alert_id,
        "type": alert_type,
        "storeId": store_id,
        "shelfId": shelf_id,
        "aisle": aisle,
        "row": row,
        "position": position,
        "productId": sku if sku else "prod_1", # mapping fallback
        "product_name": product_name, # extra for UI convenience
        "message": message,
        "priority": priority,
        "priority_score": priority_score, # extra for redis sorting
        "status": "active",
        "estimatedLoss": revenue_impact,
        "revenue_impact": revenue_impact,
        "suggested_action": suggested_action,
        "createdAt": datetime.now().isoformat(),
    }

    if redis_client is not None:
        try:
            await redis_client.lpush(ALERT_QUEUE_KEY, json.dumps(alert))
            await redis_client.publish(ALERT_CHANNEL, json.dumps(alert))
            await redis_client.zadd(ACTIVE_ALERTS_KEY, {json.dumps(alert): priority_score})
        except Exception as e:
            print(f"[Redis] Failed to push alert: {e}")

    if db is not None:
        try:
            await db.alerts.insert_one(alert.copy())
        except Exception as e:
            print(f"[MongoDB] Failed to store alert: {e}")

    await broadcast_alert(alert)

    # Send email alert automatically (fire-and-forget)
    try:
        asyncio.create_task(send_alert_email(alert, db=db))
    except Exception as e:
        print(f"[Email] Failed to queue alert email: {e}")

    return alert


async def get_active_alerts(db=None, limit: int = 50):
    """Get active alerts from MongoDB sorted by priority_score descending."""
    if db is not None:
        cursor = db.alerts.find(
            {"status": "active"}
        ).sort("priority_score", -1).limit(limit)
        alerts = await cursor.to_list(length=limit)
        return alerts
    return []


async def acknowledge_alert(alert_id: str, db=None):
    """Acknowledge an alert (mark as no longer active)."""
    if db is not None:
        await db.alerts.update_one(
            {"_id": alert_id},
            {"$set": {"status": "acknowledged", "acknowledged_at": datetime.now().isoformat()}}
        )
    return {"status": "acknowledged", "alert_id": alert_id}


async def generate_alerts_from_detection(detection_result: dict, db=None, language: str = "en"):
    """
    Auto-generate alerts from detection results.
    Triggers alerts for empty shelves, low stock, etc.
    """
    alerts = []
    shelf_status = detection_result.get("shelf_status") or detection_result.get("shelfStatus") or {}
    stock_level = shelf_status.get("stock_level", "full")
    store_id = detection_result.get("store_id") or detection_result.get("storeId") or "store_1"
    aisle = detection_result.get("aisle", "")
    shelf = detection_result.get("shelf") or detection_result.get("shelfId", "")

    if stock_level == "empty":
        alert = await create_alert(
            alert_type="stockout",
            store_id=store_id,
            shelf_id=shelf,
            aisle=aisle,
            stock_level="empty",
            message=get_alert_text(normalize_language(language), "stockout", product=f"Shelf {shelf}", aisle=aisle, row=1, position=1),
            language=language,
            db=db,
        )
        alerts.append(alert)

    elif stock_level == "low":
        # Get the most common product for the alert
        class_dist = shelf_status.get("class_distribution", {})
        top_product = max(class_dist, key=class_dist.get) if class_dist else ""

        alert = await create_alert(
            alert_type="low_stock",
            product_name=top_product,
            store_id=store_id,
            shelf_id=shelf,
            aisle=aisle,
            stock_level="low",
            message=get_alert_text(normalize_language(language), "low_stock", product=f"Shelf {shelf}", aisle=aisle),
            language=language,
            db=db,
        )
        alerts.append(alert)

    return alerts


async def generate_alerts_from_compliance(compliance_result: dict, aisle: str = "", shelf: str = "", db=None, language: str = "en"):
    """
    Generate alerts from planogram compliance violations.
    """
    alerts = []
    violations = compliance_result.get("violations", [])

    if not violations:
        return alerts

    # Summarize and cap alerts to keep the UI actionable.
    ranked = []
    for violation in violations:
        vtype = violation.get("violation_type", "")
        expected_sku = violation.get("expected_sku", "")
        detected_sku = violation.get("detected_sku", "")
        row = violation.get("row", 0)
        position = violation.get("position", 0)
        revenue_impact = float(violation.get("revenue_impact", 0.0) or 0.0)

        if vtype not in {"missing", "misplaced", "unauthorized"}:
            continue

        # Prefer missing and misplaced slots with higher revenue impact.
        priority_boost = 100 if vtype == "missing" else (60 if vtype == "misplaced" else 20)
        ranked.append((priority_boost + revenue_impact, violation, expected_sku, detected_sku, row, position))

    ranked.sort(key=lambda item: item[0], reverse=True)

    top_violations = ranked[:5]
    if not top_violations:
        return alerts

    for _, violation, expected_sku, detected_sku, row, position in top_violations:
        vtype = violation.get("violation_type", "")

        if vtype == "missing":
            alert = await create_alert(
                alert_type="stockout",
                sku=expected_sku,
                product_name=expected_sku,
                shelf_id=shelf,
                aisle=aisle,
                row=row,
                position=position,
                stock_level="empty",
                message=get_alert_text(normalize_language(language), "missing", row=row, position=position, sku=expected_sku),
                language=language,
                db=db,
            )
            alerts.append(alert)

        elif vtype == "misplaced":
            alert = await create_alert(
                alert_type="planogram_violation",
                sku=expected_sku,
                product_name=expected_sku,
                shelf_id=shelf,
                aisle=aisle,
                row=row,
                position=position,
                message=get_alert_text(normalize_language(language), "misplaced", row=row, position=position, expected=expected_sku, detected=detected_sku),
                language=language,
                db=db,
            )
            alerts.append(alert)

        elif vtype == "unauthorized":
            alert = await create_alert(
                alert_type="planogram_violation",
                sku=detected_sku,
                product_name=detected_sku,
                shelf_id=shelf,
                aisle=aisle,
                row=row,
                position=position,
                message=get_alert_text(normalize_language(language), "unauthorized", row=row, position=position, detected=detected_sku),
                language=language,
                db=db,
            )
            alerts.append(alert)

    return alerts


async def broadcast_alert(alert: dict):
    """Broadcast alert to all connected WebSocket clients."""
    dead_connections = []
    for ws in ws_connections:
        try:
            await ws.send_json(alert)
        except Exception:
            dead_connections.append(ws)

    for ws in dead_connections:
        ws_connections.remove(ws)


def _generate_alert_message(alert_type: str, product_name: str, sku: str, aisle: str, row: int, position: int, language: str = "en") -> str:
    """Generate human-readable alert message."""
    product = product_name or sku or "Unknown Product"

    lang = normalize_language(language)
    if alert_type == "stockout":
        return get_alert_text(lang, "stockout", product=product, aisle=aisle, row=row, position=position)
    if alert_type == "low_stock":
        return get_alert_text(lang, "low_stock", product=product, aisle=aisle)
    if alert_type == "planogram_violation":
        return get_alert_text(lang, "planogram_violation", aisle=aisle, row=row, position=position)
    if alert_type == "predictive_stockout":
        return get_alert_text(lang, "predictive_stockout", product=product, aisle=aisle)
    return get_alert_text(lang, "generic_action", product=product)


def _generate_suggested_action(alert_type: str, product_name: str, language: str = "en") -> str:
    """Generate suggested corrective action."""
    product = product_name or "this product"
    lang = normalize_language(language)

    if alert_type == "stockout":
        return get_alert_text(lang, "urgent", product=product)
    elif alert_type == "low_stock":
        return get_alert_text(lang, "low_action", product=product)
    elif alert_type == "planogram_violation":
        return get_alert_text(lang, "planogram_action", product=product)
    elif alert_type == "predictive_stockout":
        return get_alert_text(lang, "predictive_action", product=product)
    else:
        return get_alert_text(lang, "generic_action", product=product)

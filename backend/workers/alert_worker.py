"""
Redis Alert Worker — Consumes alerts from Redis queue and dispatches notifications
"""
import asyncio
import json
import redis.asyncio as aioredis
from config import REDIS_URL
from services.email_alerts import send_alert_email

ALERT_QUEUE_KEY = "smartshelf:alerts"


async def run_alert_worker():
    """
    Background worker that consumes alerts from the Redis queue
    and dispatches them to notification channels (email, etc.)
    """
    try:
        client = aioredis.from_url(REDIS_URL, decode_responses=True)
        await client.ping()
        print("[AlertWorker] Connected to Redis, listening for alerts... 🔔")
    except Exception as e:
        print(f"[AlertWorker] Redis not available, worker disabled: {e}")
        return

    while True:
        try:
            # Blocking pop from alert queue (wait up to 5 seconds)
            result = await client.brpop(ALERT_QUEUE_KEY, timeout=5)

            if result:
                _, alert_json = result
                alert = json.loads(alert_json)
                priority = alert.get("priority", "LOW")

                print(f"[AlertWorker] Processing alert: {alert.get('type')} [{priority}]")

                # Dispatch based on priority
                if priority in ("CRITICAL", "HIGH"):
                    # Send email for critical/high priority
                    asyncio.create_task(send_alert_email(alert))
                    print(f"[AlertWorker] Email dispatched for {priority} alert")

                elif priority == "MEDIUM":
                    # Just log medium alerts (already pushed to dashboard via WebSocket)
                    print(f"[AlertWorker] Dashboard alert: {alert.get('message', '')[:60]}...")

                else:
                    # LOW priority — just acknowledge
                    print(f"[AlertWorker] Logged LOW priority alert")

        except asyncio.CancelledError:
            print("[AlertWorker] Shutting down...")
            break
        except Exception as e:
            print(f"[AlertWorker] Error: {e}")
            await asyncio.sleep(2)

    await client.close()

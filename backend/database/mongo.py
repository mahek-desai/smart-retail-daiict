"""
MongoDB Atlas Connection and Operations
"""
import os
import certifi
from motor.motor_asyncio import AsyncIOMotorClient
from config import (
    MONGO_URI,
    MONGO_LOCAL_URI,
    MONGO_DB_NAME,
    MONGO_CONNECT_TIMEOUT_MS,
    MONGO_ALLOW_INVALID_CERTS,
)

client: AsyncIOMotorClient = None
db = None


async def connect_mongo():
    """Connect to MongoDB Atlas."""
    global client, db
    candidate_uris = [MONGO_URI]
    if MONGO_LOCAL_URI and MONGO_LOCAL_URI != MONGO_URI:
        candidate_uris.append(MONGO_LOCAL_URI)

    db = None
    last_error = None

    for uri in candidate_uris:
        is_srv = uri.startswith("mongodb+srv://")
        connect_kwargs = {
            "serverSelectionTimeoutMS": MONGO_CONNECT_TIMEOUT_MS,
            "connectTimeoutMS": MONGO_CONNECT_TIMEOUT_MS,
            "socketTimeoutMS": 20000,
        }

        if is_srv:
            connect_kwargs["tls"] = True
            connect_kwargs["tlsCAFile"] = certifi.where()
            if MONGO_ALLOW_INVALID_CERTS:
                connect_kwargs["tlsAllowInvalidCertificates"] = True

        label = "Atlas" if is_srv else "Local"
        print(f"[MongoDB] Connecting to {label}...")

        try:
            client = AsyncIOMotorClient(uri, **connect_kwargs)
            db = client[MONGO_DB_NAME]
            await client.admin.command("ping")
            print(f"[MongoDB] Connected to database '{MONGO_DB_NAME}' via {label} ✅")
            break
        except Exception as e:
            last_error = e
            db = None
            print(f"[MongoDB] {label} connection failed: {e}")

    if db is None:
        print(f"[MongoDB] Connection failed (database will be disabled): {last_error}")
        return None

    # Create indexes for performance
    if db is not None:
        await db.detections.create_index([("shelfId", 1), ("timestamp", -1)])
        await db.sales.create_index([("productId", 1), ("timestamp", -1)])
        await db.alerts.create_index([("status", 1), ("priority", -1)])
        # Legacy versions created a unique index on shelfId which blocks realistic
        # layouts where multiple aisles reuse labels like S1/S2.
        planogram_indexes = await db.planograms.index_information()
        if "shelfId_1" in planogram_indexes and planogram_indexes["shelfId_1"].get("unique"):
            await db.planograms.drop_index("shelfId_1")

        await db.planograms.create_index([("shelfId", 1)])
        await db.planograms.create_index([("store_id", 1), ("aisle", 1), ("shelfId", 1)])
        await db.inventory.create_index([("storeId", 1), ("productId", 1)], unique=True)
        await db.forecasts.create_index([("productId", 1), ("date", 1)])

    return db


async def close_mongo():
    """Close MongoDB connection."""
    global client
    if client is not None:
        client.close()
        print("[MongoDB] Connection closed")


def get_db():
    """Get database instance."""
    return db

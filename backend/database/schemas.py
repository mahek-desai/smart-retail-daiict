"""
Pydantic models / schemas for API request/response validation
Mapped to final 10-collection NoSQL schema.
"""
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime


# ── 1. Stores ──
class StoreModel(BaseModel):
    _id: str
    name: str
    location: str
    createdAt: str


# ── 2. Users ──
class UserModel(BaseModel):
    _id: str
    name: str
    email: str
    role: str
    storeId: str


# ── 3. Products ──
class ProductModel(BaseModel):
    _id: str
    name: str
    brand: str
    price: float
    category: str
    image: str


# ── 4. Shelves ──
class ShelfModel(BaseModel):
    _id: str
    storeId: str
    aisle: str
    cameraId: str
    sections: int


# ── 5. Planograms ──
class PlanogramLayoutItem(BaseModel):
    position: int
    productId: str
    facing: int

class PlanogramModel(BaseModel):
    _id: str
    shelfId: str
    layout: List[PlanogramLayoutItem]


# ── 6. Detections ──
class DetectionItem(BaseModel):
    productId: str
    count: int
    boundingBoxes: List[List[float]] = [] # list of [x1,y1,x2,y2]
    confidence: float

class DetectionModel(BaseModel):
    _id: str
    shelfId: str
    timestamp: str
    detections: List[DetectionItem]
    stockStatus: str # "full", "low", "empty"
    imageUrl: str


# ── 7. Inventory ──
class InventoryModel(BaseModel):
    _id: str
    storeId: str
    productId: str
    currentStock: int
    reorderLevel: int


# ── 8. Sales ──
class SaleModel(BaseModel):
    _id: str
    storeId: str
    productId: str
    quantity: int
    timestamp: str


# ── 9. Forecasts ──
class ForecastModel(BaseModel):
    _id: str
    productId: str
    storeId: str
    date: str
    predictedDemand: int


# ── 10. Alerts ──
class AlertModel(BaseModel):
    _id: str
    type: str # stockout, misplaced, unauthorized, anomaly
    storeId: str
    shelfId: str
    productId: str
    message: str
    priority: str # low, medium, high, critical
    status: str # active, acknowledged, resolved
    estimatedLoss: float
    createdAt: str


# ── 11. Chatbot ──
class ChatMessageItem(BaseModel):
    role: str
    text: str
    timestamp: str

class ChatSessionModel(BaseModel):
    _id: str
    userId: str
    storeId: str
    model: str
    language: str
    createdAt: str
    messages: List[ChatMessageItem]

# ── Additional API Request Models ──

class AlertCreate(BaseModel):
    type: str
    storeId: str
    shelfId: str
    productId: str
    message: str
    priority: str = "medium"
    estimatedLoss: float = 0.0

class PlanogramCreate(BaseModel):
    shelfId: Optional[str] = None
    shelf_id: Optional[str] = None
    store_id: Optional[str] = "Store123"
    aisle: Optional[str] = "A2"
    layout: Optional[List[PlanogramLayoutItem]] = None
    rows: Optional[List[List[str]]] = None
    stores: Optional[List[Dict[str, Any]]] = None

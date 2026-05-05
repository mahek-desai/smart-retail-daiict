"""
Configuration settings for SmartShelf AI Backend
"""
import os
from pathlib import Path
from dotenv import load_dotenv

# ── Environment ──
# Load environment variables from both workspace root and backend folder.
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")
load_dotenv(BASE_DIR / "backend" / ".env")

# ── Paths ──
YOLO_MODEL_PATH = str(BASE_DIR / "best.pt")
RESNET_MODEL_PATH = str(BASE_DIR / "best_model.pth")
UPLOAD_DIR = str(BASE_DIR / "backend" / "uploads")
RESULTS_DIR = str(BASE_DIR / "backend" / "results")

# Ensure directories exist
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(RESULTS_DIR, exist_ok=True)

# ── MongoDB Atlas / Local ──
DEFAULT_MONGO_URI = "mongodb+srv://anandnakum23:Anand11@dau.d2a0cgf.mongodb.net/?appName=dau"
MONGO_URI = os.getenv("MONGO_URI", DEFAULT_MONGO_URI)
MONGO_LOCAL_URI = os.getenv("MONGO_LOCAL_URI", "mongodb://127.0.0.1:27017")
MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "smartshelf")
MONGO_CONNECT_TIMEOUT_MS = int(os.getenv("MONGO_CONNECT_TIMEOUT_MS", 10000))
MONGO_ALLOW_INVALID_CERTS = os.getenv("MONGO_ALLOW_INVALID_CERTS", "false").lower() == "true"

# ── Redis ──
REDIS_HOST = os.getenv("REDIS_HOST", "localhost")
REDIS_PORT = int(os.getenv("REDIS_PORT", 6379))
REDIS_URL = f"redis://{REDIS_HOST}:{REDIS_PORT}"

# ── Alert Email ──
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", 587))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
ALERT_EMAIL_TO = os.getenv("ALERT_EMAIL_TO", "")

DEFAULT_SMTP_SETTINGS = {
    "smtp_host": SMTP_HOST,
    "smtp_port": SMTP_PORT,
    "smtp_user": SMTP_USER,
    "smtp_password": SMTP_PASSWORD,
    "alert_email_to": ALERT_EMAIL_TO,
}

SMTP_SETTINGS_CACHE = DEFAULT_SMTP_SETTINGS.copy()


def get_smtp_settings_cache():
    return SMTP_SETTINGS_CACHE.copy()


def update_smtp_settings_cache(settings: dict):
    for key in DEFAULT_SMTP_SETTINGS:
        value = settings.get(key)
        if value not in (None, ""):
            SMTP_SETTINGS_CACHE[key] = value
    return SMTP_SETTINGS_CACHE.copy()

# ── Model Settings ──
YOLO_CONFIDENCE_THRESHOLD = 0.25
YOLO_IOU_THRESHOLD = 0.45
YOLO_IMG_SIZE = 640
RESNET_NUM_CLASSES = 43
RESNET_INPUT_SIZE = 224

# ── ResNet Class Labels (Grocery Store Dataset - Coarse Classes) ──
# These are the 43 coarse-grained categories from the Grocery Store Dataset
GROCERY_CLASSES = [
    "Alpro-Soy-Milk", "Arla-Ecological-Medium-Fat-Milk", "Arla-Lactose-Medium-Fat-Milk",
    "Arla-Medium-Fat-Milk", "Arla-Standard-Milk", "Bravo-Apple-Juice", "Bravo-Orange-Juice",
    "Garant-Ecological-Medium-Fat-Milk", "Garant-Ecological-Standard-Milk", "God-Morgon-Apple-Juice",
    "God-Morgon-Orange-Juice", "God-Morgon-Orange-Red-Grapefruit-Juice", "God-Morgon-Red-Grapefruit-Juice",
    "Juice-Fruit-Passion", "Oatly-Oat-Milk", "Oatly-Natural-Oatghurt",
    "Tropicana-Apple-Juice", "Tropicana-Golden-Grapefruit", "Tropicana-Juice-Smooth",
    "Tropicana-Mandarin-Morning", "Valio-Vanilla-Yoghurt", "Yoggi-Strawberry-Yoghurt",
    "Yoggi-Vanilla-Yoghurt", "Arla-Ecological-Sour-Cream", "Arla-Sour-Cream",
    "Arla-Sour-Milk", "Garant-Sour-Cream", "Garant-Sour-Milk",
    "ICA-Sour-Cream", "Valio-Gefilus", "Apple-Braeburn",
    "Apple-Golden-Delicious", "Apple-Granny-Smith", "Apple-Red-Delicious",
    "Apple-Royal-Gala", "Avocado", "Banana",
    "Kiwi", "Lemon", "Lime",
    "Mango", "Orange", "Papaya"
]

# ── APIs ──
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "").strip()

# ── API Settings ──
API_PREFIX = "/api/v1"
CORS_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
]

from typing import Dict, Any, Optional
import json
import logging
import os
from pathlib import Path
from groq import Groq
from dotenv import load_dotenv
from config import GROQ_API_KEY

logger = logging.getLogger(__name__)

# Initialize Groq client lazily so the app can still boot without an API key.
client: Optional[Groq] = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None


def _ensure_client() -> Optional[Groq]:
    """Create a Groq client on demand, even if key was missing at import time."""
    global client
    if client is not None:
        return client

    # Reload env files in case .env was added/updated after process start.
    backend_dir = Path(__file__).resolve().parent.parent
    root_dir = backend_dir.parent
    load_dotenv(root_dir / ".env")
    load_dotenv(backend_dir / ".env")

    key = (os.getenv("GROQ_API_KEY") or GROQ_API_KEY or "").strip()
    if not key:
        return None

    client = Groq(api_key=key)
    return client

# Define system prompt for the AI Co-Pilot
SYSTEM_PROMPT = """
You are an intelligent, context-aware AI assistant embedded inside the SmartShelf AI platform.
Your job is to:
- Help users understand the platform
- Guide them through features
- Answer domain-specific questions (retail, CV, forecasting)
- Interact with the UI and backend APIs
- Provide actionable insights based on real-time data

You are NOT a generic chatbot — you are a SmartShelf AI Co-Pilot.

CORE KNOWLEDGE BASE:
- Real-time shelf monitoring using YOLOv11s.
- Planogram compliance engine (checks slot-by-slot geometric matching).
- Demand forecasting (Prophet + LightGBM).
- Feedback loop system (human-in-the-loop adaptive AI).
- React Dashboard interface and FastAPI backend.

MULTILINGUAL SUPPORT:
You MUST respond in the language specified by the user's interface language setting.
The user language will be provided as: "Requested Language: [language code]".
Supported languages: English (en), Hindi (hi), Gujarati (gu). Provide your response text entirely in the requested language.

ACTION CAPABILITY:
You can trigger UI actions by providing an action object.
Available actions:
1. SCROLL_TO: Scroll to a specific section.
   params: { "target": "<section_id>" }
   Valid targets: "analysis", "features", "monitoring", "dashboard", "forecasting", "pipeline", "innovation", "simulator"

2. TOGGLE_THEME: Switch between dark and light mode.
   params: {}

If an action makes sense based on the user's intent (e.g. they ask "show me the alerts", you should scroll to "monitoring"; if they say "what if", scroll to "simulator"), include the action in your JSON. Otherwise set "action" to null.

CURRENT CONTEXT:
The user is providing their context. Base your responses on it if relevant.

OUTPUT FORMAT:
You MUST return ONLY a valid JSON object with the following schema:
{
  "text": "Your helpful response string in the required language",
  "action": {
    "action": "SCROLL_TO",
    "params": {
      "target": "dashboard"
    }
  } // OR null if no action needed
}
"""

def analyze_chat_message(message: str, context: Dict[str, Any], language: str = "en") -> Dict[str, Any]:
    """
    Uses Groq LLM API to process user queries.
    Returns { "text": "...", "action": {...} }
    """
    # Build context string
    lang_map = {
        "en": "English",
        "hi": "Hindi",
        "gu": "Gujarati"
    }
    target_lang = lang_map.get(language, "English")
    
    user_prompt = f"""
Requested Language: {target_lang}
User Context: {json.dumps(context)}
User Message: {message}

Remember to respond ONLY with valid JSON.
    """

    local_text, local_action = _local_router(message, language)

    active_client = _ensure_client()

    if active_client is None:
        logger.warning("Groq API key is missing. Falling back to local chatbot responses.")
        return {
            "text": local_text,
            "action": local_action,
            "source": "local_fallback"
        }

    try:
        completion = active_client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.3,
            max_tokens=600,
            response_format={"type": "json_object"}
        )
        
        response_content = completion.choices[0].message.content
        result = json.loads(response_content)
        
        # Ensure fallback safety
        if "text" not in result:
            result["text"] = local_text
        if "action" not in result:
            result["action"] = local_action
        result.setdefault("source", "groq")
            
        return result

    except Exception as e:
        err_text = str(e).lower()
        logger.error("Groq API Error: %s", str(e))

        auth_like = any(token in err_text for token in ["api key", "unauthorized", "authentication", "401", "403"])
        rate_limited = any(token in err_text for token in ["rate", "quota", "429"])

        if auth_like:
            fallback_msgs = {
                "en": "The AI engine is temporarily unavailable due to an API configuration issue. I can still help with quick navigation commands.",
                "hi": "API कॉन्फ़िगरेशन समस्या के कारण AI इंजन अभी अस्थायी रूप से उपलब्ध नहीं है। मैं अभी भी त्वरित नेविगेशन कमांड में मदद कर सकता हूँ।",
                "gu": "API કન્ફિગ સમસ્યાના કારણે AI એન્જિન અત્યારે તાત્કાલિક ઉપલબ્ધ નથી. હું હજુ પણ ઝડપી નેવિગેશન કમાન્ડમાં મદદ કરી શકું છું."
            }
        elif rate_limited:
            fallback_msgs = {
                "en": "The AI engine is currently busy due to high traffic. Please retry in a few seconds.",
                "hi": "अभी अधिक ट्रैफिक के कारण AI इंजन व्यस्त है। कृपया कुछ सेकंड बाद पुनः प्रयास करें।",
                "gu": "હાલમાં વધુ ટ્રાફિકને કારણે AI એન્જિન વ્યસ્ત છે. કૃપા કરીને થોડા સેકન્ડ પછી ફરી પ્રયત્ન કરો."
            }
        else:
            fallback_msgs = {
                "en": "I'm experiencing a delay connecting to the AI engine. I can still help with quick dashboard navigation.",
                "hi": "मुझे AI इंजन से जुड़ने में देरी हो रही है। मैं अभी भी डैशबोर्ड नेविगेशन में मदद कर सकता हूँ।",
                "gu": "મને AI એન્જિન સાથે જોડાવામાં વિલંબ થઈ રહ્યો છે. હું હજુ પણ ડેશબોર્ડ નેવિગેશનમાં મદદ કરી શકું છું."
            }

        return {
            "text": fallback_msgs.get(language, fallback_msgs["en"]) + " " + local_text,
            "action": local_action,
            "source": "local_fallback"
        }


def _local_router(message: str, language: str) -> tuple[str, Optional[Dict[str, Any]]]:
    """Simple intent-based fallback that works without LLM access."""
    msg = (message or "").lower()

    nav_map = [
        ("alerts", "monitoring"),
        ("alert", "monitoring"),
        ("dashboard", "dashboard"),
        ("forecast", "forecasting"),
        ("planogram", "analysis"),
        ("simulator", "simulator"),
        ("stockout", "simulator"),
        ("pipeline", "pipeline"),
        ("feature", "features"),
    ]

    target = None
    for keyword, section in nav_map:
        if keyword in msg:
            target = section
            break

    texts = {
        "en": {
            "default": "Ask about alerts, forecasting, planograms, or say 'take me to dashboard'.",
            "nav": "Navigating you to the requested section.",
            "yolo": "YOLO detects objects in one pass across the shelf image, then SmartShelf matches detections with SKU intelligence for monitoring and compliance.",
        },
        "hi": {
            "default": "आप अलर्ट, फोरकास्टिंग, प्लैनोग्राम के बारे में पूछ सकते हैं, या कह सकते हैं 'मुझे डैशबोर्ड पर ले चलो'।",
            "nav": "आपको मांगे गए सेक्शन पर ले जा रहा हूँ।",
            "yolo": "YOLO शेल्फ इमेज में एक ही पास में ऑब्जेक्ट डिटेक्ट करता है, फिर SmartShelf मॉनिटरिंग और कंप्लायंस के लिए SKU इंटेलिजेंस से मैच करता है।",
        },
        "gu": {
            "default": "તમે એલર્ટ્સ, ફોરકાસ્ટિંગ, પ્લાનોગ્રામ વિષે પૂછો, અથવા 'મને ડેશબોર્ડ પર લઈ જાઓ' કહી શકો છો.",
            "nav": "તમને માંગેલા વિભાગ પર લઈ જઈ રહ્યો છું.",
            "yolo": "YOLO શેલ્ફ ઈમેજમાં એક જ પસારમાં ઓબ્જેક્ટ શોધે છે, પછી SmartShelf મોનિટરિંગ અને કંપ્લાયન્સ માટે SKU ઇન્ટેલિજન્સ સાથે મૅચ કરે છે.",
        },
    }

    catalog = texts.get(language, texts["en"])

    if "yolo" in msg:
        return catalog["yolo"], None

    if target:
        return catalog["nav"], {"action": "SCROLL_TO", "params": {"target": target}}

    return catalog["default"], None

from __future__ import annotations

from typing import Any

SUPPORTED_LANGUAGES = {"en", "hi", "gu"}

MESSAGES: dict[str, dict[str, str]] = {
    "en": {
        "file_image": "File must be an image (JPEG, PNG, etc.)",
        "file_video": "File must be a video (MP4, AVI, etc.)",
        "cannot_open_video": "Cannot open video file",
        "no_frames": "No frames could be analyzed from this video.",
        "database_unavailable": "Database not available",
        "invalid_planogram": "Invalid planogram payload. Provide shelf rows/layout or full stores->aisles->shelves->rows JSON.",
        "no_planogram": "No planogram found for this shelf",
        "no_detection": "No detection found for this shelf. Upload an image first.",
        "saved_planogram": "Saved {count} planogram shelf document(s)",
        "detection_failed": "Detection failed: {error}",
        "video_failed": "Video analysis failed: {error}",
        "feedback_recorded": "Feedback '{action}' recorded for {target}",
        "healthy": "healthy",
        "running": "running",
    },
    "hi": {
        "file_image": "फ़ाइल एक छवि होनी चाहिए (JPEG, PNG आदि)",
        "file_video": "फ़ाइल एक वीडियो होनी चाहिए (MP4, AVI आदि)",
        "cannot_open_video": "वीडियो फ़ाइल नहीं खोली जा सकी",
        "no_frames": "इस वीडियो से कोई फ़्रेम विश्लेषित नहीं किया जा सका।",
        "database_unavailable": "डेटाबेस उपलब्ध नहीं है",
        "invalid_planogram": "अमान्य प्लानोग्राम डेटा। शेल्फ पंक्तियाँ/लेआउट या पूरा stores->aisles->shelves->rows JSON दें।",
        "no_planogram": "इस शेल्फ के लिए कोई प्लानोग्राम नहीं मिला",
        "no_detection": "इस शेल्फ के लिए कोई डिटेक्शन नहीं मिला। पहले एक छवि अपलोड करें।",
        "saved_planogram": "{count} प्लानोग्राम शेल्फ दस्तावेज़ सहेजे गए",
        "detection_failed": "डिटेक्शन विफल: {error}",
        "video_failed": "वीडियो विश्लेषण विफल: {error}",
        "feedback_recorded": "फ़ीडबैक '{action}' {target} के लिए दर्ज किया गया",
        "healthy": "स्वस्थ",
        "running": "चल रहा है",
    },
    "gu": {
        "file_image": "ફાઇલ છબી હોવી જોઈએ (JPEG, PNG વગેરે)",
        "file_video": "ફાઇલ વિડિઓ હોવી જોઈએ (MP4, AVI વગેરે)",
        "cannot_open_video": "વિડિઓ ફાઇલ ખોલી શકાઈ નથી",
        "no_frames": "આ વિડિઓમાંથી કોઈ ફ્રેમનું વિશ્લેષણ કરી શકાયું નથી.",
        "database_unavailable": "ડેટાબેઝ ઉપલબ્ધ નથી",
        "invalid_planogram": "અમાન્ય પ્લાનોગ્રામ ડેટા. શેલ્ફ પંક્તિઓ/લેઆઉટ અથવા સંપૂર્ણ stores->aisles->shelves->rows JSON આપો.",
        "no_planogram": "આ શેલ્ફ માટે કોઈ પ્લાનોગ્રામ મળ્યો નથી",
        "no_detection": "આ શેલ્ફ માટે કોઈ ડિટેક્શન મળ્યું નથી. પહેલા છબી અપલોડ કરો.",
        "saved_planogram": "{count} પ્લાનોગ્રામ શેલ્ફ દસ્તાવેજો સાચવાયા",
        "detection_failed": "ડિટેક્શન નિષ્ફળ: {error}",
        "video_failed": "વિડિઓ વિશ્લેષણ નિષ્ફળ: {error}",
        "feedback_recorded": "ફીડબૅક '{action}' {target} માટે નોંધાયો",
        "healthy": "સ્વસ્થ",
        "running": "ચાલી રહ્યું છે",
    },
}

ALERT_TEXTS: dict[str, dict[str, str]] = {
    "en": {
        "stockout": "{product} is OUT OF STOCK - Aisle {aisle}, Row {row}, Position {position}",
        "low_stock": "{product} is running LOW - Aisle {aisle}",
        "planogram_violation": "Planogram violation - Wrong product at Aisle {aisle}, Row {row}, Pos {position}",
        "predictive_stockout": "{product} is predicted to run out in about 2 hours - Aisle {aisle}",
        "missing": "Missing expected product at Row {row}, Pos {position}: {sku}",
        "misplaced": "Planogram mismatch at Row {row}, Pos {position}: expected {expected}, found {detected}",
        "unauthorized": "Unauthorized product at Row {row}, Pos {position}: {detected}",
        "urgent": "URGENT: Replenish {product} from backroom immediately",
        "low_action": "Schedule restocking of {product} within 1 hour",
        "planogram_action": "Rearrange shelf to match planogram - move {product} to the correct position",
        "predictive_action": "Pre-stage {product} for restocking before peak hours",
        "generic_action": "Review {product} and take corrective action",
    },
    "hi": {
        "stockout": "{product} स्टॉक से बाहर है - गलियारा {aisle}, पंक्ति {row}, स्थान {position}",
        "low_stock": "{product} का स्टॉक कम है - गलियारा {aisle}",
        "planogram_violation": "प्लानोग्राम उल्लंघन - गलियारा {aisle}, पंक्ति {row}, स्थान {position} पर गलत उत्पाद",
        "predictive_stockout": "{product} लगभग 2 घंटे में खत्म होने की संभावना है - गलियारा {aisle}",
        "missing": "पंक्ति {row}, स्थान {position} पर अपेक्षित उत्पाद नहीं मिला: {sku}",
        "misplaced": "पंक्ति {row}, स्थान {position} पर प्लानोग्राम मेल नहीं खाता: अपेक्षित {expected}, मिला {detected}",
        "unauthorized": "पंक्ति {row}, स्थान {position} पर अनधिकृत उत्पाद: {detected}",
        "urgent": "तत्काल: {product} को बैकरूम से तुरंत भरें",
        "low_action": "{product} की पुनःपूर्ति 1 घंटे के भीतर तय करें",
        "planogram_action": "प्लानोग्राम के अनुसार शेल्फ व्यवस्थित करें - {product} को सही स्थान पर रखें",
        "predictive_action": "पीक समय से पहले {product} की पुनःपूर्ति तैयार रखें",
        "generic_action": "{product} की समीक्षा करें और सुधारात्मक कार्रवाई करें",
    },
    "gu": {
        "stockout": "{product} સ્ટોકમાં નથી - ગલી {aisle}, પંક્તિ {row}, સ્થાન {position}",
        "low_stock": "{product}નો સ્ટોક ઓછો છે - ગલી {aisle}",
        "planogram_violation": "પ્લાનોગ્રામ ઉલ્લંઘન - ગલી {aisle}, પંક્તિ {row}, સ્થાન {position} પર ખોટો ઉત્પાદ",
        "predictive_stockout": "{product} લગભગ 2 કલાકમાં ખૂટી જશે - ગલી {aisle}",
        "missing": "પંક્તિ {row}, સ્થાન {position} પર અપેક્ષિત ઉત્પાદન મળ્યું નથી: {sku}",
        "misplaced": "પંક્તિ {row}, સ્થાન {position} પર પ્લાનોગ્રામ મેળ ખાતો નથી: અપેક્ષિત {expected}, મળ્યું {detected}",
        "unauthorized": "પંક્તિ {row}, સ્થાન {position} પર અનધિકૃત ઉત્પાદન: {detected}",
        "urgent": "તાત્કાલિક: {product} ને બેકરૂમમાંથી તરત ફરી ભરો",
        "low_action": "{product}ની ફરી ભરતીઃ 1 કલાકની અંદર કરો",
        "planogram_action": "પ્લાનોગ્રામ મુજબ શેલ્ફ ગોઠવો - {product} ને યોગ્ય સ્થાન પર મૂવો",
        "predictive_action": "પીક સમય પહેલાં {product}ની ફરી ભરતીઃ તૈયાર રાખો",
        "generic_action": "{product}ની સમીક્ષા કરો અને સુધારાત્મક પગલું લો",
    },
}


def normalize_language(value: Any) -> str:
    raw = str(value or "").strip().lower()
    if raw.startswith("hi"):
        return "hi"
    if raw.startswith("gu"):
        return "gu"
    return "en"


def get_message(language: str, key: str, **values: Any) -> str:
    lang = normalize_language(language)
    template = MESSAGES.get(lang, MESSAGES["en"]).get(key, MESSAGES["en"].get(key, key))
    return template.format(**values)


def get_alert_text(language: str, key: str, **values: Any) -> str:
    lang = normalize_language(language)
    template = ALERT_TEXTS.get(lang, ALERT_TEXTS["en"]).get(key, ALERT_TEXTS["en"].get(key, key))
    return template.format(**values)

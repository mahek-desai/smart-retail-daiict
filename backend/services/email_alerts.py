"""
Email Alert Service — Sends professional HTML email alerts via SMTP
with retry mechanism, cooldown, and database logging.
"""
import smtplib
import asyncio
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime, timedelta
from typing import Optional
import hashlib

from config import SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, ALERT_EMAIL_TO, get_smtp_settings_cache

# Cooldown: track recently sent alert hashes to prevent duplicates
_recently_sent: dict = {}  # hash -> timestamp
COOLDOWN_SECONDS = 300  # 5 minutes between identical alerts

MAX_RETRIES = 3
RETRY_DELAY_SECONDS = 2

# Global email send counter — limits total emails per server session
MAX_EMAILS_PER_SESSION = 3
_emails_sent_count = 0


def _alert_hash(alert: dict) -> str:
    """Generate a hash for deduplication based on alert type + location + product."""
    key = f"{alert.get('type', '')}-{alert.get('aisle', '')}-{alert.get('productId', '')}-{alert.get('product_name', '')}"
    return hashlib.md5(key.encode()).hexdigest()


def _is_in_cooldown(alert: dict) -> bool:
    """Check if an identical alert was sent recently."""
    h = _alert_hash(alert)
    if h in _recently_sent:
        if datetime.now() - _recently_sent[h] < timedelta(seconds=COOLDOWN_SECONDS):
            return True
    return False


def _mark_sent(alert: dict):
    """Mark alert as recently sent for cooldown."""
    h = _alert_hash(alert)
    _recently_sent[h] = datetime.now()
    # Cleanup old entries
    cutoff = datetime.now() - timedelta(seconds=COOLDOWN_SECONDS * 2)
    expired = [k for k, v in _recently_sent.items() if v < cutoff]
    for k in expired:
        del _recently_sent[k]


async def _resolve_smtp_settings(db=None):
    """Resolve SMTP settings from the in-memory cache, with env fallback."""
    cached = get_smtp_settings_cache()
    actual_host = cached.get("smtp_host") or SMTP_HOST
    actual_port = cached.get("smtp_port") or SMTP_PORT
    actual_user = cached.get("smtp_user") or SMTP_USER
    actual_password = cached.get("smtp_password") or SMTP_PASSWORD
    actual_to = cached.get("alert_email_to") or ALERT_EMAIL_TO
    return actual_host, actual_port, actual_user, actual_password, actual_to


def _build_html_email(alert: dict) -> str:
    """Build a professional HTML email template for the alert."""
    alert_type = alert.get("type", "unknown")
    priority = alert.get("priority", "MEDIUM")
    message = alert.get("message", "Alert generated")
    aisle = alert.get("aisle", "N/A")
    shelf = alert.get("shelfId", "N/A")
    product = alert.get("product_name", "") or alert.get("productId", "N/A")
    revenue_impact = alert.get("revenue_impact", 0)
    suggested_action = alert.get("suggested_action", "Inspect shelf immediately")
    created_at = alert.get("createdAt", datetime.now().isoformat())
    alert_id = alert.get("alert_id", "N/A")

    # Priority color mapping
    priority_colors = {
        "CRITICAL": "#FF4757",
        "HIGH": "#FF6B35",
        "MEDIUM": "#FFD700",
        "LOW": "#00D4AA",
    }
    priority_color = priority_colors.get(priority, "#FFD700")

    # Alert type labels
    type_labels = {
        "stockout": "🔴 Stockout Alert",
        "low_stock": "🟡 Low Stock Warning",
        "planogram_violation": "🟣 Planogram Violation",
        "predictive_stockout": "🟠 Predictive Stockout",
    }
    type_label = type_labels.get(alert_type, "⚠️ Alert")

    # Stock status
    stock_level = alert.get("stock_level", "")
    if alert_type == "stockout":
        stock_status = "OUT OF STOCK"
        stock_color = "#FF4757"
    elif alert_type == "low_stock":
        stock_status = "LOW — 2-3 units remaining"
        stock_color = "#FFD700"
    elif alert_type == "planogram_violation":
        stock_status = "Compliance Issue"
        stock_color = "#A55EEA"
    else:
        stock_status = "At Risk"
        stock_color = "#FF6B35"

    # Urgency estimate
    urgency = "Immediate" if priority in ("CRITICAL", "HIGH") else "Within 2 hours"

    return f"""<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background:#0D1117;font-family:'Segoe UI',Roboto,'Helvetica Neue',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#161B22;border-radius:16px;overflow:hidden;margin-top:24px;margin-bottom:24px;">
    
    <!-- Header -->
    <tr>
      <td style="background:linear-gradient(135deg,#FF6B35 0%,#FF8C42 100%);padding:24px 32px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td>
              <span style="font-size:24px;font-weight:800;color:#fff;font-family:'Segoe UI',sans-serif;">🛒 SmartShelf AI</span>
              <br>
              <span style="font-size:13px;color:rgba(255,255,255,0.85);letter-spacing:0.5px;">Retail Shelf Intelligence Platform</span>
            </td>
            <td style="text-align:right;">
              <span style="background:rgba(255,255,255,0.2);padding:6px 16px;border-radius:20px;color:#fff;font-size:12px;font-weight:700;letter-spacing:0.5px;">ALERT</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Alert Type Banner -->
    <tr>
      <td style="padding:24px 32px 8px;">
        <div style="font-size:20px;font-weight:700;color:#E6EDF3;">{type_label}</div>
        <div style="font-size:14px;color:#8B949E;margin-top:4px;">{created_at[:19].replace('T', ' at ')}</div>
      </td>
    </tr>

    <!-- Priority Badge -->
    <tr>
      <td style="padding:8px 32px 16px;">
        <span style="background:{priority_color};color:#fff;padding:4px 14px;border-radius:12px;font-size:12px;font-weight:700;letter-spacing:1px;">{priority} PRIORITY</span>
      </td>
    </tr>

    <!-- Alert Message -->
    <tr>
      <td style="padding:0 32px 24px;">
        <div style="background:#1C2128;border:1px solid #30363D;border-radius:12px;padding:20px;">
          <div style="font-size:15px;color:#E6EDF3;line-height:1.6;">{message}</div>
        </div>
      </td>
    </tr>

    <!-- Key Metrics Grid -->
    <tr>
      <td style="padding:0 32px 24px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td width="48%" style="background:#1C2128;border:1px solid #30363D;border-radius:12px;padding:16px;vertical-align:top;">
              <div style="font-size:11px;color:#8B949E;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Store / Location</div>
              <div style="font-size:15px;color:#E6EDF3;font-weight:600;">Aisle {aisle} — Shelf {shelf}</div>
            </td>
            <td width="4%"></td>
            <td width="48%" style="background:#1C2128;border:1px solid #30363D;border-radius:12px;padding:16px;vertical-align:top;">
              <div style="font-size:11px;color:#8B949E;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Product / SKU</div>
              <div style="font-size:15px;color:#E6EDF3;font-weight:600;">{product}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <tr>
      <td style="padding:0 32px 24px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td width="48%" style="background:#1C2128;border:1px solid #30363D;border-radius:12px;padding:16px;vertical-align:top;">
              <div style="font-size:11px;color:#8B949E;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Stock Status</div>
              <div style="font-size:15px;color:{stock_color};font-weight:700;">{stock_status}</div>
            </td>
            <td width="4%"></td>
            <td width="48%" style="background:#1C2128;border:1px solid #30363D;border-radius:12px;padding:16px;vertical-align:top;">
              <div style="font-size:11px;color:#8B949E;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Est. Revenue Impact</div>
              <div style="font-size:15px;color:#FF6B35;font-weight:700;">₹{revenue_impact:,.0f} at risk</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Predicted Impact -->
    <tr>
      <td style="padding:0 32px 24px;">
        <div style="background:rgba(255,107,53,0.08);border:1px solid rgba(255,107,53,0.2);border-radius:12px;padding:16px;">
          <div style="font-size:11px;color:#FF6B35;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;font-weight:700;">📊 Predicted Impact</div>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-size:13px;color:#8B949E;padding:2px 0;">Estimated Lost Sales:</td>
              <td style="font-size:13px;color:#E6EDF3;font-weight:600;text-align:right;">₹{revenue_impact:,.0f}/hour</td>
            </tr>
            <tr>
              <td style="font-size:13px;color:#8B949E;padding:2px 0;">Urgency:</td>
              <td style="font-size:13px;color:{priority_color};font-weight:600;text-align:right;">{urgency}</td>
            </tr>
          </table>
        </div>
      </td>
    </tr>

    <!-- Suggested Action -->
    <tr>
      <td style="padding:0 32px 24px;">
        <div style="background:rgba(0,212,170,0.08);border:1px solid rgba(0,212,170,0.2);border-radius:12px;padding:16px;">
          <div style="font-size:11px;color:#00D4AA;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;font-weight:700;">✅ Recommended Action</div>
          <div style="font-size:14px;color:#E6EDF3;line-height:1.5;">{suggested_action}</div>
        </div>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding:24px 32px;background:#0D1117;border-top:1px solid #30363D;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="font-size:11px;color:#484F58;">
              Alert ID: {alert_id}<br>
              Generated: {created_at[:19].replace('T', ' ')}
            </td>
            <td style="text-align:right;font-size:11px;color:#484F58;">
              🛒 SmartShelf AI v1.0<br>
              Automated Alert System
            </td>
          </tr>
        </table>
      </td>
    </tr>

  </table>
</body>
</html>"""


def _send_email_sync(subject: str, html_body: str, to_email: str, smtp_host: str, smtp_port: int, smtp_user: str, smtp_password: str) -> bool:
    """Synchronous email send with retry."""
    for attempt in range(1, MAX_RETRIES + 1):
        try:
            msg = MIMEMultipart("alternative")
            msg["Subject"] = subject
            msg["From"] = f"SmartShelf AI <{smtp_user}>"
            msg["To"] = to_email

            # Plain text fallback
            plain = f"SmartShelf AI Alert\n\n{subject}\n\nPlease check your dashboard for details."
            msg.attach(MIMEText(plain, "plain"))
            msg.attach(MIMEText(html_body, "html"))

            server = smtplib.SMTP(smtp_host, smtp_port, timeout=15)
            server.ehlo()
            server.starttls()
            server.ehlo()
            server.login(smtp_user, smtp_password)
            server.sendmail(smtp_user, to_email, msg.as_string())
            server.quit()
            return True
        except Exception as e:
            print(f"[Email] Attempt {attempt}/{MAX_RETRIES} failed: {e}")
            if attempt < MAX_RETRIES:
                import time
                time.sleep(RETRY_DELAY_SECONDS)
    return False


async def send_alert_email(alert: dict, db=None):
    """
    Send alert email asynchronously. Checks cooldown, sends via SMTP,
    logs result to database. Limits to MAX_EMAILS_PER_SESSION total emails.
    """
    global _emails_sent_count

    # Check global email limit
    if _emails_sent_count >= MAX_EMAILS_PER_SESSION:
        print(f"[Email] Session limit reached ({MAX_EMAILS_PER_SESSION} emails sent) — skipping")
        return {"status": "skipped", "reason": f"Session limit of {MAX_EMAILS_PER_SESSION} emails reached"}

    # Resolve SMTP settings from saved configuration first, then fall back to .env.
    actual_host, actual_port, actual_user, actual_password, actual_to = await _resolve_smtp_settings(db=db)

    if not actual_user or not actual_password:
      print("[Email] SMTP not configured — skipping email alert")
      return {"status": "skipped", "reason": "SMTP not configured"}

    if not actual_to:
        print("[Email] No recipient configured — skipping email alert")
        return {"status": "skipped", "reason": "No recipient email"}

    # Cooldown check
    if _is_in_cooldown(alert):
        print(f"[Email] Alert in cooldown — skipping duplicate email")
        return {"status": "skipped", "reason": "Cooldown active"}

    # Build email
    alert_type = alert.get("type", "alert")
    priority = alert.get("priority", "MEDIUM")
    aisle = alert.get("aisle", "")
    type_labels = {
        "stockout": "STOCKOUT",
        "low_stock": "LOW STOCK",
        "planogram_violation": "PLANOGRAM VIOLATION",
        "predictive_stockout": "PREDICTIVE STOCKOUT",
    }
    type_label = type_labels.get(alert_type, "ALERT")
    subject = f"[{priority}] SmartShelf AI — {type_label} — Aisle {aisle}"

    html_body = _build_html_email(alert)

    # Send in background thread to not block the event loop
    loop = asyncio.get_event_loop()
    success = await loop.run_in_executor(
        None,
        _send_email_sync,
        subject, html_body, actual_to,
        actual_host, actual_port, actual_user, actual_password,
    )

    # Log to database
    email_log = {
        "alert_id": alert.get("alert_id", ""),
        "alert_message": alert.get("message", ""),
        "recipient": actual_to,
        "email_sent": success,
        "timestamp": datetime.now().isoformat(),
        "attempts": MAX_RETRIES if not success else 1,
    }

    if db is not None:
        try:
            await db.email_logs.insert_one(email_log)
        except Exception as e:
            print(f"[Email] Failed to log email status: {e}")

    if success:
        _mark_sent(alert)
        _emails_sent_count += 1
        remaining = MAX_EMAILS_PER_SESSION - _emails_sent_count
        print(f"[Email] ✅ Alert email sent to {actual_to} — {subject} ({_emails_sent_count}/{MAX_EMAILS_PER_SESSION}, {remaining} remaining)")
    else:
        print(f"[Email] ❌ Failed to send alert email after {MAX_RETRIES} retries")

    return {"status": "sent" if success else "failed", "recipient": actual_to, "subject": subject}

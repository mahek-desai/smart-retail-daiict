"""
Email Alert Sender — SMTP-based notification service
Sends HTML-formatted alert emails for stockout/compliance events
"""
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from datetime import datetime
from config import SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, ALERT_EMAIL_TO


def send_alert_email(alert: dict):
    """
    Send an HTML email alert.
    Only sends if SMTP credentials are configured.
    """
    if not SMTP_USER or not SMTP_PASSWORD or not ALERT_EMAIL_TO:
        print("[Email] SMTP not configured — skipping email alert")
        return False

    try:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = f"🚨 SmartShelf Alert: {alert.get('type', 'alert').upper()} — {alert.get('priority', 'MEDIUM')}"
        msg["From"] = SMTP_USER
        msg["To"] = ALERT_EMAIL_TO

        # Build HTML body
        html_body = _build_alert_html(alert)
        msg.attach(MIMEText(html_body, "html"))

        # Send via SMTP
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_USER, SMTP_PASSWORD)
            server.sendmail(SMTP_USER, ALERT_EMAIL_TO, msg.as_string())

        print(f"[Email] Alert email sent to {ALERT_EMAIL_TO} ✅")
        return True

    except Exception as e:
        print(f"[Email] Failed to send: {e}")
        return False


def _build_alert_html(alert: dict) -> str:
    """Build rich HTML email for alert notification."""
    priority = alert.get("priority", "MEDIUM")
    priority_colors = {
        "CRITICAL": "#FF4757",
        "HIGH": "#FF6B35",
        "MEDIUM": "#FFD700",
        "LOW": "#00D4AA",
    }
    color = priority_colors.get(priority, "#FFD700")

    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            body {{ font-family: 'Segoe UI', Arial, sans-serif; background: #0d1520; color: #f0f4ff; margin: 0; padding: 20px; }}
            .container {{ max-width: 600px; margin: 0 auto; background: #141d2b; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08); }}
            .header {{ background: linear-gradient(135deg, {color}22, {color}08); padding: 24px 32px; border-bottom: 1px solid rgba(255,255,255,0.06); }}
            .header h1 {{ margin: 0; font-size: 22px; color: {color}; }}
            .header .subtitle {{ color: rgba(240,244,255,0.6); font-size: 14px; margin-top: 4px; }}
            .body {{ padding: 24px 32px; }}
            .badge {{ display: inline-block; background: {color}22; color: {color}; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 700; letter-spacing: 0.5px; }}
            .field {{ margin: 16px 0; }}
            .field-label {{ color: rgba(240,244,255,0.4); font-size: 11px; text-transform: uppercase; letter-spacing: 1px; }}
            .field-value {{ color: #f0f4ff; font-size: 16px; margin-top: 4px; }}
            .impact {{ background: rgba(255,71,87,0.1); border: 1px solid rgba(255,71,87,0.2); border-radius: 10px; padding: 16px; margin: 20px 0; }}
            .impact-value {{ font-size: 28px; font-weight: 700; color: {color}; }}
            .action {{ background: rgba(0,212,170,0.08); border: 1px solid rgba(0,212,170,0.2); border-radius: 10px; padding: 16px; margin: 16px 0; }}
            .footer {{ padding: 16px 32px; border-top: 1px solid rgba(255,255,255,0.06); text-align: center; color: rgba(240,244,255,0.3); font-size: 12px; }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🚨 SmartShelf AI Alert</h1>
                <div class="subtitle">{datetime.now().strftime('%B %d, %Y at %I:%M %p')}</div>
            </div>
            <div class="body">
                <span class="badge">{priority} PRIORITY</span>

                <div class="field">
                    <div class="field-label">Alert Type</div>
                    <div class="field-value">{alert.get('type', '').replace('_', ' ').title()}</div>
                </div>

                <div class="field">
                    <div class="field-label">Message</div>
                    <div class="field-value">{alert.get('message', 'N/A')}</div>
                </div>

                <div class="field">
                    <div class="field-label">Location</div>
                    <div class="field-value">Aisle {alert.get('aisle', 'N/A')} · Shelf {alert.get('shelf', 'N/A')} · Row {alert.get('row', 'N/A')}, Position {alert.get('position', 'N/A')}</div>
                </div>

                <div class="impact">
                    <div class="field-label">Estimated Revenue Impact</div>
                    <div class="impact-value">₹{alert.get('revenue_impact', 0):,.0f}</div>
                    <div style="color: rgba(240,244,255,0.5); font-size: 13px; margin-top: 4px;">at risk if not addressed within 3 hours</div>
                </div>

                <div class="action">
                    <div class="field-label">Suggested Action</div>
                    <div class="field-value">{alert.get('suggested_action', 'Review and take action')}</div>
                </div>
            </div>
            <div class="footer">
                SmartShelf AI · Powered by YOLO11 + ResNet50 · DAU Hackathon 2025
            </div>
        </div>
    </body>
    </html>
    """

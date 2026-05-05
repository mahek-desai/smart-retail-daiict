import { useState, useEffect } from 'react';
import { getSmtpSettings, saveSmtpSettings, testSmtpConnection } from '../services/api.js';
import './SettingsModal.css';

export default function SettingsModal({ onClose }) {
  const [smtpHost, setSmtpHost] = useState('smtp.gmail.com');
  const [smtpPort, setSmtpPort] = useState('587');
  const [smtpUser, setSmtpUser] = useState('shreypanwala@gmail.com');
  const [smtpPassword, setSmtpPassword] = useState('••••••••');
  const [alertEmailTo, setAlertEmailTo] = useState('anandnakum23@gmail.com');
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }
  const [loading, setLoading] = useState(false);

  // Load existing settings on mount
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500);

    (async () => {
      try {
        const data = await getSmtpSettings({ signal: controller.signal });
        if (cancelled) return;
        setSmtpHost(data.smtp_host || 'smtp.gmail.com');
        setSmtpPort(String(data.smtp_port || 587));
        setSmtpUser(data.smtp_user || '');
        setSmtpPassword(data.smtp_password || '');
        setAlertEmailTo(data.alert_email_to || '');
      } catch {
        // Use defaults
      } finally {
        clearTimeout(timeoutId);
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const getPayload = () => ({
    smtp_host: smtpHost,
    smtp_port: parseInt(smtpPort) || 587,
    smtp_user: smtpUser,
    smtp_password: smtpPassword,
    alert_email_to: alertEmailTo,
  });

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setStatus(null);
    try {
      const res = await saveSmtpSettings(getPayload());
      setStatus({ type: 'success', message: res.message || 'Settings saved!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to save' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleTest = async () => {
    setIsTesting(true);
    setStatus(null);
    try {
      const res = await testSmtpConnection(getPayload());
      setStatus({ type: 'success', message: res.message || 'Test email sent!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'SMTP test failed' });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>⚙️ Application Settings</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
              Loading settings...
            </div>
          ) : (
            <section className="settings-section">
              <h3>📧 SMTP Email Configuration</h3>
              <p className="settings-desc">
                Configure the email server used for sending stockout, planogram violation, and anomaly alerts to staff members.
              </p>
              
              <form onSubmit={handleSave} className="settings-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>SMTP Host</label>
                    <input 
                      type="text" 
                      value={smtpHost} 
                      onChange={(e) => setSmtpHost(e.target.value)} 
                      placeholder="e.g. smtp.gmail.com" 
                    />
                  </div>
                  <div className="form-group form-group-small">
                    <label>Port</label>
                    <input 
                      type="number" 
                      value={smtpPort} 
                      onChange={(e) => setSmtpPort(e.target.value)} 
                      placeholder="587" 
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>SMTP Username</label>
                  <input 
                    type="email" 
                    value={smtpUser} 
                    onChange={(e) => setSmtpUser(e.target.value)} 
                    placeholder="your-email@gmail.com" 
                  />
                </div>
                
                <div className="form-group">
                  <label>SMTP Password / App Password</label>
                  <input 
                    type="password" 
                    value={smtpPassword} 
                    onChange={(e) => setSmtpPassword(e.target.value)} 
                    placeholder="App-specific password"
                    onFocus={(e) => { if (e.target.value === '••••••••') setSmtpPassword(''); }}
                  />
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '6px', lineHeight: 1.5 }}>
                    For Gmail: Use an <a href="https://myaccount.google.com/apppasswords" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>App Password</a> (not your regular password). Enable 2FA first.
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Default Alert Recipient</label>
                  <input 
                    type="email" 
                    value={alertEmailTo} 
                    onChange={(e) => setAlertEmailTo(e.target.value)} 
                    placeholder="staff@yourstore.com" 
                  />
                </div>

                {status && (
                  <div className={`settings-status ${status.type}`}>
                    {status.type === 'success' ? '✓' : '✗'} {status.message}
                  </div>
                )}

                <div className="form-actions">
                  <button 
                    type="button" 
                    className="btn-secondary btn-test" 
                    onClick={handleTest}
                    disabled={isTesting || !smtpUser}
                  >
                    {isTesting ? 'Testing...' : '📨 Send Test Email'}
                  </button>
                  <button type="submit" className="btn-primary" disabled={isSaving}>
                    {isSaving ? 'Saving...' : '💾 Save Settings'}
                  </button>
                </div>
              </form>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

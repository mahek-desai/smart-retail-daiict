import { useEffect, useState, useRef, useCallback } from 'react';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function FloatingAlert() {
  const { language, content } = useI18n();
  const [visible, setVisible] = useState(false);
  const [alertIdx, setAlertIdx] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const hideTimer = useRef(null);

  const speakAlert = useCallback((text) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 0.8;
    // Set language for speech
    if (language === 'hi') utterance.lang = 'hi-IN';
    else if (language === 'gu') utterance.lang = 'gu-IN';
    else utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  }, [voiceEnabled, language]);

  const show = useCallback((idx) => {
    setAlertIdx(idx);
    setVisible(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setVisible(false), 7000);

    // Speak the alert
    const a = content.floatingAlerts[idx];
    if (a) speakAlert(`Alert: ${a.title}. ${a.sub}`);
  }, [content.floatingAlerts, speakAlert]);

  useEffect(() => {
    const t1 = setTimeout(() => show(0), 5000);
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % content.floatingAlerts.length;
      show(idx);
    }, 18000);
    return () => { clearTimeout(t1); clearInterval(interval); clearTimeout(hideTimer.current); };
  }, [content.floatingAlerts, show]);

  if (!visible) return null;
  const a = content.floatingAlerts[alertIdx];

  return (
    <div className="floating-alert">
      <div className="floating-alert-icon">🚨</div>
      <div className="floating-alert-content">
        <div className="floating-alert-title">{a.title}</div>
        <div className="floating-alert-sub">{a.sub}</div>
      </div>
      <div className="floating-alert-actions">
        <button
          className="floating-alert-voice"
          onClick={(e) => {
            e.stopPropagation();
            if (voiceEnabled) window.speechSynthesis?.cancel();
            setVoiceEnabled(!voiceEnabled);
          }}
          title={voiceEnabled ? 'Mute voice alerts' : 'Enable voice alerts'}
        >
          {voiceEnabled ? '🔊' : '🔇'}
        </button>
        <button className="floating-alert-close" onClick={() => { setVisible(false); window.speechSynthesis?.cancel(); }}>✕</button>
      </div>
    </div>
  );
}

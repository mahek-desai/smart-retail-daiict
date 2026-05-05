import { useState, useRef, useEffect } from 'react';
import { useI18n } from '../i18n/I18nProvider.jsx';

const FLAGS = { en: '🇬🇧', hi: '🇮🇳', gu: '🇮🇳' };

export default function LanguageSwitcher() {
  const { language, setLanguage, languages, content } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const current = languages.find((l) => l.code === language);

  return (
    <div className="lang-dropdown" ref={ref}>
      <button
        className="lang-trigger"
        onClick={() => setOpen(!open)}
        title={content.languageSwitcher.ariaLabel}
        type="button"
      >
        <span className="lang-globe">🌐</span>
        <span className="lang-current">{FLAGS[language]} {content.languageSwitcher.options[language]}</span>
        <span className={`lang-chevron ${open ? 'open' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="lang-menu">
          {languages.map((item) => (
            <button
              key={item.code}
              type="button"
              className={`lang-menu-item ${language === item.code ? 'active' : ''}`}
              onClick={() => { setLanguage(item.code); setOpen(false); }}
            >
              <span className="lang-flag">{FLAGS[item.code]}</span>
              <span className="lang-name">{content.languageSwitcher.options[item.code] || item.nativeLabel}</span>
              {language === item.code && <span className="lang-check">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

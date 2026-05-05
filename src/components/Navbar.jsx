import LanguageSwitcher from './LanguageSwitcher.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function Navbar({ theme, onToggleTheme, onOpenSettings }) {
  const { content } = useI18n();
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav id="main-nav">
      <a className="nav-logo" onClick={() => scrollTo('hero')}>
        <div className="nav-logo-icon">🛒</div>
        {content.nav.logo}
      </a>
      <ul className="nav-links">
        {['analysis', 'features', 'monitoring', 'dashboard', 'pipeline', 'innovation', 'simulator'].map((id) => (
          <li key={id}>
            <a onClick={() => scrollTo(id)}>
              {content.nav.links[id] || id}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav-right">
        <LanguageSwitcher />
        <button className="settings-btn" onClick={onOpenSettings} title="Settings" style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-primary)' }}>
          ⚙️
        </button>
        <div
          className="theme-toggle"
          id="themeToggle"
          title={content.nav.themeToggle}
          onClick={onToggleTheme}
        />
      </div>
    </nav>
  );
}

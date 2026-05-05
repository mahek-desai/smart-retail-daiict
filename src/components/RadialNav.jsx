import { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import './RadialNav.css';

const NAV_ITEMS = [
  { id: 'hero',          label: 'Home',         icon: '🏠' },
  { id: 'analysis',     label: 'Analysis',     icon: '🔬' },
  { id: 'features',     label: 'Features',     icon: '⚡' },
  { id: 'monitoring',   label: 'Monitoring',   icon: '📡' },
  { id: 'dashboard',    label: 'Dashboard',    icon: '📊' },
  { id: 'forecasting',  label: 'Forecasting',  icon: '📈' },
  { id: 'pipeline',     label: 'Pipeline',     icon: '🔧' },
  { id: 'innovation',   label: 'Innovation',   icon: '🏆' },
  { id: 'feedback-loop',label: 'Feedback AI',  icon: '🔄' },
  { id: 'simulator',    label: 'Simulator',    icon: '🔮' },
];

export default function RadialNav({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const itemsRef = useRef([]);
  const tlRef = useRef(null);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const toggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  // Animate items in a quarter-circle arc from bottom-left going upward
  useEffect(() => {
    if (tlRef.current) tlRef.current.kill();

    const items = itemsRef.current.filter(Boolean);
    const count = items.length;
    // Arc goes from 22° (mostly right, slightly up) → 92° (straight up, slight left)
    // This keeps items in the top-left quadrant away from page content
    const radius = 290;
    const startAngle = 22;
    const endAngle = 92;

    if (isOpen) {
      const tl = gsap.timeline();
      items.forEach((item, i) => {
        const angle = startAngle + (endAngle - startAngle) * (i / (count - 1));
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = -Math.sin(rad) * radius; // negative because CSS Y is inverted

        tl.to(item, {
          x, y,
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'back.out(1.7)',
        }, i * 0.04);
      });
      tlRef.current = tl;
    } else {
      const tl = gsap.timeline();
      items.forEach((item, i) => {
        tl.to(item, {
          x: 0, y: 0,
          opacity: 0,
          scale: 0.3,
          duration: 0.25,
          ease: 'power2.in',
        }, i * 0.03);
      });
      tlRef.current = tl;
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`radial-nav-backdrop ${isOpen ? 'visible' : ''}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Brand text */}
      <div className={`radial-nav-brand ${isOpen ? 'visible' : ''}`}>
        Smart<span>Shelf</span> AI
      </div>

      {/* Menu items */}
      <div className={`radial-nav-items ${isOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item, i) => (
          <div
            key={item.id}
            ref={el => itemsRef.current[i] = el}
            className={`radial-nav-item ${isOpen ? 'visible' : ''}`}
            onClick={() => scrollTo(item.id)}
          >
            <div className="radial-nav-item-dot">{item.icon}</div>
            <div className="radial-nav-item-label">{item.label}</div>
          </div>
        ))}
        {/* Theme toggle as last item */}
        <div
          ref={el => itemsRef.current[NAV_ITEMS.length] = el}
          className={`radial-nav-item ${isOpen ? 'visible' : ''}`}
          onClick={onToggleTheme}
        >
          <div className="radial-nav-item-dot">{theme === 'dark' ? '☀️' : '🌙'}</div>
          <div className="radial-nav-item-label">{theme === 'dark' ? 'Light' : 'Dark'} Mode</div>
        </div>
      </div>

      {/* Trigger button */}
      <button
        className={`radial-nav-trigger ${isOpen ? 'open' : ''}`}
        onClick={toggle}
        aria-label="Toggle navigation"
      >
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          {isOpen ? (
            <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          ) : (
            <>
              <rect x="3" y="5" width="18" height="2" rx="1" />
              <rect x="3" y="11" width="18" height="2" rx="1" />
              <rect x="3" y="17" width="18" height="2" rx="1" />
            </>
          )}
        </svg>
      </button>
    </>
  );
}

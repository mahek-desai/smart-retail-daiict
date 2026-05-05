import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function StatsSection() {
  const { content } = useI18n();
  const STATS = [
    { id: 'cnt1', target: '$1T', num: 1, display: (v) => (v < 1 ? `$${(v).toFixed(1)}T` : '$1T') },
    { id: 'cnt2', target: '10x', num: 10, display: (v) => `${Math.round(v)}x` },
    { id: 'cnt3', target: '94%', num: 94, display: (v) => `${Math.round(v)}%` },
    { id: 'cnt4', target: '60%', num: 60, display: (v) => `${Math.round(v)}%` },
  ];
  const [vals, setVals] = useState(STATS.map(s => s.display(0)));
  const started = useRef(false);
  const containerRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          let startTs = null;
          const step = (ts) => {
            if (!startTs) startTs = ts;
            const p = Math.min((ts - startTs) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVals(STATS.map((stat) => (p < 1 ? stat.display(eased * stat.num) : stat.target)));
            if (p < 1) {
              rafRef.current = requestAnimationFrame(step);
            }
          };
          rafRef.current = requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.3 });

    if (containerRef.current) observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section className="stats-section" ref={containerRef}>
      <div className="reveal">
        <div className="section-tag" style={{ justifyContent: 'center' }}>{content.stats.tag}</div>
        <h2 className="section-title">{content.stats.title.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h2>
      </div>
      <div className="stats-grid" style={{ marginTop: 64 }}>
        {STATS.map((stat, i) => (
          <div key={stat.id} className="reveal" style={{ transitionDelay: `${(i+1)*0.1}s` }}>
            <div className="stat-num">{vals[i]}</div>
            <div className="stat-label">{content.stats.labels[i]}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

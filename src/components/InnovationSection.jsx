import { useRef, useEffect, useState } from 'react';
import { ParticleCard, GlobalSpotlight } from './MagicBento.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';
import { TECH_PILLS } from '../data.js';

export default function InnovationSection() {
  const gridRef = useRef(null);
  const orbitRef = useRef(null);
  const [hoveredPill, setHoveredPill] = useState(null);
  const { content } = useI18n();
  const resolvedPills = (content.innovation.pills || []).map((pill) => {
    if (typeof pill === 'string') {
      const matched = TECH_PILLS.find((p) => p.label === pill);
      return { label: pill, icon: matched?.icon || '🔹' };
    }
    return {
      label: pill.label || '',
      icon: pill.icon || '🔹',
    };
  }).filter((pill) => pill.label);

  // Animate tech pills on scroll into view
  useEffect(() => {
    const el = orbitRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.classList.add('tech-orbit-active');
        }
      });
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="innovation">
        <div className="innovation-section">
          <div className="reveal" style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
            <div className="section-tag" style={{ justifyContent: 'center' }}>{content.innovation.tag}</div>
            <h2 className="section-title">{content.innovation.title.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>{content.innovation.sub}</p>
          </div>

          <GlobalSpotlight
            containerRef={gridRef}
            spotlightRadius={400}
            glowColor="255, 107, 53"
          />
          <div className="innovation-grid" ref={gridRef}>
            {content.innovation.items.map((card, i) => (
              <ParticleCard
                key={card.num}
                className="inno-card reveal"
                style={{
                  transitionDelay: `${(i+1)*0.1}s`,
                  ...(card.fullWidth ? { gridColumn: '1 / -1' } : {}),
                }}
                particleCount={8}
                glowColor="255, 107, 53"
                clickEffect
              >
                <div className="inno-num">{card.num}</div>
                <div className="inno-content">
                  <div className="inno-title">{card.title}</div>
                  <div className="inno-desc" dangerouslySetInnerHTML={{ __html: card.desc }} />
                </div>
              </ParticleCard>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack — Animated Orbital Display */}
      <section className="tech-section">
        <div className="tech-inner">
          <div className="reveal" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div className="section-tag">{content.innovation.techTag}</div>
              <h2 className="section-title" style={{ fontSize: '2rem' }}>{content.innovation.techTitle.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h2>
            </div>
            <p className="section-sub" style={{ maxWidth: 400 }}>{content.innovation.techSub}</p>
          </div>

          {/* Animated Orbital Tech Display */}
          <div className="tech-orbit-container reveal" style={{ transitionDelay: '0.2s' }} ref={orbitRef}>
            {/* Central core */}
            <div className="tech-orbit-core">
              <div className="tech-orbit-core-inner">
                <div className="tech-orbit-core-icon">🧠</div>
                <div className="tech-orbit-core-text">{content.innovation.coreTitle}</div>
                <div className="tech-orbit-core-sub">{content.innovation.coreSub}</div>
              </div>
              <div className="tech-orbit-core-ring ring-1" />
              <div className="tech-orbit-core-ring ring-2" />
              <div className="tech-orbit-core-ring ring-3" />
            </div>

            {/* Orbital pills */}
            <div className="tech-orbit-pills">
              {resolvedPills.map((pill, i) => {
                const totalPills = Math.max(resolvedPills.length, 1);
                const angle = (360 / totalPills) * i - 90;
                const onOuterRing = i % 2 === 0;
                const radiusX = onOuterRing ? 290 : 235;
                const radiusY = onOuterRing ? 185 : 145;
                const x = Math.cos((angle * Math.PI) / 180) * radiusX;
                const y = Math.sin((angle * Math.PI) / 180) * radiusY;

                return (
                  <div
                    key={`${pill.label}-${i}`}
                    className={`tech-orbit-pill ${hoveredPill === pill.label ? 'hovered' : ''}`}
                    style={{
                      '--orbit-x': `${x}px`,
                      '--orbit-y': `${y}px`,
                      '--orbit-delay': `${i * 0.08}s`,
                      '--orbit-index': i,
                    }}
                    onMouseEnter={() => setHoveredPill(pill.label)}
                    onMouseLeave={() => setHoveredPill(null)}
                  >
                    <span className="tech-orbit-pill-icon">{pill.icon}</span>
                    <span className="tech-orbit-pill-label">{pill.label}</span>
                    {hoveredPill === pill.label && (
                      <div className="tech-orbit-pill-glow" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Connection lines (SVG) */}
            <svg className="tech-orbit-lines" viewBox="-350 -230 700 460" xmlns="http://www.w3.org/2000/svg">
              {resolvedPills.map((pill, i) => {
                const totalPills = Math.max(resolvedPills.length, 1);
                const angle = (360 / totalPills) * i - 90;
                const onOuterRing = i % 2 === 0;
                const x = Math.cos((angle * Math.PI) / 180) * (onOuterRing ? 290 : 235);
                const y = Math.sin((angle * Math.PI) / 180) * (onOuterRing ? 185 : 145);
                return (
                  <line
                    key={`${pill.label}-line-${i}`}
                    x1="0" y1="0" x2={x} y2={y}
                    className="tech-orbit-line"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                );
              })}
            </svg>
          </div>

          {/* Fallback flat pills for mobile */}
          <div className="tech-pills-mobile reveal" style={{ transitionDelay: '0.2s' }}>
              {resolvedPills.map((pill, i) => (
              <div
                  key={`${pill.label}-mobile-${i}`}
                className="tech-pill-animated"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                  <span className="tech-pill-icon">{pill.icon}</span>
                  {pill.label}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

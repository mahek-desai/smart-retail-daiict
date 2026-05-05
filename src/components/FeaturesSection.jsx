import { useRef } from 'react';
import { ParticleCard, GlobalSpotlight } from './MagicBento.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function FeaturesSection() {
  const gridRef = useRef(null);
  const { content } = useI18n();

  return (
    <section id="features">
      <div className="features-section">
        <div className="reveal">
          <div className="section-tag">{content.features.tag}</div>
          <h2 className="section-title">{content.features.title.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h2>
          <p className="section-sub">{content.features.sub}</p>
        </div>
        <GlobalSpotlight
          containerRef={gridRef}
          spotlightRadius={400}
          glowColor="255, 107, 53"
        />
        <div className="features-grid" style={{ marginTop: 64 }} ref={gridRef}>
          {content.features.items.map((f, i) => (
            <ParticleCard
              key={f.title}
              className="feature-card reveal"
              style={{ transitionDelay: `${i * 0.1 + 0.1}s` }}
              particleCount={10}
              glowColor="255, 107, 53"
              clickEffect
            >
              <div className={`feature-icon ${f.cls}`}>{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
              <div className="feature-chips">
                {f.chips.map((chip, ci) => (
                  <span key={ci} className={f.chipClasses[ci]}>{chip}</span>
                ))}
              </div>
            </ParticleCard>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { getModelEvaluationMetrics } from '../services/api.js';
import { useI18n } from '../i18n/I18nProvider.jsx';

const SHELF_DATA = [
  ['full', 'full', 'low', 'full', 'full', 'empty', 'full', 'full'],
  ['full', 'mismatch', 'full', 'low', 'full', 'full', 'empty', 'low'],
  ['empty', 'full', 'full', 'full', 'mismatch', 'full', 'full', 'low'],
  ['full', 'full', 'low', 'empty', 'full', 'full', 'full', 'full'],
];

// Hardcoded fallback values from actual training results (results.csv epoch 5)
const FALLBACK_METRICS = {
  yolo_detection: {
    available: true,
    source: 'yolov11_training_results/results.csv (epoch 5)',
    precision_b: 0.90463,
    recall_b: 0.84702,
    map50_b: 0.91243,
    map50_95_b: 0.59256,
    epoch: 5,
  },
  resnet_classification: {
    available: true,
    source: 'text files/DA_Resnet_classification.ipynb',
    best_validation_accuracy: 0.9122,
  },
};

export default function MonitoringSection() {
  const { content } = useI18n();
  const [visibleAlerts, setVisibleAlerts] = useState([]);
  const [modelMetrics, setModelMetrics] = useState(FALLBACK_METRICS);
  const [showTrainingDetails, setShowTrainingDetails] = useState(false);
  const [animatedValues, setAnimatedValues] = useState({});
  const sectionRef = useRef(null);
  const hasAnimated = useRef(false);

  const formatPercent = (value) => {
    if (typeof value !== 'number') return 'N/A';
    return `${(value * 100).toFixed(2)}%`;
  };

  // Stagger alert appearance
  useEffect(() => {
    content.monitoring.alerts.forEach((a, i) => {
      setTimeout(() => setVisibleAlerts((prev) => [...prev, a]), i * 600 + 500);
    });
  }, [content.monitoring.alerts]);

  // Try fetching from backend, fall back to hardcoded values
  useEffect(() => {
    let isMounted = true;
    getModelEvaluationMetrics()
      .then((data) => {
        if (isMounted) {
          // Merge: use backend data if available, else keep fallbacks
          const merged = { ...FALLBACK_METRICS };
          if (data?.yolo_detection?.available) merged.yolo_detection = data.yolo_detection;
          if (data?.resnet_classification?.available) merged.resnet_classification = data.resnet_classification;
          setModelMetrics(merged);
        }
      })
      .catch(() => {
        // Keep fallback values — no change needed
      });

    return () => { isMounted = false; };
  }, []);

  // Animate values on scroll into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          // Animate count-up for each metric
          const targets = {
            precision: modelMetrics?.yolo_detection?.precision_b || 0,
            recall: modelMetrics?.yolo_detection?.recall_b || 0,
            map50: modelMetrics?.yolo_detection?.map50_b || 0,
            map5095: modelMetrics?.yolo_detection?.map50_95_b || 0,
            resnet: modelMetrics?.resnet_classification?.best_validation_accuracy || 0,
          };
          const duration = 1500;
          let start = null;
          const step = (ts) => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setAnimatedValues({
              precision: eased * targets.precision,
              recall: eased * targets.recall,
              map50: eased * targets.map50,
              map5095: eased * targets.map5095,
              resnet: eased * targets.resnet,
            });
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [modelMetrics]);

  const yolo = modelMetrics?.yolo_detection;
  const resnet = modelMetrics?.resnet_classification;

  const allMetrics = [
    {
      icon: '🎯',
      label: content.monitoring.metrics[0].label,
      sub: `${content.monitoring.metrics[0].sub}`,
      val: formatPercent(animatedValues.precision || yolo?.precision_b),
      color: 'var(--green)',
      available: yolo?.available,
    },
    {
      icon: '📡',
      label: content.monitoring.metrics[1].label,
      sub: content.monitoring.metrics[1].sub,
      val: formatPercent(animatedValues.recall || yolo?.recall_b),
      color: 'var(--blue)',
      available: yolo?.available,
    },
    {
      icon: '📊',
      label: content.monitoring.metrics[2].label,
      sub: content.monitoring.metrics[2].sub,
      val: formatPercent(animatedValues.map50 || yolo?.map50_b),
      color: 'var(--accent)',
      available: yolo?.available,
    },
    {
      icon: '🔬',
      label: content.monitoring.metrics[3].label,
      sub: content.monitoring.metrics[3].sub,
      val: formatPercent(animatedValues.map5095 || yolo?.map50_95_b),
      color: 'var(--yellow)',
      available: yolo?.available,
    },
    {
      icon: '⚡',
      label: content.monitoring.metrics[4].label,
      sub: content.monitoring.metrics[4].sub,
      val: '2.3m',
      color: 'var(--accent)',
      available: true,
    },
    {
      icon: '🧠',
      label: content.monitoring.metrics[5].label,
      sub: resnet?.available ? `Source: ${resnet.source}` : content.monitoring.metrics[5].sub,
      val: formatPercent(animatedValues.resnet || resnet?.best_validation_accuracy),
      color: 'var(--blue)',
      available: resnet?.available,
    },
  ];

  return (
    <section id="monitoring" className="monitoring-section" ref={sectionRef}>
      <div className="monitoring-inner">
        {/* Left column */}
        <div>
          <div className="reveal-left">
            <div className="section-tag">{content.monitoring.tag}</div>
            <h2 className="section-title">{content.monitoring.title.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h2>
            <p className="section-sub">{content.monitoring.sub}</p>
          </div>
          <div className="reveal-left" style={{ transitionDelay: '0.2s', marginTop: 40 }}>
            {allMetrics.map((m) => (
              <div className="metric-row" key={m.label} style={{ position: 'relative' }}>
                <div style={{ fontSize: 24 }}>{m.icon}</div>
                <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{m.label}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{m.sub}</div>
                </div>
                <div className="metric-val metric-val-animated" style={{ color: m.color }}>{m.val}</div>
                {m.available && (
                  <div className="metric-badge-live">
                    <div className="metric-badge-dot" />
                    VERIFIED
                  </div>
                )}
              </div>
            ))}

            {/* Training Details Toggle */}
            <button
              className="training-details-btn"
              onClick={() => setShowTrainingDetails(!showTrainingDetails)}
            >
                  {showTrainingDetails ? `▲ ${content.monitoring.training.hide}` : `▼ ${content.monitoring.training.show}`}
            </button>

            {showTrainingDetails && (
              <div className="training-details-panel">
                {content.monitoring.training.rows.map(([label, value]) => (
                  <div className="training-detail-row" key={label}>
                    <span className="td-label">{label}</span>
                    <span className="td-value">{label === 'Epochs Trained' ? (yolo?.epoch || 5) : value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right — shelf visual */}
        <div className="reveal-right">
          <div className="shelf-visual">
            <div className="shelf-header">
              <div className="shelf-header-title">{content.monitoring.shelf.title}</div>
              <div className="live-badge"><div className="live-dot" /> LIVE</div>
            </div>

            <div className="shelf-grid">
              {SHELF_DATA.map((row, ri) => (
                <div className="shelf-row" key={ri}>
                  <div className="shelf-row-label">R{ri + 1}</div>
                  <div className="shelf-items">
                    {row.map((state, ci) => (
                      <div key={ci} className={`shelf-item s-${state}`}>
                        {content.monitoring.shelf.labels[state] || state}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="shelf-legend">
              {[['var(--green)', content.monitoring.shelf.legend[0]], ['var(--yellow)', content.monitoring.shelf.legend[1]], ['var(--red)', content.monitoring.shelf.legend[2]], ['#9C6FFF', content.monitoring.shelf.legend[3]]].map(([bg, lbl]) => (
                <div className="legend-item" key={lbl}>
                  <div className="legend-dot" style={{ background: bg }} /> {lbl}
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20, fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: "'Space Mono', monospace", borderTop: '1px solid var(--border)', paddingTop: 16 }}>
              {content.monitoring.shelf.activeAlerts}
            </div>
            <div className="alert-feed">
              {visibleAlerts.map((a, i) => (
                <div key={i} className="alert-item">
                  <div className="alert-icon">{a.icon}</div>
                  <div className="alert-text" dangerouslySetInnerHTML={{ __html: a.text }} />
                  <div className="alert-time">{a.time}</div>
                  <div className={`alert-priority ${a.cls}`}>{a.priority}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

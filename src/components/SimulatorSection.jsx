import { useState, useCallback, useRef, useEffect } from 'react';
import { useI18n } from '../i18n/I18nProvider.jsx';

const DEMAND_RATE = 3.2;

export default function SimulatorSection() {
  const { content } = useI18n();
  const SCENARIOS = Object.entries(content.simulator.scenarioTabs).map(([id, label]) => ({ id, label: `📦 ${label}`, icon: id === 'planogram' ? '📐' : id === 'seasonal' ? '📅' : id === 'staffing' ? '👥' : '📦' }));
  const AISLE_OPTIONS = content.simulator.aisleOptions || ['Aisle A1', 'Aisle A2', 'Aisle A3', 'Aisle B1', 'Aisle B2', 'Aisle C1'];
  const DAY_OPTIONS = content.simulator.dayOptions || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const WEEKEND_DAYS = content.simulator.weekendDays || ['Saturday', 'Sunday', 'Friday'];
  const [activeScenario, setActiveScenario] = useState('stockout');
  const [hours, setHours] = useState(4);
  const [skus, setSkus] = useState(8);
  const [price, setPrice] = useState(350);
  const [aisle, setAisle] = useState(AISLE_OPTIONS[1] || 'Aisle A2');
  const [day, setDay] = useState(DAY_OPTIONS[5] || 'Saturday');
  const [isPeak, setIsPeak] = useState(true);
  const [animatedLoss, setAnimatedLoss] = useState(0);
  const [animatedUnits, setAnimatedUnits] = useState(0);
  const [animatedRecovery, setAnimatedRecovery] = useState(0);
  const prevValuesRef = useRef({ loss: 0, units: 0, recovery: 0 });
  const animFrameRef = useRef(null);

  const peakMultiplier = isPeak ? 1.6 : 1.0;
  const dayMultiplier = WEEKEND_DAYS.includes(day) ? 1.4 : 1.0;

  // Scenario-specific calculations
  const getResults = () => {
    switch (activeScenario) {
      case 'stockout': {
        const units = Math.round(skus * hours * DEMAND_RATE * peakMultiplier * dayMultiplier);
        const loss = units * price;
        const recovery = Math.round(loss * 0.82);
        const severity = loss > 50000 ? 'critical' : loss > 20000 ? 'high' : loss > 8000 ? 'medium' : 'low';
        return { loss, units, recovery, severity };
      }
      case 'planogram': {
        const conversionDrop = skus * 2.4;
        const missedSales = Math.round(skus * hours * 1.8 * peakMultiplier);
        const loss = missedSales * price * 0.6;
        const recovery = Math.round(loss * 0.65);
        const severity = conversionDrop > 20 ? 'critical' : conversionDrop > 12 ? 'high' : 'medium';
        return { loss, units: missedSales, recovery, severity, conversionDrop: conversionDrop.toFixed(1) };
      }
      case 'seasonal': {
        const demandSurge = Math.round(skus * hours * DEMAND_RATE * 2.2 * dayMultiplier);
        const loss = demandSurge * price;
        const recovery = Math.round(loss * 0.72);
        const severity = loss > 80000 ? 'critical' : loss > 40000 ? 'high' : 'medium';
        return { loss, units: demandSurge, recovery, severity };
      }
      case 'staffing': {
        const responseDelay = hours * 12;
        const lostUnits = Math.round(responseDelay * skus * 0.8 * peakMultiplier);
        const loss = lostUnits * price;
        const recovery = Math.round(loss * (1 - (hours * 0.08)));
        const severity = responseDelay > 60 ? 'critical' : responseDelay > 30 ? 'high' : 'medium';
        return { loss, units: lostUnits, recovery, severity, responseDelay };
      }
      default:
        return { loss: 0, units: 0, recovery: 0, severity: 'low' };
    }
  };

  const results = getResults();

  // Animated count-up when values change
  useEffect(() => {
    const prev = prevValuesRef.current;
    const targets = { loss: results.loss, units: results.units, recovery: results.recovery };
    const start = { loss: prev.loss, units: prev.units, recovery: prev.recovery };
    const duration = 600;
    let startTs = null;

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    const step = (ts) => {
      if (!startTs) startTs = ts;
      const p = Math.min((ts - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setAnimatedLoss(Math.round(start.loss + (targets.loss - start.loss) * eased));
      setAnimatedUnits(Math.round(start.units + (targets.units - start.units) * eased));
      setAnimatedRecovery(Math.round(start.recovery + (targets.recovery - start.recovery) * eased));
      if (p < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        prevValuesRef.current = targets;
      }
    };
    animFrameRef.current = requestAnimationFrame(step);
    return () => { if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current); };
  }, [results.loss, results.units, results.recovery]);

  const fmt = (v) => v >= 100000 ? `₹${(v / 100000).toFixed(1)}L` : v >= 1000 ? `₹${(v / 1000).toFixed(1)}K` : `₹${v}`;

  const severityColor = {
    low: 'var(--green)',
    medium: 'var(--yellow)',
    high: 'var(--accent)',
    critical: 'var(--red)',
  };

  const severityAngle = {
    low: 35,
    medium: 75,
    high: 120,
    critical: 160,
  };

  const scenarioLabels = content.simulator.scenarioLabels || {
    stockout: { loss: 'Projected Revenue Loss', units: 'Units Unsold', recovery: 'Recoverable (if restock now)' },
    planogram: { loss: 'Conversion Revenue Loss', units: 'Missed Sales Opportunities', recovery: 'Recoverable (if corrected)' },
    seasonal: { loss: 'Unmet Demand Loss', units: 'Demand Surge Units', recovery: 'Capturable Revenue' },
    staffing: { loss: 'Delay-Caused Loss', units: 'Lost Customer Purchases', recovery: 'Savings with SmartShelf' },
  };

  const labels = scenarioLabels[activeScenario] || scenarioLabels.stockout;

  return (
    <section id="simulator">
      <div className="simulator-section">
        <div className="reveal">
              <div className="section-tag">{content.simulator.tag}</div>
          <h2 className="section-title">{content.simulator.title.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h2>
          <p className="section-sub">{content.simulator.sub}</p>
        </div>

        {/* How it works explanation */}
        <div className="sim-explainer reveal" style={{ transitionDelay: '0.08s' }}>
          <div className="sim-explainer-header">
            <div className="sim-explainer-title">🧭 {content.simulator.useTitle}</div>
          </div>
          <div className="sim-explainer-steps">
            {content.simulator.steps.map((s, i) => (
              <div key={i} className="sim-explainer-step">
                <div className="sim-explainer-step-num">{s.num}</div>
                <div>
                  <div className="sim-explainer-step-label">{s.label}</div>
                  <div className="sim-explainer-step-desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="sim-scenario-cards">
            {content.simulator.cards.map((s, index) => (
              <div key={s.title} className="sim-scenario-info-card">
                <div className="sim-scenario-info-icon" style={{ color: ['var(--red)', '#9C6FFF', 'var(--accent)', 'var(--yellow)'][index] }}>{s.icon}</div>
                <div className="sim-scenario-info-title">{s.title}</div>
                <div className="sim-scenario-info-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scenario Tabs */}
        <div className="sim-tabs reveal" style={{ transitionDelay: '0.15s' }}>
          {SCENARIOS.map(s => (
            <button
              key={s.id}
              className={`sim-tab ${activeScenario === s.id ? 'active' : ''}`}
              onClick={() => setActiveScenario(s.id)}
            >
              <span className="sim-tab-icon">{s.icon}</span>
              {s.label}
            </button>
          ))}
        </div>


        <div className="simulator-card reveal" style={{ transitionDelay: '0.2s' }}>
          <div className="sim-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ fontSize: 32 }}>🔮</div>
              <div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {content.simulator.scenarioTabs[activeScenario] || 'Revenue Impact Simulator'}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {content.simulator.benchmark.demandSim}
                </div>
              </div>
            </div>

            {/* Risk Gauge */}
            <div className="sim-risk-gauge">
              <svg viewBox="0 0 120 70" className="sim-risk-svg">
                <path d="M 15 60 A 50 50 0 0 1 105 60" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" strokeLinecap="round" />
                <path d="M 15 60 A 50 50 0 0 1 105 60" fill="none" stroke={severityColor[results.severity]} strokeWidth="7" strokeLinecap="round"
                  strokeDasharray={`${(severityAngle[results.severity] / 180) * 157} 157`}
                  style={{ transition: 'stroke-dasharray 0.6s ease, stroke 0.3s ease' }}
                />
                <text x="60" y="52" textAnchor="middle" fill={severityColor[results.severity]} fontSize="12" fontWeight="800" fontFamily="'DM Sans', sans-serif" letterSpacing="0.05em">
                  {results.severity.toUpperCase()}
                </text>
              </svg>
              <div className="sim-risk-label">{content.simulator.benchmark.risk}</div>
            </div>
          </div>

          {/* Controls Grid */}
          <div className="sim-controls-enhanced">
            <div className="sim-control-row">
              <div>
                <label>{content.simulator.controls.hours}</label>
                <div className="sim-slider-wrap">
                  <input type="range" className="sim-slider" min="1" max="12" value={hours} onChange={e => setHours(+e.target.value)} />
                  <div className="sim-value">{hours} hrs</div>
                </div>
              </div>
              <div>
                <label>{content.simulator.controls.skus}</label>
                <div className="sim-slider-wrap">
                  <input type="range" className="sim-slider" min="1" max="50" value={skus} onChange={e => setSkus(+e.target.value)} />
                  <div className="sim-value">{skus} SKUs</div>
                </div>
              </div>
              <div>
                <label>{content.simulator.controls.price}</label>
                <div className="sim-slider-wrap">
                  <input type="range" className="sim-slider" min="50" max="2000" step="50" value={price} onChange={e => setPrice(+e.target.value)} />
                  <div className="sim-value">₹{price}</div>
                </div>
              </div>
            </div>

            {/* Additional Controls */}
            <div className="sim-extra-controls">
              <div className="sim-select-group">
                <label>{content.simulator.controls.aisle}</label>
                <select value={aisle} onChange={e => setAisle(e.target.value)} className="sim-select">
                  {AISLE_OPTIONS.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div className="sim-select-group">
                <label>{content.simulator.controls.day}</label>
                <select value={day} onChange={e => setDay(e.target.value)} className="sim-select">
                  {DAY_OPTIONS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="sim-toggle-group">
                <label>{content.simulator.controls.peak}</label>
                <button
                  className={`sim-peak-toggle ${isPeak ? 'active' : ''}`}
                  onClick={() => setIsPeak(!isPeak)}
                >
                  <div className="sim-peak-thumb" />
                    <span>{isPeak ? content.simulator.controls.peakOn : content.simulator.controls.peakOff}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="sim-results-enhanced">
            <div className="sim-result-card-enhanced loss">
              <div className="sim-result-glow" />
              <div className="sim-result-value-enhanced" style={{ color: 'var(--red)' }}>{fmt(animatedLoss)}</div>
              <div className="sim-result-label-enhanced">🔴 {labels.loss}</div>
              <div className="sim-result-subtext">
                {activeScenario === 'planogram' && results.conversionDrop && `${results.conversionDrop}% conversion drop`}
                {activeScenario === 'staffing' && results.responseDelay && `${results.responseDelay} min avg response delay`}
              </div>
            </div>
            <div className="sim-result-card-enhanced units">
              <div className="sim-result-glow" />
              <div className="sim-result-value-enhanced" style={{ color: 'var(--yellow)' }}>{animatedUnits.toLocaleString()}</div>
              <div className="sim-result-label-enhanced">📦 {labels.units}</div>
            </div>
            <div className="sim-result-card-enhanced recovery">
              <div className="sim-result-glow" />
              <div className="sim-result-value-enhanced" style={{ color: 'var(--green)' }}>{fmt(animatedRecovery)}</div>
              <div className="sim-result-label-enhanced">✅ {labels.recovery}</div>
            </div>
          </div>

          {/* Competitive Benchmark */}
          <div className="sim-benchmark">
            <div className="sim-benchmark-item">
              <div className="sim-benchmark-label">{content.simulator.benchmark.industry}</div>
              <div className="sim-benchmark-value slow">45 min</div>
            </div>
            <div className="sim-benchmark-vs">vs</div>
            <div className="sim-benchmark-item">
              <div className="sim-benchmark-label">{content.simulator.benchmark.smartshelf}</div>
              <div className="sim-benchmark-value fast">2.3 min</div>
            </div>
            <div className="sim-benchmark-savings">
              <span style={{ color: 'var(--green)', fontWeight: 700 }}>19.6×</span> faster response = <span style={{ color: 'var(--green)', fontWeight: 700 }}>{fmt(Math.round(results.loss * 0.82))}</span> saved
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

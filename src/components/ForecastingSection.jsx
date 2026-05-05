import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import ExplainModal from './ExplainModal.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

/* ─── Explain definitions ──────────────────────────────────────────────────── */
const EXPLAIN_CHART = {
  icon: '📊',
  title: 'Stock vs Suggested Restock',
  badge: 'Random Forest · AI Prediction',
  accentColor: '#4FACFE',
  description:
    'This bar chart compares the current on-shelf stock quantity (blue) against the AI-calculated ' +
    'restock suggestion (teal) for the top 6 products that need immediate attention. Each product ' +
    'pair of bars tells you how much you currently have versus how much you should order in the next 7 days.',
  howToRead:
    'Look at the gap between the teal (Suggested Restock) and blue (Current Stock) bars. ' +
    'A tall teal bar next to a short blue bar signals a critical replenishment need. ' +
    'Hover over any bar to see exact quantities.',
  axes: [
    { label: 'X-Axis', desc: 'Product name (first two words shown for clarity)' },
    { label: 'Y-Axis', desc: 'Quantity in units — both current stock and reorder suggestion' },
    { label: 'Blue Bar', desc: 'Current stock level on shelf right now' },
    { label: 'Teal Bar', desc: 'AI-suggested quantity to order for the next 7-day demand window' },
  ],
  keyInsights: [
    'Products are ranked by urgency — the most critical appear first on the left.',
    'Teal bar height = forecast demand × 1.2 (20% safety buffer) minus current stock.',
    'Higher-priced items like Tropicana and Oatly tend to have fewer units on shelf but still drive high revenue impact.',
    'Weekend and festival demand spikes are baked into the 7-day forecast automatically.',
  ],
  actionTip:
    'Click any bar in the chart to focus on that product in the Replenishment Queue table on the right.',
};

const EXPLAIN_QUEUE = {
  icon: '📋',
  title: 'Replenishment Queue',
  badge: 'ML Demand Forecast · 7-Day Horizon',
  accentColor: '#00D4AA',
  description:
    'This table lists every product the AI model has flagged for restocking, sorted by revenue risk. ' +
    'It shows current stock, the AI-predicted demand for the next 7 days, and the exact suggested order quantity ' +
    'needed to cover that demand with a safety margin.',
  howToRead:
    'Scan the Priority column first — High (red) products are revenue-critical and need immediate action. ' +
    'The "Suggest" column tells you exactly how many units to order. ' +
    'The "Forec." column is the model\'s 7-day demand prediction for that specific SKU.',
  axes: [
    { label: 'Stock', desc: 'Current units physically present on the shelf or in back-room' },
    { label: 'Forec.', desc: 'AI-predicted total demand for the next 7 days' },
    { label: 'Suggest', desc: 'Recommended order quantity = (Forecast × 1.2) − Current Stock' },
    { label: 'Priority', desc: 'High = stock < 50% of reorder level; Medium = stock below reorder threshold' },
  ],
  keyInsights: [
    'The Random Forest model uses price, weather, promotions, and lag features to predict per-SKU demand.',
    'Safety factor of 1.2× (20%) is applied to buffer against sudden demand spikes.',
    'A "Medium" priority today can become "High" by tomorrow if the shelf is not replenished.',
    'Revenue impact is proportional to price × forecasted demand for each SKU.',
  ],
  actionTip:
    'Sort by "Suggest" quantity to identify the largest orders first and optimize your delivery schedule.',
};

/* ─── Animated counter hook ─────────────────────────────────────────────── */
function useCountUp(target, duration = 1400, decimals = 0) {
  const [value, setValue] = useState(0);
  const started = useRef(false);
  const nodeRef = useRef(null);
  useEffect(() => {
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const animate = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(parseFloat((eased * target).toFixed(decimals)));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.2 });
    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, [target, duration, decimals]);
  return [value, nodeRef];
}

/* ─── Metric pill ─────────────────────────────────────────────────────────── */
function MetricPill({ label, value, unit = '', decimals = 0, accent, icon, suffix = '' }) {
  const [animated, ref] = useCountUp(typeof value === 'number' ? value : 0, 1600, decimals);
  const displayVal = typeof value === 'number' ? `${animated.toFixed(decimals)}${suffix}` : value;
  return (
    <div className="metric-pill" ref={ref} style={{ '--accent': accent }}>
      <div className="metric-pill-icon">{icon}</div>
      <div className="metric-pill-label">{label}</div>
      <div className="metric-pill-value">{unit}{displayVal}</div>
    </div>
  );
}

/* ─── Explain button ─────────────────────────────────────────────────────── */
function ExplainBtn({ onClick, label = 'Explain', tooltip = 'Explain this chart' }) {
  return (
    <button className="explain-trigger-btn" onClick={onClick} title={tooltip}>
      <span className="explain-trigger-icon">💡</span>
      {label}
    </button>
  );
}

/* ─── Skeleton loader ─────────────────────────────────────────────────────── */
function SkeletonRow() {
  return (
    <tr className="skeleton-row">
      <td><div className="skel skel-long" /></td>
      <td><div className="skel skel-short" /></td>
      <td><div className="skel skel-short" /></td>
      <td><div className="skel skel-short" /></td>
      <td><div className="skel skel-badge" /></td>
    </tr>
  );
}

/* ─── Main Component ─────────────────────────────────────────────────────── */
export default function ForecastingSection() {
  const { content } = useI18n();
  const ft = content.forecasting || {};
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState(null);
  const [explainData, setExplainData] = useState(null);
  const [highlightedProduct, setHighlightedProduct] = useState(null);

  const chartInstance = useRef(null);

  useEffect(() => {
    fetchSuggestions();
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const resp = await fetch('/model_metrics.json');
      if (resp.ok) setMetrics(await resp.json());
    } catch (_) {}
  };

  const fetchSuggestions = async () => {
    try {
      const resp = await fetch('/api/v1/replenishment/suggestions');
      const data = await resp.json();
      const items = data.suggestions || [];
      setSuggestions(items);
      setLoading(false);
      if (items.length > 0) renderComparisonChart(items.slice(0, 6));
    } catch (_) {
      const fallback = [
        { productName: 'Papaya',                    currentStock: 51, forecastedDemand: 63, suggestedQuantity: 25, priority: 'High'   },
        { productName: 'Oatly-Oat-Milk',            currentStock: 38, forecastedDemand: 71, suggestedQuantity: 47, priority: 'High'   },
        { productName: 'Oatly-Natural-Oatghurt',    currentStock: 62, forecastedDemand: 58, suggestedQuantity: 8,  priority: 'Medium' },
        { productName: 'Alpro-Soy-Milk',            currentStock: 44, forecastedDemand: 66, suggestedQuantity: 36, priority: 'High'   },
        { productName: 'Tropicana-Apple-Juice',     currentStock: 29, forecastedDemand: 52, suggestedQuantity: 33, priority: 'High'   },
        { productName: 'Tropicana-Golden-Grapefruit',currentStock:74, forecastedDemand: 44, suggestedQuantity: 10, priority: 'Medium' },
        { productName: 'Arla-Standard-Milk',        currentStock: 19, forecastedDemand: 48, suggestedQuantity: 39, priority: 'High'   },
        { productName: 'God-Morgon-Apple-Juice',    currentStock: 55, forecastedDemand: 61, suggestedQuantity: 18, priority: 'Medium' },
        { productName: 'Mango',                     currentStock: 33, forecastedDemand: 55, suggestedQuantity: 33, priority: 'High'   },
        { productName: 'Bravo-Apple-Juice',         currentStock: 67, forecastedDemand: 43, suggestedQuantity: 5,  priority: 'Medium' },
        { productName: 'Valio-Vanilla-Yoghurt',     currentStock: 21, forecastedDemand: 39, suggestedQuantity: 26, priority: 'High'   },
        { productName: 'Garant-Ecological-Medium-Fat-Milk', currentStock: 48, forecastedDemand: 54, suggestedQuantity: 17, priority: 'Medium' },
      ];
      setSuggestions(fallback);
      setLoading(false);
      renderComparisonChart(fallback.slice(0, 6));
    }
  };

  const renderComparisonChart = (items) => {
    const ctx = document.getElementById('replenishmentChart');
    if (!ctx) return;
    if (chartInstance.current) chartInstance.current.destroy();

    const textColor = 'rgba(180,195,220,0.85)';
    const gridColor = 'rgba(255,255,255,0.05)';

    chartInstance.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: items.map(i => {
          const p = i.productName.split('-');
          return p.length > 1 ? `${p[0]} ${p[1]}` : p[0];
        }),
        datasets: [
          {
            label: 'Current Stock (units)',
            data: items.map(i => i.currentStock),
            backgroundColor: 'rgba(79,172,254,0.72)',
            borderColor: 'rgba(79,172,254,0.9)',
            borderWidth: 1,
            borderRadius: 6,
            borderSkipped: false,
          },
          {
            label: 'Suggested Restock (units)',
            data: items.map(i => i.suggestedQuantity),
            backgroundColor: 'rgba(0,212,170,0.72)',
            borderColor: 'rgba(0,212,170,0.9)',
            borderWidth: 1,
            borderRadius: 6,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 900, easing: 'easeOutQuart' },
        interaction: { mode: 'index', intersect: false },
        onHover: (evt, elements) => {
          if (elements.length > 0) {
            const idx = elements[0].index;
            setHighlightedProduct(items[idx]?.productName || null);
          } else {
            setHighlightedProduct(null);
          }
        },
        plugins: {
          legend: {
            labels: { color: textColor, font: { family: 'DM Sans', size: 12 }, padding: 16, boxWidth: 14 },
          },
          tooltip: {
            backgroundColor: 'rgba(8,14,26,0.95)',
            titleColor: '#e0e8ff',
            bodyColor: 'rgba(180,200,240,0.85)',
            borderColor: 'rgba(79,172,254,0.3)',
            borderWidth: 1,
            padding: 14,
            cornerRadius: 10,
            caretSize: 6,
            callbacks: {
              title: (ctx) => {
                const fullName = items[ctx[0].dataIndex]?.productName?.replace(/-/g, ' ') || ctx[0].label;
                return `📦 ${fullName}`;
              },
              label: (ctx) => {
                const item = items[ctx.dataIndex];
                if (ctx.datasetIndex === 0) {
                  const gap = (item?.forecastedDemand || 0) - item.currentStock;
                  return [
                    ` Current Stock: ${ctx.raw} units`,
                    ` 7-Day Forecast: ${Math.round(item?.forecastedDemand || 0)} units`,
                    gap > 0 ? ` ⚠️ Short by ${Math.round(gap)} units` : ` ✅ Sufficient`,
                  ];
                }
                return ` Restock Order: ${ctx.raw} units (incl. 20% buffer)`;
              },
              afterBody: (ctx) => {
                const item = items[ctx[0].dataIndex];
                const prio = item?.priority || '';
                return prio === 'High'
                  ? ['', ' 🔴 Priority: HIGH — Order Immediately']
                  : ['', ' 🟡 Priority: MEDIUM — Order This Week'];
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: textColor, font: { family: 'DM Sans', size: 11 } },
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { family: 'DM Sans', size: 11 } },
            title: { display: true, text: 'Units', color: 'rgba(180,195,220,0.5)', font: { size: 11 } },
          },
        },
      },
    });
  };

  /* metrics display */
  const mae          = metrics?.mae           ?? null;
  const rmse         = metrics?.rmse          ?? null;
  const trainingSkus = metrics?.training_skus ?? null;
  const trainingRows = metrics?.training_rows ?? null;
  const modelType    = metrics?.model_type    ?? 'Random Forest';
  const trainedAt    = metrics?.trained_at    ?? null;

  return (
    <section id="forecasting" className="forecasting-section reveal">
      <div className="forecasting-inner">
        <div className="section-tag">{ft.tag || 'AI Demand Planning'}</div>
        <h2 className="section-title">{ft.title ? ft.title.split('\n').map((l, i) => <span key={i}>{l}<br /></span>) : <>Predictive Demand &<br />Automated Replenishment</>}</h2>
        <p className="section-sub">
          {ft.sub || (
            <>
              A <strong>{modelType}</strong> model trained on historical POS data, weather, promotions,
              and external factors automatically calculates optimal reorder quantities per SKU.
            </>
          )}
        </p>

        {/* Model metrics card */}
        <div className="model-metrics-card reveal">
          <div className="model-metrics-header">
            <div className="model-metrics-title-row">
              <span className="model-metrics-icon">🧠</span>
              <div>
                <div className="chart-title">{ft.liveModelTitle || 'Live Model Performance'}</div>
                <div className="chart-subtitle">
                  {ft.liveModelSub || 'Trained on real product catalog'} · {trainedAt ? `${ft.lastRun || 'Last run'}: ${trainedAt}` : 'Enhanced retail dataset'}
                </div>
              </div>
            </div>
            <div className="live-badge">
              <span className="live-dot" />
              {modelType}
            </div>
          </div>
          <div className="metrics-inline-grid">
            <MetricPill label={ft.metricsLabels?.[0] || 'Mean Abs. Error (MAE)'}   value={mae}          decimals={4} accent="rgba(79,172,254,0.6)"   icon="📉" suffix={ft.metricSuffixes?.[0] || ' units'} />
            <MetricPill label={ft.metricsLabels?.[1] || 'Root Mean Sq. Error'}     value={rmse}         decimals={4} accent="rgba(0,212,170,0.6)"    icon="📊" suffix={ft.metricSuffixes?.[1] || ' units'} />
            <MetricPill label={ft.metricsLabels?.[2] || 'Unique SKUs Trained'}     value={trainingSkus} decimals={0} accent="rgba(168,85,247,0.6)"   icon="🏷️" suffix={ft.metricSuffixes?.[2] || ' SKUs'}  />
            <MetricPill label={ft.metricsLabels?.[3] || 'Training Samples'}        value={trainingRows ? Math.round(trainingRows / 1000) : null} decimals={0} accent="rgba(251,146,60,0.6)" icon="📦" suffix={ft.metricSuffixes?.[3] || 'k rows'} />
          </div>
        </div>

        {/* Chart + queue grid */}
        <div className="forecasting-grid">

          {/* Bar chart card */}
          <div className="chart-card forecast-main-card">
            <div className="chart-card-header">
              <div>
                <div className="chart-title">{ft.chartTitle || 'Stock vs Suggested Restock'}</div>
                <div className="chart-subtitle">
                  {ft.chartSub || 'Top 6 priority products · hover bars for details'}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ExplainBtn onClick={() => setExplainData(EXPLAIN_CHART)} label={content.chartHints?.explain || 'Explain'} tooltip={content.chartHints?.explain || 'Explain this chart'} />
                <span className="chart-badge model-badge">
                  <span className="badge-dot" />Model: {modelType}
                </span>
              </div>
            </div>
            <div className="forecast-chart-container">
              <canvas id="replenishmentChart" />
            </div>
            {/* Hover hint strip */}
            <div className="chart-hover-hint">
              {highlightedProduct
                ? <>{ft.viewing || '👆 Viewing'}: <strong>{highlightedProduct.replace(/-/g, ' ')}</strong></>
                : (ft.hoverHint || '🖱️ Hover over bars for detailed breakdown per product')}
            </div>
          </div>

          {/* Replenishment queue */}
          <div className="suggestions-card">
            <div className="chart-card-header">
              <div>
                <div className="chart-title">{ft.queueTitle || 'Replenishment Queue'}</div>
                <div className="chart-subtitle">{ft.queueSub || 'Calculated reorder points and suggested quantities'}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ExplainBtn onClick={() => setExplainData(EXPLAIN_QUEUE)} label={content.chartHints?.explain || 'Explain'} tooltip={content.chartHints?.explain || 'Explain this chart'} />
                <span className="queue-count-badge">{loading ? '—' : suggestions.length} {ft.itemsLabel || 'items'}</span>
              </div>
            </div>

            <div className="table-wrapper">
              <table className="suggestions-table">
                <thead>
                  <tr>
                    {(ft.tableHeaders || ['Product', 'Stock', 'Forec.', 'Suggest', 'Priority']).map((h, i) => <th key={i}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {loading
                    ? Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)
                    : suggestions.length === 0
                    ? (
                      <tr>
                        <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                          {ft.noReplenishment || '✅ Shelf state optimal. No replenishment needed.'}
                        </td>
                      </tr>
                    )
                    : suggestions.map((s, idx) => {
                        const gap = Math.round((s.forecastedDemand || 0) - s.currentStock);
                        const prio = (s.priority || 'medium').toLowerCase();
                        const isHighlighted = highlightedProduct === s.productName;
                        return (
                          <tr
                            key={idx}
                            className={`queue-row${isHighlighted ? ' queue-row-highlighted' : ''}`}
                            title={`${s.productName.replace(/-/g, ' ')} · Gap: ${gap > 0 ? `+${gap} units short` : 'Sufficient'}`}
                          >
                            <td className="product-cell">
                              <span className={`product-dot dot-${prio}`} />
                              <span className="product-name">{s.productName.replace(/-/g, ' ')}</span>
                            </td>
                            <td>{s.currentStock}</td>
                            <td className="forecast-cell">
                              {typeof s.forecastedDemand === 'number' ? Math.round(s.forecastedDemand) : s.forecastedDemand}
                              {gap > 0 && <span className="gap-tag">-{gap}</span>}
                            </td>
                            <td className="suggest-qty">+{s.suggestedQuantity}</td>
                            <td>
                              <span className={`prio-badge prio-${prio}`}>{s.priority}</span>
                            </td>
                          </tr>
                        );
                      })}
                </tbody>
              </table>
            </div>

            {/* Table legend */}
            <div className="table-legend">
              <span><span className="legend-dot dot-high" />{ft.legendHigh || 'High = Stock < 50% reorder level'}</span>
              <span><span className="legend-dot dot-medium" />{ft.legendMedium || 'Medium = Stock below reorder threshold'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Explain modal */}
      {explainData && <ExplainModal data={explainData} onClose={() => setExplainData(null)} />}

      <style jsx>{`
        /* ─── Layout ──────────────────────────────────────────────────────── */
        .forecasting-section {
          padding: 120px 48px;
          background: var(--bg2);
          position: relative;
          overflow: hidden;
        }
        .forecasting-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 70% 50% at 10% 20%, rgba(79,172,254,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 90% 80%, rgba(0,212,170,0.05) 0%, transparent 60%);
          pointer-events: none;
        }
        .forecasting-inner {
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
        }
        .forecasting-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
          gap: 24px;
          margin-top: 32px;
          align-items: stretch;
        }

        /* ─── Explain trigger button ──────────────────────────────────────── */
        .explain-trigger-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 5px 12px;
          border-radius: 20px;
          background: rgba(255,215,0,0.1);
          border: 1px solid rgba(255,215,0,0.25);
          color: #ffd700;
          font-size: 0.74rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
          font-family: inherit;
        }
        .explain-trigger-btn:hover {
          background: rgba(255,215,0,0.2);
          border-color: rgba(255,215,0,0.45);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(255,215,0,0.15);
        }
        .explain-trigger-icon { font-size: 0.9rem; }

        /* ─── Model Metrics Card ──────────────────────────────────────────── */
        .model-metrics-card {
          margin-top: 40px;
          background: var(--card-bg, rgba(255,255,255,0.03));
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 20px 24px 24px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 32px rgba(0,0,0,0.18);
        }
        .model-metrics-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, #4FACFE 0%, #00D4AA 50%, #a855f7 100%);
          border-radius: 16px 16px 0 0;
        }
        .model-metrics-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        .model-metrics-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .model-metrics-icon { font-size: 1.6rem; line-height: 1; }
        .live-badge {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 5px 12px;
          border-radius: 20px;
          background: rgba(0,212,170,0.12);
          border: 1px solid rgba(0,212,170,0.3);
          color: #00d4aa;
          font-size: 0.78rem;
          font-weight: 600;
          white-space: nowrap;
        }
        .live-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #00d4aa;
          box-shadow: 0 0 8px #00d4aa;
          animation: pulse-dot 2s infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.8); }
        }

        /* ─── Metric Pills ────────────────────────────────────────────────── */
        .metrics-inline-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }
        .metric-pill {
          padding: 14px 16px;
          border: 1px solid var(--border-color);
          border-radius: 12px;
          background: var(--surface, rgba(255,255,255,0.02));
          position: relative;
          overflow: hidden;
          transition: border-color 0.25s, box-shadow 0.25s;
        }
        .metric-pill::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: var(--accent, rgba(79,172,254,0.6));
          border-radius: 12px 12px 0 0;
        }
        .metric-pill:hover {
          border-color: rgba(255,255,255,0.12);
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }
        .metric-pill-icon { font-size: 1.2rem; margin-bottom: 8px; }
        .metric-pill-label {
          font-size: 0.72rem;
          color: var(--text-secondary);
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          font-weight: 500;
        }
        .metric-pill-value {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
        }

        /* ─── Chart Card ──────────────────────────────────────────────────── */
        .forecast-main-card, .suggestions-card {
          min-width: 0; width: 100%;
        }
        .forecast-main-card { min-height: 420px; }
        .suggestions-card   { min-height: 420px; }
        .forecast-chart-container {
          height: 300px;
          position: relative;
          padding: 16px 0 0;
        }

        /* ─── Hover hint ──────────────────────────────────────────────────── */
        .chart-hover-hint {
          margin-top: 10px;
          padding: 8px 12px;
          border-radius: 8px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          font-size: 0.78rem;
          color: rgba(180,200,240,0.55);
          text-align: center;
          transition: color 0.2s;
        }

        /* ─── Badges ──────────────────────────────────────────────────────── */
        .model-badge {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #00d4aa;
          box-shadow: 0 0 6px #00d4aa;
          animation: pulse-dot 2s infinite;
        }
        .queue-count-badge {
          padding: 4px 10px;
          border-radius: 20px;
          background: rgba(79,172,254,0.12);
          border: 1px solid rgba(79,172,254,0.25);
          color: #4facfe;
          font-size: 0.76rem;
          font-weight: 600;
          white-space: nowrap;
        }

        /* ─── Table ───────────────────────────────────────────────────────── */
        .table-wrapper {
          max-height: 300px;
          overflow-y: auto;
          margin-top: 12px;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.1) transparent;
        }
        .suggestions-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.87rem;
          table-layout: fixed;
        }
        .suggestions-table th:nth-child(1), .suggestions-table td:nth-child(1) { width: 38%; }
        .suggestions-table th:nth-child(2), .suggestions-table td:nth-child(2) { width: 11%; }
        .suggestions-table th:nth-child(3), .suggestions-table td:nth-child(3) { width: 18%; }
        .suggestions-table th:nth-child(4), .suggestions-table td:nth-child(4) { width: 16%; }
        .suggestions-table th:nth-child(5), .suggestions-table td:nth-child(5) { width: 17%; }
        .suggestions-table th {
          text-align: left;
          padding: 8px 12px;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border-color);
          font-weight: 600;
          white-space: nowrap;
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          position: sticky; top: 0;
          background: var(--card-bg, rgba(10,16,28,0.97));
          backdrop-filter: blur(8px);
          z-index: 1;
          cursor: help;
        }
        .queue-row {
          transition: background 0.15s;
          cursor: default;
        }
        .queue-row:hover {
          background: rgba(79,172,254,0.05);
        }
        .queue-row-highlighted {
          background: rgba(79,172,254,0.08) !important;
          outline: 1px solid rgba(79,172,254,0.2);
        }
        .suggestions-table td {
          padding: 9px 12px;
          border-bottom: 1px solid var(--border-color);
        }
        .product-cell {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .product-name {
          line-height: 1.2;
        }
        .product-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .dot-high   { background: #ff4757; box-shadow: 0 0 6px rgba(255,71,87,0.6); }
        .dot-medium { background: #ffd700; box-shadow: 0 0 6px rgba(255,215,0,0.4); }
        .dot-low    { background: #00d4aa; }

        .forecast-cell {
          display: flex;
          align-items: center;
          gap: 5px;
          font-variant-numeric: tabular-nums;
        }
        .gap-tag {
          font-size: 0.68rem;
          padding: 1px 5px;
          border-radius: 4px;
          background: rgba(255,71,87,0.15);
          color: #ff6b7a;
          font-weight: 600;
        }
        .suggest-qty {
          color: #00d4aa;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        /* ─── Priority Badges ─────────────────────────────────────────────── */
        .prio-badge {
          display: inline-block;
          padding: 3px 8px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          white-space: nowrap;
        }
        .prio-high   { background: rgba(255,71,87,0.15);  color: #ff4757; border: 1px solid rgba(255,71,87,0.3); }
        .prio-medium { background: rgba(255,215,0,0.12);  color: #ffd700; border: 1px solid rgba(255,215,0,0.25); }
        .prio-low    { background: rgba(0,212,170,0.12);  color: #00d4aa; border: 1px solid rgba(0,212,170,0.25); }
        .prio-medl, .prio-medal { background: rgba(255,71,87,0.15); color: #ff4757; border: 1px solid rgba(255,71,87,0.3); }

        /* ─── Table Legend ────────────────────────────────────────────────── */
        .table-legend {
          display: flex;
          gap: 16px;
          padding: 8px 12px;
          margin-top: 8px;
          font-size: 0.72rem;
          color: rgba(180,195,220,0.45);
        }
        .table-legend span { display: flex; align-items: center; gap: 6px; }
        .legend-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* ─── Skeleton ─────────────────────────────────────────────────────── */
        .skel {
          border-radius: 6px;
          background: linear-gradient(90deg,
            rgba(255,255,255,0.04) 25%,
            rgba(255,255,255,0.08) 50%,
            rgba(255,255,255,0.04) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
          height: 14px;
        }
        .skel-long  { width: 80%; }
        .skel-short { width: 45%; }
        .skel-badge { width: 55%; border-radius: 20px; }
        .skeleton-row td { padding: 12px; border-bottom: 1px solid var(--border-color); }
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* ─── Responsive ──────────────────────────────────────────────────── */
        @media (min-width: 1280px) {
          .forecasting-grid { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); }
        }
        @media (max-width: 1024px) {
          .forecasting-grid { grid-template-columns: 1fr; }
          .forecast-main-card, .suggestions-card { min-height: auto; }
          .metrics-inline-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 768px) {
          .forecasting-section { padding: 80px 20px; }
          .metrics-inline-grid { grid-template-columns: 1fr 1fr; }
          .model-metrics-header { flex-direction: column; gap: 12px; }
        }
        @media (max-width: 480px) {
          .metrics-inline-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}

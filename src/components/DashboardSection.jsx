import React, { useEffect, useRef, useCallback, memo } from 'react';
import Chart from 'chart.js/auto';
import { useI18n } from '../i18n/I18nProvider.jsx';

// ——— Chart building helpers ———

function getColors() {
  const isDark = document.documentElement.dataset.theme !== 'light';
  return {
    text: isDark ? 'rgba(240,244,255,0.5)' : 'rgba(13,21,32,0.5)',
    grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
    accent: '#FF6B35', green: '#00D4AA', blue: '#4FACFE',
    yellow: '#FFD700', red: '#FF4757',
  };
}

function makeChart(id, config, instances) {
  const ctx = document.getElementById(id);
  if (!ctx) return;
  if (instances[id]) {
    try { instances[id].destroy(); } catch (_) {}
    delete instances[id];
  }
  if (!config.options) config.options = {};
  config.options.responsive = false;
  config.options.maintainAspectRatio = false;
  const parent = ctx.parentElement;
  if (parent) {
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio, 2);
    ctx.width = rect.width * dpr;
    ctx.height = rect.height * dpr;
    ctx.style.width = rect.width + 'px';
    ctx.style.height = rect.height + 'px';
  }
  if (!config.options.animation) config.options.animation = { duration: 0 };
  instances[id] = new Chart(ctx, config);
}

function buildAllCharts(instances, dc) {
  const c = getColors();
  Chart.defaults.font.family = "'DM Sans', sans-serif";
  Chart.defaults.color = c.text;

  // Sparklines
  const sparkDefs = [
    { id: 'spark1', data: [78, 80, 82, 79, 83, 85, 84, 87, 86, 88, 87], color: c.accent },
    { id: 'spark2', data: [22, 18, 20, 17, 15, 16, 14, 13, 15, 13, 12], color: c.red },
    { id: 'spark3', data: [87, 88, 89, 88, 90, 91, 90, 92, 91, 93, 92], color: c.green },
    { id: 'spark4', data: [1.8, 1.9, 2.0, 2.1, 2.1, 2.2, 2.2, 2.3, 2.35, 2.4, 2.4], color: c.yellow },
  ];
  sparkDefs.forEach(({ id, data, color }) => {
    makeChart(id, {
      type: 'line',
      data: { labels: data.map((_, i) => i), datasets: [{ data, borderColor: color, borderWidth: 2, fill: true, backgroundColor: color + '22', tension: 0.4, pointRadius: 0 }] },
      options: { animation: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } } },
    }, instances);
  });

  // Demand chart
  makeChart('demandChart', {
    type: 'line',
    data: {
      labels: [...dc.daysShort, ...dc.daysShortAlt],
      datasets: [
        { label: dc.demandLabel, data: [420, 390, 450, 480, 520, 680, 610, null, null, null, null, null, null], borderColor: c.accent, borderWidth: 2.5, fill: false, tension: 0.4, pointRadius: 4, pointBackgroundColor: c.accent },
        { label: dc.forecastLabel, data: [null, null, null, null, null, null, 610, 650, 620, 680, 700, 760, 820], borderColor: c.green, borderWidth: 2.5, borderDash: [6, 3], fill: false, tension: 0.4, pointRadius: 4, pointBackgroundColor: c.green },
      ],
    },
    options: {
      plugins: { legend: { labels: { color: c.text, font: { size: 11 }, boxWidth: 16 } }, tooltip: { mode: 'index', intersect: false } },
      scales: {
        x: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 11 } } },
        y: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 11 } }, title: { display: true, text: dc.unitsSold, color: c.text } },
      },
    },
  }, instances);

  // Compliance chart
  makeChart('complianceChart', {
    type: 'bar',
    data: {
      labels: dc.aisles,
      datasets: [{
        label: dc.complianceLabel,
        data: [95, 88, 92, 78, 96, 82, 91, 97],
        backgroundColor: [c.green, c.yellow, c.green, c.red, c.green, c.yellow, c.green, c.green].map(x => x + '88'),
        borderColor: [c.green, c.yellow, c.green, c.red, c.green, c.yellow, c.green, c.green],
        borderWidth: 1.5, borderRadius: 6, borderSkipped: false,
      }],
    },
    options: {
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `${dc.complianceTooltip}${ctx.raw}%` } } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.text, font: { size: 11 } } },
        y: { grid: { color: c.grid }, min: 60, max: 100, ticks: { color: c.text, font: { size: 11 }, callback: (v) => v + '%' } },
      },
    },
  }, instances);

  // Stockout frequency
  makeChart('stockoutChart', {
    type: 'bar',
    data: { labels: dc.daysShort, datasets: [{ label: dc.stockoutLabel, data: [8, 12, 6, 15, 22, 31, 18], backgroundColor: c.accent + '99', borderColor: c.accent, borderWidth: 1.5, borderRadius: 6, borderSkipped: false }] },
    options: { plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: c.text, font: { size: 11 } } }, y: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 11 } } } } },
  }, instances);

  // SKU chart
  makeChart('skuChart', {
    type: 'bar',
    data: { labels: ['SKU2047', 'SKU1093', 'SKU3012', 'SKU0881', 'SKU4421'], datasets: [{ label: dc.stockoutLabel, data: [14, 11, 9, 7, 5], backgroundColor: [c.red, c.accent, c.yellow, c.blue, c.green].map(x => x + '99'), borderRadius: 6, borderSkipped: false }] },
    options: { indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } } }, y: { grid: { display: false }, ticks: { color: c.text, font: { size: 10 } } } } },
  }, instances);

  // Revenue donut
  makeChart('revenueChart', {
    type: 'doughnut',
    data: { labels: dc.revenueLabels, datasets: [{ data: [240000, 82000, 178000], backgroundColor: [c.green + 'cc', c.red + 'cc', c.blue + 'cc'], borderColor: 'transparent', hoverOffset: 8 }] },
    options: { plugins: { legend: { position: 'bottom', labels: { color: c.text, font: { size: 10 }, boxWidth: 12 } } }, cutout: '65%' },
  }, instances);

  // Latency
  makeChart('latencyChart', {
    type: 'bar',
    data: { labels: ['<1m', '1-2m', '2-3m', '3-4m', '4-5m', '>5m'], datasets: [{ label: dc.latencyLabel, data: [45, 120, 88, 52, 28, 12], backgroundColor: [c.green + 'cc', c.green + '99', c.yellow + '99', c.yellow + '88', c.accent + '88', c.red + '88'], borderRadius: 6, borderSkipped: false }] },
    options: { plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: c.text, font: { size: 10 } } }, y: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } } } } },
  }, instances);

  // Confidence 30d
  makeChart('confidenceChart', {
    type: 'line',
    data: { labels: CONFIDENCE_LABELS, datasets: [{ label: dc.confidenceLabel, data: CONFIDENCE_DATA, borderColor: c.blue, borderWidth: 2, fill: true, backgroundColor: c.blue + '18', tension: 0.4, pointRadius: 0 }] },
    options: { plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: c.text, font: { size: 10 }, maxTicksLimit: 8 } }, y: { grid: { color: c.grid }, min: 86, ticks: { color: c.text, font: { size: 10 }, callback: (v) => v + '%' } } } },
  }, instances);
}

// ——— Pre-computed stable data ———
const HEATMAP_DATA = [
  [0.12, 0.18, 0.35, 0.42, 0.55, 0.72, 0.85, 0.78, 0.62, 0.48, 0.75, 0.82],
  [0.25, 0.45, 0.52, 0.38, 0.65, 0.78, 0.92, 0.88, 0.72, 0.55, 0.80, 0.70],
  [0.08, 0.15, 0.28, 0.35, 0.48, 0.62, 0.75, 0.68, 0.55, 0.42, 0.60, 0.65],
  [0.18, 0.32, 0.45, 0.58, 0.72, 0.65, 0.80, 0.72, 0.58, 0.45, 0.55, 0.48],
  [0.22, 0.48, 0.55, 0.68, 0.78, 0.85, 0.90, 0.82, 0.68, 0.55, 0.72, 0.78],
  [0.10, 0.22, 0.38, 0.45, 0.55, 0.68, 0.72, 0.65, 0.52, 0.40, 0.58, 0.62],
  [0.15, 0.28, 0.42, 0.52, 0.62, 0.72, 0.78, 0.70, 0.58, 0.45, 0.65, 0.68],
];
const CONFIDENCE_LABELS = Array.from({ length: 30 }, (_, i) => `D${i + 1}`);
const CONFIDENCE_DATA = [89.5, 90.2, 89.8, 90.5, 91.0, 90.8, 91.2, 91.8, 91.5, 92.0, 91.8, 92.2, 92.5, 92.2, 92.8, 93.0, 92.8, 93.2, 93.5, 93.2, 93.8, 93.5, 94.0, 93.8, 94.2, 94.0, 94.5, 94.2, 94.8, 94.2];

// ——— Heatmap sub-component (memoized) ———
const Heatmap = memo(function Heatmap({ onTooltip, dc }) {
  const HEATMAP_AISLES = dc.aisles.slice(0, 7);
  const HEATMAP_HOURS = dc.hours;
  return (
    <div className="heatmap-container reveal" onClick={() => onTooltip('chart_heatmap')}>
      <div className="chart-card-header">
        <div>
          <div className="chart-title">{dc.heatmapTitle}</div>
          <div className="chart-subtitle">{dc.heatmapSubtitle}</div>
        </div>
        <span className="chart-badge">Heatmap</span>
      </div>
      <div className="heatmap-grid">
        <div className="hm-label hm-axis" />
        {HEATMAP_HOURS.map(h => <div key={h} className="hm-header">{h}</div>)}
        {HEATMAP_AISLES.map((aisle, ai) => (
          <React.Fragment key={aisle}>
            <div className="hm-label">{aisle}</div>
            {HEATMAP_HOURS.map((h, hi) => {
              const v = HEATMAP_DATA[ai]?.[hi] ?? 0;
              const alpha = 0.06 + v * 0.75;
              const bg = v > 0.7 ? `rgba(255,71,87,${alpha})` : v > 0.4 ? `rgba(255,215,0,${alpha})` : `rgba(0,212,170,${alpha})`;
              return <div key={`${aisle}-${hi}`} className="heatmap-cell" style={{ background: bg }} title={`${aisle} · ${Math.round(v * 15)} events`} />;
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
});

// ——— Main Dashboard Section ———
export default function DashboardSection({ onTooltip }) {
  const { content } = useI18n();
  const dc = content.dashboardCharts;
  const dash = content.dashboard;

  const chartInstances = useRef({});
  const initialized = useRef(false);
  const sectionRef = useRef(null);
  const dcRef = useRef(dc);
  dcRef.current = dc;

  const KPI_CARDS = dash.kpis.map((kpi, i) => {
    const ids = ['kpi1', 'kpi2', 'kpi3', 'kpi4'];
    const glows = ['kp-orange', 'kp-green', 'kp-blue', 'kp-yellow'];
    const dirs = ['up', 'down', 'up', 'up'];
    const sparks = ['spark1', 'spark2', 'spark3', 'spark4'];
    const extras = [undefined, undefined, undefined, undefined];
    const valueStyles = [undefined, { color: 'var(--red)' }, undefined, undefined];
    return { ...kpi, id: ids[i], glow: glows[i], dir: dirs[i], spark: sparks[i], valueStyle: valueStyles[i] };
  });

  const SECOND_ROW_CHARTS = [
    { id: 'stockoutChart', canvasId: 'stockoutChart', ttKey: 'chart_stockout', title: dash.charts.stockout.title, sub: dash.charts.stockout.sub, badge: `📅 ${dash.charts.stockout.badge}` },
    { id: 'skuChart', canvasId: 'skuChart', ttKey: 'chart_sku', title: dash.charts.sku.title, sub: dash.charts.sku.sub, badge: `🏷️ ${dash.charts.sku.badge}` },
    { id: 'revenueChart', canvasId: 'revenueChart', ttKey: 'chart_revenue', title: dash.charts.revenue.title, sub: dash.charts.revenue.sub, badge: `💰 ${dash.charts.revenue.badge}` },
  ];

  // Build charts once when section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !initialized.current) {
          initialized.current = true;
          requestAnimationFrame(() => {
            setTimeout(() => { buildAllCharts(chartInstances.current, dcRef.current); }, 50);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      Object.values(chartInstances.current).forEach(ch => { try { ch.destroy(); } catch (_) {} });
      chartInstances.current = {};
    };
  }, []);

  // Re-init charts on theme change
  useEffect(() => {
    const obs = new MutationObserver(() => {
      if (initialized.current) buildAllCharts(chartInstances.current, dcRef.current);
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  // Re-build charts when language changes (labels update)
  useEffect(() => {
    if (initialized.current) {
      buildAllCharts(chartInstances.current, dc);
    }
  }, [dc]);

  // Debounced resize handler
  useEffect(() => {
    let resizeTimer = null;
    const onResize = () => {
      if (!initialized.current) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { buildAllCharts(chartInstances.current, dcRef.current); }, 300);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => { window.removeEventListener('resize', onResize); clearTimeout(resizeTimer); };
  }, []);

  const explainLabel = dash.chartHints?.explain || 'Explain';

  return (
    <section id="dashboard" ref={sectionRef}>
      <div className="dashboard-section">
        <div className="reveal">
          <div className="section-tag">{dash.tag}</div>
          <h2 className="section-title">{dash.title.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}</h2>
          <p className="section-sub">{dash.sub}</p>
        </div>

        {/* KPI Cards */}
        <div className="dashboard-grid" style={{ marginTop: 64 }}>
          {KPI_CARDS.map(({ id, glow, label, value, unit, change, dir, spark, valueStyle }, i) => (
            <div key={id} className="kpi-card reveal" style={{ transitionDelay: `${(i + 1) * 0.1}s` }} onClick={() => onTooltip(id)}>
              <div className={`kpi-card-glow ${glow}`} />
              <div className="kpi-label">{label}</div>
              <div className="kpi-value" style={valueStyle}>{value}<span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>{unit}</span></div>
              <div className={`kpi-change ${dir}`}>{change}</div>
              <canvas className="kpi-sparkline" id={spark} height="40" />
            </div>
          ))}
        </div>

        {/* Main Charts Row */}
        <div className="charts-grid" style={{ marginTop: 24 }}>
          <div className="chart-card reveal" style={{ transitionDelay: '0.1s' }} onClick={() => onTooltip('chart_demand')}>
            <div className="chart-card-header">
              <div>
                <div className="chart-title">{dash.charts.demand.title}</div>
                <div className="chart-subtitle">{dash.charts.demand.sub}</div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button className="dash-explain-btn" onClick={(e) => { e.stopPropagation(); onTooltip('chart_demand'); }} title={explainLabel}>💡 {explainLabel}</button>
                <span className="chart-badge">{dash.charts.demand.badge}</span>
              </div>
            </div>
            <div className="chart-container"><canvas id="demandChart" /></div>
          </div>
          <div className="chart-card reveal" style={{ transitionDelay: '0.2s' }} onClick={() => onTooltip('chart_compliance')}>
            <div className="chart-card-header">
              <div>
                <div className="chart-title">{dash.charts.compliance.title}</div>
                <div className="chart-subtitle">{dash.charts.compliance.sub}</div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button className="dash-explain-btn" onClick={(e) => { e.stopPropagation(); onTooltip('chart_compliance'); }} title={explainLabel}>💡 {explainLabel}</button>
                <span className="chart-badge">{dash.charts.compliance.badge}</span>
              </div>
            </div>
            <div className="chart-container"><canvas id="complianceChart" /></div>
          </div>
        </div>

        {/* Second Row */}
        <div className="charts-row" style={{ marginTop: 24 }}>
          {SECOND_ROW_CHARTS.map(({ id, canvasId, ttKey, title, sub, badge }, i) => (
            <div key={id} className="chart-card reveal" style={{ transitionDelay: `${(i + 1) * 0.1}s` }} onClick={() => onTooltip(ttKey)}>
              <div className="chart-card-header">
                <div>
                  <div className="chart-title">{title}</div>
                  <div className="chart-subtitle">{sub}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <button className="dash-explain-btn" onClick={(e) => { e.stopPropagation(); onTooltip(ttKey); }} title={explainLabel}>💡 {explainLabel}</button>
                  {badge && <span className="chart-badge">{badge}</span>}
                </div>
              </div>
              <div className="chart-container"><canvas id={canvasId} /></div>
            </div>
          ))}
        </div>

        {/* Heatmap */}
        <Heatmap onTooltip={onTooltip} dc={dc} />

        {/* Bottom Row */}
        <div className="charts-bottom-row" style={{ marginTop: 24 }}>
          <div className="chart-card reveal" onClick={() => onTooltip('chart_latency')}>
            <div className="chart-card-header">
              <div>
                <div className="chart-title">{dash.charts.latency.title}</div>
                <div className="chart-subtitle">{dash.charts.latency.sub}</div>
              </div>
              <button className="dash-explain-btn" onClick={(e) => { e.stopPropagation(); onTooltip('chart_latency'); }} title={explainLabel}>💡 {explainLabel}</button>
            </div>
            <div className="chart-container"><canvas id="latencyChart" /></div>
          </div>
          <div className="chart-card reveal" onClick={() => onTooltip('chart_confidence')}>
            <div className="chart-card-header">
              <div>
                <div className="chart-title">{dash.charts.confidence.title}</div>
                <div className="chart-subtitle">{dash.charts.confidence.sub}</div>
              </div>
              <button className="dash-explain-btn" onClick={(e) => { e.stopPropagation(); onTooltip('chart_confidence'); }} title={explainLabel}>💡 {explainLabel}</button>
            </div>
            <div className="chart-container"><canvas id="confidenceChart" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

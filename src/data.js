// Centralised data — no side-effects, just pure JS objects
export const FEATURE_DATA = [
  {
    icon: '👁️',
    cls: 'fi-orange',
    title: 'Computer Vision Detection',
    desc: 'YOLOv11-powered shelf analysis detects product presence, stock levels, and SKU identity across varying lighting, angles, and occlusions in real-time.',
    chips: ['YOLOv11', 'FAISS SKU', 'OpenCV'],
    chipClasses: ['chip', 'chip', 'chip'],
    delay: 0.1,
  },
  {
    icon: '📐',
    cls: 'fi-green',
    title: 'Planogram Compliance',
    desc: 'Slot-by-slot geometric matching against the intended shelf layout. Identifies misplacements, unauthorized products, and missing facings with explainability.',
    chips: ['JSON Layout', 'Row Alignment', '92% Precision'],
    chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'],
    delay: 0.2,
  },
  {
    icon: '📈',
    cls: 'fi-blue',
    title: 'Demand Forecasting',
    desc: 'Prophet + LightGBM multi-source time-series model trained on POS data, promotions, weather, and local events to predict SKU-level demand with WMAPE tracking.',
    chips: ['Prophet', 'LightGBM', 'WMAPE'],
    chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'],
    delay: 0.3,
  },
  {
    icon: '🚨',
    cls: 'fi-red',
    title: 'Real-Time Alert Engine',
    desc: 'Redis Streams-powered alerting pipeline with revenue-aware prioritization. Notifies staff within 5 minutes across dashboard, mobile, and email channels.',
    chips: ['Redis Streams', '<5 min SLA'],
    chipClasses: ['chip', 'chip'],
    delay: 0.4,
  },
  {
    icon: '⚡',
    cls: 'fi-yellow',
    title: 'Predictive Stockout Intel',
    desc: "The system doesn't just say \"stock is empty\" — it predicts \"stock will run out in 2 hours\" by combining current shelf state with demand forecasting curves.",
    chips: ['Proactive', 'Revenue-Aware'],
    chipClasses: ['chip chip-yellow', 'chip chip-yellow'],
    delay: 0.5,
  },
  {
    icon: '🔮',
    cls: 'fi-purple',
    title: 'Scenario Simulation',
    desc: "What-if engine lets managers simulate: \"If we don't restock this SKU, what's our projected loss?\" — a unique capability rarely seen in retail AI hackathons.",
    chips: ['What-If', 'Unique Feature'],
    chipClasses: ['chip chip-purple', 'chip chip-purple'],
    delay: 0.6,
  },
];

export const PIPELINE_STEPS = [
  { icon: '📷', num: '01', title: 'Camera / Video Feed', desc: 'Store CCTV frames extracted via OpenCV at configurable FPS' },
  { icon: '🔧', num: '02', title: 'Frame Preprocessing', desc: 'Normalization, lighting correction, perspective transform' },
  { icon: '🎯', num: '03', title: 'YOLOv11 Detection', desc: 'Product bounding boxes, empty shelf detection, confidence scores' },
  { icon: '🔍', num: '04', title: 'FAISS SKU Matching', desc: 'Metric-learning retrieval for fine-grained SKU identification' },
  { icon: '📐', num: '05', title: 'Planogram Engine', desc: 'Slot comparison, compliance scoring, violation explanation' },
  { icon: '📈', num: '06', title: 'Forecast + Alert', desc: 'Demand prediction + revenue-ranked alert generation' },
  { icon: '📊', num: '07', title: 'Dashboard + Notify', desc: 'Real-time dashboard, mobile alerts, email digests' },
];

export const TECH_STACK = [
  { icon: '🐍', name: 'Python', desc: 'FastAPI · PyTorch' },
  { icon: '⚡', name: 'Redis Streams', desc: 'Real-time alerting' },
  { icon: '🍃', name: 'MongoDB', desc: 'NoSQL · Detections' },
  { icon: '🔮', name: 'Prophet + LGB', desc: 'Forecasting engine' },
  { icon: '🐋', name: 'Docker Compose', desc: 'Edge deployment' },
];

export const INNOVATION_CARDS = [
  {
    num: '01',
    title: '🔥 Predictive Stockout (Not Reactive)',
    desc: 'Instead of alerting after a stockout, we combine current shelf state with demand forecasting to predict <span class="inno-highlight">"runs out in 2 hours"</span> — making the system proactive, not reactive. This is the single biggest differentiator.',
  },
  {
    num: '02',
    title: '💰 Revenue-Aware Alert Prioritization',
    desc: 'Every alert includes <span class="inno-highlight">₹ revenue at risk in next 3 hours</span> based on price × demand rate × margin. Staff never have to guess which aisle matters most first.',
  },
  {
    num: '03',
    title: '🧠 Explainable Planogram Scoring',
    desc: 'Not just a compliance score — we explain <span class="inno-highlight">why each violation occurred</span> and quantify its sales impact. "SKU1002 is in position 3 instead of position 1 — estimated 8% conversion drop."',
  },
  {
    num: '04',
    title: '🔄 Self-Learning Feedback Loop',
    desc: 'Staff corrections feed back into the model. False positives reduce over time through <span class="inno-highlight">human-in-the-loop adaptive AI</span>, improving per-store accuracy continuously.',
  },
  {
    num: '05',
    title: '🌐 Scenario Simulation Engine — UNIQUE',
    desc: 'The "What-If" engine lets managers run simulations: <span class="inno-highlight">"If we skip restocking Aisle A3 today, projected loss = ₹18,400 by 6pm."</span> This scenario capability is extremely rare in retail AI.',
    fullWidth: true,
  },
];

export const TECH_PILLS = [
  { icon: '⚡', label: 'PyTorch' },
  { icon: '🎯', label: 'Ultralytics YOLOv11' },
  { icon: '🔍', label: 'FAISS' },
  { icon: '📷', label: 'OpenCV' },
  { icon: '📈', label: 'Facebook Prophet' },
  { icon: '🌲', label: 'LightGBM' },
  { icon: '⚡', label: 'FastAPI' },
  { icon: '🔴', label: 'Redis Streams' },
  { icon: '🍃', label: 'MongoDB NoSQL' },
  { icon: '🐋', label: 'Docker Compose' },
  { icon: '⚛️', label: 'React Dashboard' },
  { icon: '📊', label: 'Chart.js' },
  { icon: '📱', label: 'PWA Alerts' },
];

export const TOOLTIP_DATA = {
  kpi1: {
    icon: '📊', title: 'Shelf Health Score',
    desc: 'A composite score (0–100%) reflecting overall shelf condition across all aisles. It is calculated by weighting stock availability (40%), planogram compliance (35%), and price tag accuracy (25%). A score above 85% is considered healthy. Real-time updates every 5 minutes from camera feeds.',
    meta: [{ l: 'Update Frequency', v: '5 min' }, { l: 'Benchmark', v: '>85%' }, { l: 'Scope', v: 'All Aisles' }, { l: 'Data Source', v: 'YOLOv11 Detections' }],
  },
  kpi2: {
    icon: '🚨', title: 'Active Stockouts',
    desc: 'Number of shelf positions currently confirmed as out-of-stock across the entire store. Each stockout is verified using 3 consecutive detection frames to eliminate false positives.',
    meta: [{ l: 'False Positive Rate', v: '<3.2%' }, { l: 'Verification Frames', v: '3 consecutive' }, { l: 'Avg Revenue/Event', v: '₹580' }, { l: 'Alert Lag', v: '<5 min' }],
  },
  kpi3: {
    icon: '📐', title: 'Planogram Compliance',
    desc: 'Percentage of shelf slots where the correct SKU is positioned exactly as specified in the digital planogram JSON. Violations include misplaced products, unauthorized items, missing facings.',
    meta: [{ l: 'Measurement Method', v: 'Slot-by-slot' }, { l: 'Planogram Source', v: 'JSON Layout' }, { l: 'Violations Tracked', v: '4 types' }, { l: 'Detection Precision', v: '91.7%' }],
  },
  kpi4: {
    icon: '💰', title: 'Revenue Recovered',
    desc: 'Estimated revenue preserved because SmartShelf AI triggered fast restocking before customers encountered empty shelves. Calculated against manual audit baseline (~45 min).',
    meta: [{ l: 'Baseline Method', v: 'Manual audits' }, { l: 'Time Saved/Event', v: '~42 min' }, { l: 'ROI', v: '14x system cost' }, { l: 'Period', v: 'This Month' }],
  },
  chart_demand: {
    icon: '📈', title: 'Demand Forecast vs Actual Sales',
    desc: 'This line chart compares real historical POS sales with AI-predicted demand for the next 7 days. WMAPE of 8.3% means predictions are within ~8% of actual sales.',
    meta: [{ l: 'Model', v: 'Prophet + LGB' }, { l: 'WMAPE', v: '8.3%' }, { l: 'Forecast Window', v: '7 days' }, { l: 'Update Cycle', v: 'Daily' }],
  },
  chart_compliance: {
    icon: '📐', title: 'Compliance by Aisle',
    desc: 'Horizontal bar chart showing planogram adherence percentage for each store aisle.',
    meta: [{ l: 'Lowest Aisle', v: 'B1 (78%)' }, { l: 'Best Aisle', v: 'C2 (97%)' }, { l: 'Target', v: '>90%' }, { l: 'Check Frequency', v: 'Every frame' }],
  },
  chart_stockout: {
    icon: '📅', title: 'Stockout Frequency by Day',
    desc: 'Bar chart showing how many out-of-stock events occur each day of the week.',
    meta: [{ l: 'Peak Day', v: 'Saturday (31)' }, { l: 'Lowest Day', v: 'Wednesday (6)' }, { l: 'Avg Per Day', v: '16 events' }, { l: 'Action', v: 'Pre-restock Thu' }],
  },
  chart_sku: {
    icon: '🏷️', title: 'Top Offending SKUs',
    desc: 'Horizontal bar chart ranking SKUs by number of stockout events this week.',
    meta: [{ l: 'Top Offender', v: 'SKU2047 (14x)' }, { l: 'Revenue Risk', v: '₹18,000/week' }, { l: 'Reorder Trigger', v: 'Automated' }, { l: 'Data Period', v: 'This Week' }],
  },
  chart_revenue: {
    icon: '💵', title: 'Revenue Impact Breakdown',
    desc: 'Donut chart showing revenue recovered, lost, and prevented loss categories.',
    meta: [{ l: 'Recovered', v: '₹2,40,000' }, { l: 'Lost', v: '₹82,000' }, { l: 'Prevented', v: '₹1,78,000' }, { l: 'Total Impact', v: '₹5,00,000' }],
  },
  chart_heatmap: {
    icon: '🌡️', title: 'Stockout Heatmap — Aisle × Hour',
    desc: 'Grid heatmap where rows are store aisles and columns are hours of the day.',
    meta: [{ l: 'Peak Hour', v: '12pm–2pm' }, { l: 'Peak Aisle', v: 'A2, B2' }, { l: 'Cells Tracked', v: '84 (7×12)' }, { l: 'Update', v: 'Hourly refresh' }],
  },
  chart_latency: {
    icon: '⚡', title: 'Alert Latency Distribution',
    desc: 'Bar chart showing how quickly alerts are delivered to store staff after detection.',
    meta: [{ l: 'Median Latency', v: '1.8 min' }, { l: 'SLA Compliance', v: '98.1%' }, { l: 'Transport', v: 'Redis Streams' }, { l: 'Channels', v: '3 (Dash/Mobile/Email)' }],
  },
  chart_confidence: {
    icon: '🎯', title: 'Detection Confidence Over 30 Days',
    desc: 'Line chart tracking YOLOv11 detection accuracy over past 30 days.',
    meta: [{ l: 'Start mAP', v: '89.1%' }, { l: 'Current mAP', v: '94.2%' }, { l: 'Improvement', v: '+5.1 pts' }, { l: 'Method', v: 'Feedback Loop' }],
  },
};

export const SHELF_DATA = [
  ['full', 'full', 'low', 'full', 'full', 'empty', 'full', 'full'],
  ['full', 'mismatch', 'full', 'low', 'full', 'full', 'empty', 'low'],
  ['empty', 'full', 'full', 'full', 'mismatch', 'full', 'full', 'low'],
  ['full', 'full', 'low', 'empty', 'full', 'full', 'full', 'full'],
];

export const ALERTS = [
  { icon: '🔴', text: '<strong>SKU2047 OUT OF STOCK</strong> — Aisle A2, Row 1, Pos 6', time: '2m ago', priority: 'HIGH', cls: 'p-high' },
  { icon: '🟡', text: '<strong>SKU1093 LOW STOCK</strong> — 2 facings remaining', time: '5m ago', priority: 'MED', cls: 'p-med' },
  { icon: '🟣', text: '<strong>Planogram Mismatch</strong> — Row 2, Pos 2 · Expected SKU1002', time: '8m ago', priority: 'MED', cls: 'p-med' },
];

export const FLOATING_ALERTS = [
  { title: 'Stockout Detected — Aisle B4', sub: 'SKU2047 · ₹3,200 at risk · just now' },
  { title: 'Low Stock Warning — Aisle A1', sub: 'SKU1093 · Predicted empty in 1.5h' },
  { title: 'Planogram Violation — C2 Row 3', sub: 'Unauthorized product detected' },
];

export const STATS = [
  { id: 'cnt1', target: '$1T', num: 1, display: (v) => (v < 1 ? `$${(v).toFixed(1)}T` : '$1T') },
  { id: 'cnt2', target: '10x', num: 10, display: (v) => `${Math.round(v)}x` },
  { id: 'cnt3', target: '94%', num: 94, display: (v) => `${Math.round(v)}%` },
  { id: 'cnt4', target: '60%', num: 60, display: (v) => `${Math.round(v)}%` },
];

export const STAT_LABELS = [
  'Annual global losses from stockouts',
  'Faster replenishment response time',
  'Detection mAP on shelf images',
  'Reduction in false positive alerts',
];

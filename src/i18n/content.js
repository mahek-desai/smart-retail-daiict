const SHARED = {
  en: {
    languageSwitcher: {
      title: 'Language',
      ariaLabel: 'Choose website language',
      options: {
        en: 'English',
        hi: 'Hindi',
        gu: 'Gujarati',
      },
    },
  },
  hi: {
    languageSwitcher: {
      title: 'भाषा',
      ariaLabel: 'वेबसाइट की भाषा चुनें',
      options: {
        en: 'अंग्रेज़ी',
        hi: 'हिन्दी',
        gu: 'ગુજરાતી',
      },
    },
  },
  gu: {
    languageSwitcher: {
      title: 'ભાષા',
      ariaLabel: 'વેબસાઇટની ભાષા પસંદ કરો',
      options: {
        en: 'અંગ્રેજી',
        hi: 'हिन्दी',
        gu: 'ગુજરાતી',
      },
    },
  },
};

export const CONTENT = {
  en: {
    meta: {
      htmlLang: 'en',
      title: 'SmartShelf AI | Multilingual Retail Intelligence',
      description: 'SmartShelf AI turns shelf cameras into multilingual retail intelligence for detection, compliance, forecasting, and action.',
    },
    ...SHARED.en,
    nav: {
      logo: 'SmartShelf AI',
      links: {
        analysis: 'Analysis',
        features: 'Features',
        monitoring: 'Monitoring',
        dashboard: 'Dashboard',
        forecasting: 'Forecasting',
        pipeline: 'Pipeline',
        innovation: 'Innovation',
        simulator: 'Simulator',
      },
      cta: 'Live Demo →',
      themeToggle: 'Toggle theme',
    },
    hero: {
      doorLabel: 'WELCOME TO SMARTSHELF AI',
      badge: 'DAIICT Hackathon · Smart Retail Intelligence',
      slides: [
        'Turn Every Camera Into a Revenue Machine',
        'AI-Powered Shelf Intelligence',
        'Real-Time Stockout Detection',
        'Smart Planogram Compliance',
      ],
      highlights: ['Revenue Machine', 'Shelf Intelligence', 'Stockout Detection', 'Planogram Compliance'],
      subtitle: 'AI-powered shelf intelligence that detects stockouts before they cost you sales, ensures planogram compliance, and drives autonomous replenishment in real time.',
      primaryCta: 'Explore Dashboard →',
      secondaryCta: 'View Architecture',
      stats: [
        { value: '90.5%', label: 'YOLO Precision (Box)' },
        { value: '84.7%', label: 'YOLO Recall (Box)' },
        { value: '91.2%', label: 'YOLO mAP@50 (Box)' },
        { value: '59.3%', label: 'mAP@50-95 (Box)' },
        { value: '91.22%', label: 'ResNet Best Val Acc' },
      ],
    },
    app: {
      ctaTag: 'Ready to Transform?',
      ctaTitle: 'Turn Your Store Cameras Into Revenue Intelligence',
      ctaSub: 'SmartShelf AI makes existing infrastructure do what it was always capable of - driving profit.',
      ctaPrimary: 'Request Demo →',
      ctaSecondary: 'View on GitHub',
      footerLine1: 'Built for DAIICT Hackathon 2025 · Problem Statement 2',
      footerLine2: 'Computer Vision + Forecasting + Revenue Intelligence',
    },
    features: {
      tag: 'Core Capabilities',
      title: 'Everything Your Shelf\nNeeds to Perform',
      sub: 'Nine integrated intelligence layers working in real time to maximize shelf efficiency and revenue recovery.',
      items: [
        { icon: '👁️', cls: 'fi-orange', title: 'Computer Vision Detection', desc: 'YOLO-powered shelf analysis detects product presence, stock levels, and SKU identity across varied lighting, angles, and occlusions in real time.', chips: ['YOLO', 'FAISS SKU', 'OpenCV'], chipClasses: ['chip', 'chip', 'chip'] },
        { icon: '📐', cls: 'fi-green', title: 'Planogram Compliance', desc: 'Slot-by-slot geometric matching against the intended shelf layout. It identifies misplacements, unauthorized products, and missing facings with explainability.', chips: ['JSON Layout', 'Row Alignment', 'High Precision'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] },
        { icon: '📈', cls: 'fi-blue', title: 'Demand Forecasting', desc: 'Prophet + LightGBM time-series modeling trained on sales, promotions, weather, and local events to predict SKU demand with WMAPE tracking.', chips: ['Prophet', 'LightGBM', 'WMAPE'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] },
        { icon: '🚨', cls: 'fi-red', title: 'Real-Time Alert Engine', desc: 'Redis Streams alerting with revenue-aware prioritization. It notifies staff within minutes across dashboard, mobile, and email channels.', chips: ['Redis Streams', '<5 min SLA'], chipClasses: ['chip', 'chip'] },
        { icon: '⚡', cls: 'fi-yellow', title: 'Predictive Stockout Intel', desc: 'The system predicts when stock will run out by combining current shelf state with demand forecasting curves.', chips: ['Proactive', 'Revenue-Aware'], chipClasses: ['chip chip-yellow', 'chip chip-yellow'] },
        { icon: '🔮', cls: 'fi-purple', title: 'Scenario Simulation', desc: 'A what-if engine lets managers estimate projected loss if a SKU is not restocked, making planning proactive.', chips: ['What-If', 'Unique Feature'], chipClasses: ['chip chip-purple', 'chip chip-purple'] },
        { icon: '🔊', cls: 'fi-orange', title: 'Voice Alert Assistant', desc: 'Real-time audio alerts powered by Web Speech API that speak out stockout and violation notifications instantly, enabling hands-free monitoring for busy staff.', chips: ['Speech API', 'Multilingual', 'Hands-Free'], chipClasses: ['chip', 'chip', 'chip'] },
        { icon: '🤖', cls: 'fi-blue', title: 'AI Co-Pilot Chatbot', desc: 'Multilingual AI assistant powered by Groq LLM for intelligent retail navigation, query answering, and contextual action triggers within the dashboard.', chips: ['Groq LLM', 'Multilingual', 'Context-Aware'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] },
        { icon: '📧', cls: 'fi-green', title: 'SMTP Email Alerts', desc: 'Configurable email notifications via SMTP for planogram violations, stockout detections, and anomaly events sent directly to store managers and staff.', chips: ['SMTP', 'Configurable', 'Auto-Alert'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] },
      ],
    },
    monitoring: {
      tag: 'Live Intelligence',
      title: 'Real-Time Shelf\nVisibility',
      sub: 'Every shelf, every aisle, every SKU is tracked in real time with color-coded compliance overlays and instant alert generation.',
      metrics: [
        { icon: '🎯', label: 'Detection Precision (B)', sub: 'Epoch 5 · Training Results', color: 'var(--green)' },
        { icon: '📡', label: 'Detection Recall (B)', sub: 'True positive rate across all detections', color: 'var(--blue)' },
        { icon: '📊', label: 'Detection mAP@50', sub: 'Mean Average Precision at IoU ≥ 0.50', color: 'var(--accent)' },
        { icon: '🔬', label: 'Detection mAP@50-95', sub: 'Strict multi-threshold mAP metric', color: 'var(--yellow)' },
        { icon: '⚡', label: 'Alert Response Time', sub: 'Average 2.3 minutes to staff notification', color: 'var(--accent)' },
        { icon: '🧠', label: 'ResNet Best Validation Accuracy', sub: 'Source: Text File Training Results', color: 'var(--blue)' },
      ],
      training: {
        show: 'Show Training Details',
        hide: 'Hide Training Details',
        rows: [
          ['YOLO Model', 'YOLOv11s (Ultralytics)'],
          ['Epochs Trained', '5'],
          ['Classifier', 'ResNet50 (Transfer Learning)'],
          ['Dataset', 'Custom Shelf Images (augmented)'],
          ['Framework', 'PyTorch + Ultralytics'],
        ],
      },
      shelf: {
        title: 'Aisle A2 - Shelf S1 · Store #123',
        legend: ['Full Stock', 'Low Stock', 'Out of Stock', 'Planogram Mismatch'],
        activeAlerts: 'ACTIVE ALERTS',
        labels: { full: 'Full', low: 'Low', empty: 'OUT', mismatch: '⚠️' },
      },
      alerts: [
        { icon: '🔴', text: '<strong>SKU2047 OUT OF STOCK</strong> — Aisle A2, Row 1, Pos 6', time: '2m ago', priority: 'HIGH' },
        { icon: '🟡', text: '<strong>SKU1093 LOW STOCK</strong> — 2 facings remaining', time: '5m ago', priority: 'MED' },
        { icon: '🟣', text: '<strong>Planogram Mismatch</strong> — Row 2, Pos 2 · Expected SKU1002', time: '8m ago', priority: 'MED' },
      ],
    },
    dashboard: {
      tag: 'Analytics Dashboard',
      title: 'Command Center for\nShelf Intelligence',
      sub: 'Click any chart or KPI for an interactive description and detailed breakdown.',
      kpis: [
        { label: 'SHELF HEALTH SCORE', value: '87', unit: '%', change: '↑ +3.2% this week' },
        { label: 'ACTIVE STOCKOUTS', value: '12', unit: '', change: '↓ -5 from yesterday' },
        { label: 'PLANOGRAM COMPLIANCE', value: '92', unit: '%', change: '↑ +1.8% this week' },
        { label: 'REVENUE RECOVERED', value: '₹2.4', unit: 'L', change: '↑ +12% this month' },
      ],
      charts: {
        demand: { title: 'Demand Forecast vs Actual Sales', sub: '7-day forecast accuracy (WMAPE: 8.3%)', badge: 'Forecasting' },
        compliance: { title: 'Compliance by Aisle', sub: 'Planogram adherence per aisle (%)', badge: 'Planogram' },
        stockout: { title: 'Stockout Frequency', sub: 'Events by day of week', badge: 'Daily Events' },
        sku: { title: 'Top Offending SKUs', sub: 'Stockout events this week', badge: 'SKU Rank' },
        revenue: { title: 'Revenue Impact', sub: 'Lost vs Recovered (₹)', badge: 'Revenue' },
        heatmap: { title: 'Stockout Heatmap - Aisle × Hour of Day', sub: 'Intensity shows frequency of stockout events. Click for details.', badge: 'Heatmap' },
        latency: { title: 'Alert Latency Distribution', sub: 'Time-to-notification (minutes)' },
        confidence: { title: 'Detection Confidence Over Time', sub: 'Model accuracy trend - last 30 days' },
      },
      chartHints: {
        explain: 'Explain this chart',
      },
    },
    pipeline: {
      tag: 'System Architecture',
      title: 'End-to-End AI Pipeline',
      sub: 'A tightly integrated 7-stage pipeline from raw camera feed to actionable business intelligence.',
      gallery: [
        { image: '/pipeline/camera.png', text: 'Camera / Video Feed' },
        { image: '/pipeline/preprocess.png', text: 'Frame Preprocessing' },
        { image: '/pipeline/yolo.png', text: 'YOLO Detection' },
        { image: '/pipeline/faiss.png', text: 'FAISS SKU Matching' },
        { image: '/pipeline/planogram.png', text: 'Planogram Engine' },
        { image: '/pipeline/forecast.png', text: 'Forecast + Alert' },
        { image: '/pipeline/dashboard.png', text: 'Dashboard + Notify' },
      ],
      tech: [
        { icon: '🐍', name: 'Python', desc: 'FastAPI · PyTorch' },
        { icon: '⚡', name: 'Redis Streams', desc: 'Real-time alerting' },
        { icon: '🍃', name: 'MongoDB', desc: 'NoSQL · Detections' },
        { icon: '🔮', name: 'Prophet + LGB', desc: 'Forecasting engine' },
        { icon: '🐋', name: 'Docker Compose', desc: 'Edge deployment' },
      ],
    },
    innovation: {
      tag: 'What Makes Us Win',
      title: '7 Innovations That\nSet Us Apart',
      sub: 'Beyond meeting the requirements, these differentiators push SmartShelf AI into competition-winning territory.',
      items: [
        { num: '01', title: 'Predictive Stockout, Not Reactive', desc: 'Instead of alerting after a stockout, we combine shelf state with forecasting to predict when items will run out.', fullWidth: false },
        { num: '02', title: 'Revenue-Aware Alert Prioritization', desc: 'Every alert includes revenue at risk in the next few hours so staff know what matters first.', fullWidth: false },
        { num: '03', title: 'Voice-Powered Alert System', desc: 'Alerts are spoken aloud using Web Speech API in the user\'s language, enabling hands-free monitoring for busy store staff.', fullWidth: false },
        { num: '04', title: 'AI Co-Pilot with Groq LLM', desc: 'Multilingual AI chatbot powered by Groq that answers retail queries, navigates the dashboard, and triggers actions contextually.', fullWidth: false },
        { num: '05', title: 'SMTP Email Alert System', desc: 'Configurable email notifications sent to staff for stockout, planogram, and anomaly events — fully managed from the UI settings.', fullWidth: false },
        { num: '06', title: 'Self-Learning Feedback Loop', desc: 'Staff corrections feed back into the model, reducing false positives over time with per-store accuracy improvement.', fullWidth: false },
        { num: '07', title: 'Scenario Simulation Engine - Unique', desc: 'The what-if engine lets managers simulate projected loss if they skip restocking today — no competitor offers this.', fullWidth: true },
      ],
      techTag: 'Technology Stack',
      techTitle: 'Built on Best-in-Class\nOpen Source',
      techSub: 'Every component is chosen for speed to prototype without sacrificing enterprise credibility.',
      coreTitle: 'SmartShelf',
      coreSub: 'AI Engine',
      pills: ['PyTorch', 'Ultralytics YOLOv11', 'FAISS', 'OpenCV', 'Facebook Prophet', 'LightGBM', 'FastAPI', 'Redis Streams', 'MongoDB NoSQL', 'Docker Compose', 'React Dashboard', 'Chart.js', 'PWA Alerts'],
    },
    feedback: {
      tag: 'Self-Learning AI',
      title: 'Human-in-the-Loop\nAdaptive Intelligence',
      sub: 'Staff corrections feed back into the model. False positives reduce over time through adaptive AI, improving per-store accuracy continuously.',
      pipeline: [
        { icon: '📷', label: 'AI Detection', desc: 'YOLO identifies shelf anomalies' },
        { icon: '👤', label: 'Staff Review', desc: 'Staff confirms or corrects detection' },
        { icon: '🧠', label: 'Model Update', desc: 'Feedback trains the adaptive model' },
        { icon: '📈', label: 'Accuracy ↑', desc: 'Per-store precision improves' },
      ],
      gaugeTitle: 'Model Accuracy',
      gaugeLabel: 'Current Detection Accuracy',
      stats: ['Staff Corrections', 'False Positives', 'Confirmed', 'Rejected'],
      historyTitle: 'Accuracy Improvement - 30 Days',
      reviewTitle: 'Staff Review Queue',
      pending: 'pending',
      confirm: 'Confirm',
      falsePositive: 'False Positive',
      confirmedState: 'Confirmed - Model reinforced',
      rejectedState: 'Rejected - Model adjusted',
      note: 'Every correction makes SmartShelf AI smarter. The model adapts specifically to your store\'s product layout, lighting, and shelf configurations.',
    },
    simulator: {
      tag: 'Interactive Tool',
      title: 'What-If Scenario\nSimulator',
      sub: 'Simulate real-world retail scenarios with our AI engine and see projected revenue impact in real time.',
      useTitle: 'How to Use the Simulator',
      steps: [
        { num: '1', label: 'Pick a Scenario', desc: 'Choose Stockout, Planogram Violation, Seasonal Demand, or Staff Response.' },
        { num: '2', label: 'Adjust Parameters', desc: 'Drag sliders for hours, SKUs, and price; select aisle, day, and peak toggle.' },
        { num: '3', label: 'Read the Impact', desc: 'Revenue loss, units affected, and recoverable amount update instantly.' },
        { num: '4', label: 'Compare with Industry', desc: 'See how SmartShelf response time translates to real savings.' },
      ],
      cards: [
        { icon: '📦', title: 'Stockout Impact', desc: 'Revenue lost when SKUs go empty.' },
        { icon: '📐', title: 'Planogram Violation', desc: 'Missed sales from wrong shelf placement.' },
        { icon: '📅', title: 'Seasonal Demand', desc: 'Demand surges during festivals and weekends.' },
        { icon: '👥', title: 'Staff Response', desc: 'Cost of delayed action.' },
      ],
      scenarioTabs: {
        stockout: 'Stockout Impact',
        planogram: 'Planogram Violation',
        seasonal: 'Seasonal Demand',
        staffing: 'Staff Response',
      },
      labels: {
        stockout: { loss: 'Projected Revenue Loss', units: 'Units Unsold', recovery: 'Recoverable if restocked now' },
        planogram: { loss: 'Conversion Revenue Loss', units: 'Missed Sales Opportunities', recovery: 'Recoverable if corrected' },
        seasonal: { loss: 'Unmet Demand Loss', units: 'Demand Surge Units', recovery: 'Capturable Revenue' },
        staffing: { loss: 'Delay-Caused Loss', units: 'Lost Customer Purchases', recovery: 'Savings with SmartShelf' },
      },
      controls: {
        hours: 'Hours Until Restock',
        skus: 'Affected SKUs',
        price: 'Avg Price per Unit (₹)',
        aisle: 'Aisle',
        day: 'Day of Week',
        peak: 'Peak Hours',
        peakOn: 'PEAK',
        peakOff: 'OFF-PEAK',
      },
      benchmark: {
        industry: 'Industry Avg Response',
        smartshelf: 'SmartShelf AI Response',
        faster: 'faster response = saved',
        risk: 'Risk Level',
        demandSim: 'Drag sliders to simulate different scenarios',
      },
    },
    stats: {
      tag: 'Measured Impact',
      title: 'Numbers That Matter\nto Retailers',
      labels: [
        'Annual global losses from stockouts',
        'Faster replenishment response time',
        'Detection mAP on shelf images',
        'Reduction in false positive alerts',
      ],
    },
    analysis: {
      tag: 'AI Analysis',
      title: 'Upload & Analyze\nShelf Images',
      sub: 'Upload a shelf photo or video. The pipeline will detect products, classify them into 43 categories, and generate annotated results in seconds.',
      dropzone: {
        empty: 'Drop shelf image or video here',
        browse: 'or click to browse · JPEG, PNG, MP4',
        previewAlt: 'Upload preview',
      },
      controls: {
        store: 'Store',
        aisle: 'Aisle',
        shelf: 'Shelf',
        analyzeImage: 'Analyze Image',
        analyzeVideo: 'Analyze Video',
        analyzing: 'Analyzing...',
        compliance: 'Check Compliance',
      },
      stores: [
        { value: 'Store123', label: 'Store 123 - Ahmedabad (Demo)', enabled: true },
        { value: 'Store456', label: 'Store 456 - Surat (Coming Soon)', enabled: false },
        { value: 'Store789', label: 'Store 789 - Vadodara (Coming Soon)', enabled: false },
      ],
      aisles: [
        { value: 'A1', label: 'Aisle A1 - Dairy & Milk' },
        { value: 'A2', label: 'Aisle A2 - Juices' },
        { value: 'B1', label: 'Aisle B1 - Yoghurt & Cream' },
        { value: 'B2', label: 'Aisle B2 - Fruits (Core)' },
        { value: 'C1', label: 'Aisle C1 - Fruits (Premium)' },
      ],
      shelfPrefix: 'Shelf',
      errors: {
        analysisFailed: 'Analysis failed. Make sure the backend is running.',
        complianceFailed: 'Compliance check failed',
      },
      compliance: {
        title: 'Planogram Compliance',
        correctPlacements: 'correct placements',
        viewDetails: 'View details',
        hideDetails: 'Hide details',
        videoSummary: 'Video Analysis Summary',
        generatedAlerts: 'Generated Alerts',
        stockLevel: 'Stock Level',
        frameAnalysis: 'Frame',
      },
    },
    tooltip: {
      kpi1: { icon: '📊', title: 'Shelf Health Score', desc: 'A single operating-health index that blends availability, compliance, and tag accuracy into one score so managers can judge shelf quality at a glance. Rising values indicate cleaner execution and lower risk of missed sales across aisles.', meta: [['Update Frequency', '5 min'], ['Benchmark', '>85%'], ['Scope', 'All Aisles'], ['Data Source', 'YOLO detections']] },
      kpi2: { icon: '🚨', title: 'Active Stockouts', desc: 'Live count of shelf positions that are truly empty right now, after multi-frame validation removes transient camera noise. This KPI represents immediate lost-sales exposure and should drive top-priority refill actions.', meta: [['False Positive Rate', '<3.2%'], ['Verification Frames', '3 consecutive'], ['Avg Revenue/Event', '₹580'], ['Alert Lag', '<5 min']] },
      kpi3: { icon: '📐', title: 'Planogram Compliance', desc: 'Measures how precisely real shelf placement matches the approved planogram at slot level, including missing, misplaced, and unauthorized facings. Higher compliance improves shopper findability, conversion, and execution consistency.', meta: [['Measurement Method', 'Slot-by-slot'], ['Planogram Source', 'JSON Layout'], ['Violations Tracked', '4 types'], ['Detection Precision', '91.7%']] },
      kpi4: { icon: '💰', title: 'Revenue Recovered', desc: 'Estimated value saved by acting before stockouts hurt demand, compared with slower manual detection cycles. It captures the direct financial upside of faster detection, prioritization, and replenishment response.', meta: [['Baseline Method', 'Manual audits'], ['Time Saved/Event', '~42 min'], ['ROI', '14x system cost'], ['Period', 'This Month']] },
      chart_demand: { icon: '📈', title: 'Demand Forecast vs Actual Sales', desc: 'Shows where predicted demand tracks real sales and where gaps are emerging, helping teams prevent understock and overstock before they compound. Use trend divergence to adjust reorder timing and safety stock for the coming week.', meta: [['Model', 'Prophet + LGB'], ['WMAPE', '8.3%'], ['Forecast Window', '7 days'], ['Update Cycle', 'Daily']] },
      chart_compliance: { icon: '📐', title: 'Compliance by Aisle', desc: 'Compares execution quality aisle by aisle so teams can target corrective effort where it will matter most. Low bars typically signal recurring placement drift, missed facings, or local process breakdowns.', meta: [['Lowest Aisle', 'B1 (78%)'], ['Best Aisle', 'C2 (97%)'], ['Target', '>90%'], ['Check Frequency', 'Every frame']] },
      chart_stockout: { icon: '📅', title: 'Stockout Frequency by Day', desc: 'Highlights the weekday pattern of stockout incidents so operations can pre-position labor and inventory before peak failure windows. Treat it as a scheduling signal for proactive replenishment and cycle-count planning.', meta: [['Peak Day', 'Saturday (31)'], ['Lowest Day', 'Wednesday (6)'], ['Avg Per Day', '16 events'], ['Action', 'Pre-restock Thu']] },
      chart_sku: { icon: '🏷️', title: 'Top Offending SKUs', desc: 'Ranks products by repeated stockout behavior to expose chronic problem SKUs, not one-off events. This view helps prioritize root-cause fixes such as min-max tuning, vendor cadence changes, and shelf-space reallocation.', meta: [['Top Offender', 'SKU2047 (14x)'], ['Revenue Risk', '₹18,000/week'], ['Reorder Trigger', 'Automated'], ['Data Period', 'This Week']] },
      chart_revenue: { icon: '💵', title: 'Revenue Impact Breakdown', desc: 'Breaks total financial impact into recovered, lost, and prevented value so leaders can distinguish realized gains from avoidable leakage. Use this mix to evaluate intervention quality, not just total volume.', meta: [['Recovered', '₹2,40,000'], ['Lost', '₹82,000'], ['Prevented', '₹1,78,000'], ['Total Impact', '₹5,00,000']] },
      chart_heatmap: { icon: '🌡️', title: 'Stockout Heatmap - Aisle × Hour', desc: 'Maps where and when stockout pressure concentrates during the day, making hotspot windows immediately visible. Darker cells indicate periods that need tighter monitoring, earlier refill, or staffing shifts.', meta: [['Peak Hour', '12pm–2pm'], ['Peak Aisle', 'A2, B2'], ['Cells Tracked', '84 (7×12)'], ['Update', 'Hourly refresh']] },
      chart_latency: { icon: '⚡', title: 'Alert Latency Distribution', desc: 'Shows the full delivery-speed profile from detection to staff notification, not only the average. A tighter distribution in the fast buckets means the system is reliably converting detection into action in time.', meta: [['Median Latency', '1.8 min'], ['SLA Compliance', '98.1%'], ['Transport', 'Redis Streams'], ['Channels', '3 (Dash/Mobile/Email)']] },
      chart_confidence: { icon: '🎯', title: 'Detection Confidence Over 30 Days', desc: 'Tracks model confidence quality over time to verify that performance is stable as store conditions change. Sustained upward movement indicates the feedback loop is improving robustness, while dips flag retraining needs.', meta: [['Start mAP', '89.1%'], ['Current mAP', '94.2%'], ['Improvement', '+5.1 pts'], ['Method', 'Feedback loop']] },
    },
    floatingAlerts: [
      { title: 'Stockout Detected - Aisle B4', sub: 'SKU2047 · ₹3,200 at risk · just now' },
      { title: 'Low Stock Warning - Aisle A1', sub: 'SKU1093 · Predicted empty in 1.5h' },
      { title: 'Planogram Violation - C2 Row 3', sub: 'Unauthorized product detected' },
    ],
    dashboardCharts: {
      daysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      daysShortAlt: ['Mon*', 'Tue*', 'Wed*', 'Thu*', 'Fri*', 'Sat*'],
      aisles: ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C1', 'C2'],
      hours: ['6a', '7a', '8a', '9a', '10a', '11a', '12p', '1p', '2p', '3p', '4p', '5p'],
      demandLabel: 'Actual Sales',
      forecastLabel: 'Forecasted',
      complianceLabel: 'Compliance %',
      stockoutLabel: 'Stockout Events',
      revenueLabels: ['Revenue Recovered', 'Revenue Lost', 'Prevented Loss'],
      latencyLabel: 'Alert Count',
      confidenceLabel: 'mAP %',
      unitsSold: 'Units Sold',
      complianceTooltip: 'Compliance: ',
      heatmapTitle: 'Stockout Heatmap - Aisle × Hour of Day',
      heatmapSubtitle: 'Intensity shows frequency of stockout events. Click for details.',
    },
  },
};

// Ensure non-English locales exist before applying targeted overrides below.
const cloneEnglishContent = () => JSON.parse(JSON.stringify(CONTENT.en));
CONTENT.hi = CONTENT.hi || {
  ...cloneEnglishContent(),
  ...SHARED.hi,
  meta: {
    ...CONTENT.en.meta,
    htmlLang: 'hi',
  },
};
CONTENT.gu = CONTENT.gu || {
  ...cloneEnglishContent(),
  ...SHARED.gu,
  meta: {
    ...CONTENT.en.meta,
    htmlLang: 'gu',
  },
};


// Add missing English Fallbacks
CONTENT.en.forecasting = {
  tag: 'AI Demand Planning',
  title: 'Predictive Demand &\nAutomated Replenishment',
  liveModelTitle: 'Live Model Performance',
  liveModelSub: 'Trained on real product catalog',
  lastRun: 'Last run',
  metricsLabels: ['Mean Abs. Error (MAE)', 'Root Mean Sq. Error', 'Unique SKUs Trained', 'Training Samples'],
  metricSuffixes: [' units', ' units', ' SKUs', 'k rows'],
  chartTitle: 'Stock vs Suggested Restock',
  chartSub: 'Top 6 priority products Â· hover bars for details',
  viewing: 'Viewing',
  hoverHint: 'Hover over bars for detailed breakdown per product',
  queueTitle: 'Replenishment Queue',
  queueSub: 'Calculated reorder points and suggested quantities',
  tableHeaders: ['Product', 'Stock', 'Forec.', 'Suggest', 'Priority'],
  noReplenishment: 'âœ… Shelf state optimal. No replenishment needed.',
  legendHigh: 'High = Stock < 50% reorder level',
  legendMedium: 'Medium = Stock below reorder threshold'
};

CONTENT.en.analysis = CONTENT.en.analysis || {};
CONTENT.en.analysis.extra = {
  analyzingYolo: 'Running YOLO11 detection + ResNet50 classification...',
  uploadHint: 'Upload an image and click Analyze to see detection results here',
  annotatedResult: 'Annotated Result',
  productsDetected: 'products detected',
  shelfStatus: 'Shelf Status',
  stockLevel: 'Stock Level',
  coverage: 'Coverage',
  products: 'Avg Products',
  uniqueClasses: 'Unique Classes',
  detectedProducts: 'Detected Products',
  framesAnalyzed: 'Frames Analyzed',
  totalFrames: 'Total Frames',
  fps: 'FPS',
  avgProductsPerFrame: 'Avg Products / Frame',
  aggregateShelfStatus: 'Aggregate Shelf Status (Best Frame)',
  detectedAllFrames: 'Detected Products (across all frames)',
  detectedInFrame: 'Detected in Frame',
  frameAnalysisTitle: 'Frame',
  frameTimeline: 'ðŸŽ¬ Frame Timeline',
  items: 'items',
  checkPlanogram: 'Check Planogram',
  checking: 'Checking...',
  all: 'All',
  misplaced: 'Misplaced',
  missing: 'Missing',
  unauthorized: 'Unauthorized',
  hideDetails: 'Hide details',
  viewDetails: 'View details',
  showLess: 'Show less',
  showMore: 'Show',
  noViolations: 'No violations in the selected filter.',
  showingAll: 'Showing all items.',
  expected: 'Expected',
  found: 'Found',
  atRisk: 'at risk',
  row: 'Row',
  pos: 'Pos',
  videoSummary: '📹 Video Analysis Summary',
  generatedAlerts: '🚨 Generated Alerts'
};

CONTENT.en.simulator = CONTENT.en.simulator || {};
CONTENT.en.simulator.scenarioLabels = {
  stockout: { loss: 'Projected Revenue Loss', units: 'Units Unsold', recovery: 'Recoverable (if restock now)' },
  planogram: { loss: 'Conversion Revenue Loss', units: 'Missed Sales Opportunities', recovery: 'Recoverable (if corrected)' },
  seasonal: { loss: 'Unmet Demand Loss', units: 'Demand Surge Units', recovery: 'Capturable Revenue' },
  staffing: { loss: 'Delay-Caused Loss', units: 'Lost Customer Purchases', recovery: 'Savings with SmartShelf' }
};
CONTENT.en.simulator.aisleOptions = ['Aisle A1', 'Aisle A2', 'Aisle A3', 'Aisle B1', 'Aisle B2', 'Aisle C1'];
CONTENT.en.simulator.dayOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
CONTENT.en.simulator.weekendDays = ['Saturday', 'Sunday', 'Friday'];

CONTENT.en.feedback = CONTENT.en.feedback || {};
Object.assign(CONTENT.en.feedback, {
  liveDetectionBanner: 'received from AI Analysis â€” Review below to improve model accuracy',
  doneBadge: 'âœ“ Done',
  toReview: 'to review',
  reviewedBadge: 'âœ“ Reviewed',
  recentActivity: '📋 Recent Feedback Activity',
  yoloReviewTitle: '🎯 YOLO Detection Review',
  staffReviewTitle: '📋 Staff Review Queue',
  liveFromAI: 'Live from AI',
  aiPipelineOutput: 'AI Pipeline Output',
  aiPipelineDesc: 'These detections were generated by the YOLO + ResNet model. Your review feedback helps improve model accuracy for this store.',
  confirmDetection: 'Confirm Detection',
  falsePositiveBtn: 'False Positive',
  confirmedState: 'Confirmed',
  rejectedState: 'Rejected',
  trainingReinforced: ' â€” Training data reinforced',
  modelReduceSimilar: ' â€” Model will reduce similar predictions',
  allReviewed: 'All detections reviewed!',
  reviewSummary: '',
  confirmedWord: 'Confirmed',
  rejectedWord: 'Rejected',
  atRisk: 'at risk'
});


// Additional Hindi Features & Innovation Items
CONTENT.hi.features.items[0] = { icon: '👁️', cls: 'fi-orange', title: 'कंप्यूटर विज़न डिटेक्शन', desc: 'डिटेक्शन मॉडल वास्तविक समय में विभिन्न प्रकाश और एंगल में उत्पादों की पहचान करता है।', chips: ['YOLO', 'FAISS SKU', 'OpenCV'], chipClasses: ['chip', 'chip', 'chip'] };
CONTENT.hi.features.items[1] = { icon: '📐', cls: 'fi-green', title: 'प्लेनोग्राम अनुपालन', desc: 'शेल्फ लेआउट के विरुद्ध सटीक ज्यामितीय मिलान। यह अनधिकृत उत्पादों और लापता वस्तुओं की पहचान करता है।', chips: ['JSON Layout', 'Row Alignment', 'High Precision'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] };
CONTENT.hi.features.items[2] = { icon: '📈', cls: 'fi-blue', title: 'मांग पूर्वानुमान', desc: 'बिक्री, प्रचार, मौसम और स्थानीय घटनाओं के आधार पर SKU मांग की भविष्यवाणी करने के लिए Prophet + LightGBM मॉडल।', chips: ['Prophet', 'LightGBM', 'WMAPE'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] };
CONTENT.hi.features.items[3] = { icon: '🚨', cls: 'fi-red', title: 'रीयल-टाइम अलर्ट इंजन', desc: 'राजस्व-जागरूक प्राथमिकता के साथ Redis Streams अलर्ट सिस्टम। यह डैशबोर्ड और ईमेल पर मिनटों में सूचित करता है।', chips: ['Redis Streams', '<5 min SLA'], chipClasses: ['chip', 'chip'] };
CONTENT.hi.features.items[4] = { icon: '⚡', cls: 'fi-yellow', title: 'पूर्वानुमानित स्टॉकआउट इंटेलिजेंस', desc: 'मांग की भविष्यवाणी के साथ वर्तमान शेल्फ स्थिति को मिलाकर सिस्टम यह अनुमान लगाता है कि स्टॉक कब खत्म होगा।', chips: ['Proactive', 'Revenue-Aware'], chipClasses: ['chip chip-yellow', 'chip chip-yellow'] };
CONTENT.hi.features.items[5] = { icon: '🔮', cls: 'fi-purple', title: 'परिदृश्य सिमुलेशन', desc: 'एक व्हाट-इफ इंजन प्रबंधकों को अनुमानित नुकसान देखने की अनुमति देता है यदि कोई वस्तु दोबारा नहीं भरी जाती है।', chips: ['What-If', 'Unique Feature'], chipClasses: ['chip chip-purple', 'chip chip-purple'] };

CONTENT.hi.innovation.items[0] = { num: '01', title: 'पूर्वानुमानित स्टॉकआउट, प्रतिक्रियाशील नहीं', desc: 'स्टॉक खत्म होने के बाद अलर्ट करने के बजाय, यह अनुमान लगाने के लिए कि स्टॉक कब खत्म होगा हम पूर्वानुमान के साथ शेल्फ स्थिति को जोड़ते हैं।', fullWidth: false };
CONTENT.hi.innovation.items[1] = { num: '02', title: 'राजस्व-जागरूक अलर्ट प्राथमिकता', desc: 'प्रत्येक अलर्ट में अगले कुछ घंटों में जोखिम में राजस्व शामिल होता है ताकि कर्मचारी जान सकें कि पहले क्या महत्वपूर्ण है।', fullWidth: false };

Object.assign(CONTENT.hi.forecasting || {}, {
  sub: 'ऐतिहासिक पीओएस डेटा, मौसम, प्रचार और बाहरी कारकों पर प्रशिक्षित एक एन्सेम्बल मॉडल स्वचालित रूप से प्रति SKU इष्टतम पुन: आदेश मात्रा की गणना करता है।',
  metricsLabels: ['औसत पूर्ण त्रुटि (MAE)', 'रूट मीन स्क्वायर त्रुटि (RMSE)', 'अद्वितीय प्रशिक्षित SKUs', 'प्रशिक्षण नमूने'],
  metricSuffixes: [' इकाइयां', ' इकाइयां', ' SKUs', 'k पंक्तियाँ'],
  viewing: 'देखा जा रहा है',
  hoverHint: 'उत्पाद प्रति विस्तृत विश्लेषण के लिए बार्स पर होवर करें',
  noReplenishment: '✅ शेल्फ स्थिति इष्टतम है। किसी पुनःपूर्ति की आवश्यकता नहीं है।',
  legendHigh: 'उच्च = स्टॉक < 50% रीऑर्डर स्तर',
  legendMedium: 'मध्यम = रीऑर्डर थ्रेशोल्ड से नीचे स्टॉक'
});
CONTENT.hi.chartHints = CONTENT.hi.chartHints || {};
CONTENT.hi.chartHints.explain = 'इस चार्ट को समझाएं';

Object.assign(CONTENT.hi.tooltip || {}, {
  kpi1: { ...(CONTENT.hi.tooltip?.kpi1 || {}), title: 'शेल्फ हेल्थ स्कोर', desc: 'यह एक समेकित ऑपरेटिंग हेल्थ इंडेक्स है जो उपलब्धता, प्लेनोग्राम अनुपालन और टैग सटीकता को एक स्कोर में जोड़ता है। बढ़ता स्कोर बेहतर शेल्फ अनुशासन, कम स्टॉक जोखिम और अधिक बिक्री विश्वसनीयता का संकेत देता है।' },
  kpi2: { ...(CONTENT.hi.tooltip?.kpi2 || {}), title: 'सक्रिय स्टॉकआउट', desc: 'यह KPI बताता है कि इस समय कितने शेल्फ स्लॉट वास्तव में खाली हैं, जहां मल्टी-फ्रेम वैलिडेशन झूठे संकेतों को हटाता है। इसे तत्काल राजस्व जोखिम मीटर की तरह पढ़ें और रिफिल प्राथमिकता तय करें।' },
  kpi3: { ...(CONTENT.hi.tooltip?.kpi3 || {}), title: 'प्लेनोग्राम अनुपालन', desc: 'यह मापता है कि वास्तविक शेल्फ प्लेसमेंट स्वीकृत प्लेनोग्राम से स्लॉट स्तर पर कितना मेल खाता है। कम मान आमतौर पर गलत प्लेसमेंट, मिसिंग फेसिंग या अनधिकृत SKU की ओर इशारा करते हैं, जो कन्वर्जन को प्रभावित करते हैं।' },
  kpi4: { ...(CONTENT.hi.tooltip?.kpi4 || {}), title: 'रिकवर किया गया राजस्व', desc: 'यह दर्शाता है कि तेज AI-संचालित अलर्ट और समय पर रिस्टॉकिंग से कितना संभावित नुकसान बचाया गया। इसे सिस्टम की व्यावसायिक प्रभावशीलता और ऑपरेशनल ROI के प्रत्यक्ष संकेतक के रूप में देखें।' },
  chart_demand: { ...(CONTENT.hi.tooltip?.chart_demand || {}), title: 'मांग पूर्वानुमान बनाम वास्तविक बिक्री', desc: 'यह ग्राफ दिखाता है कि अनुमानित मांग वास्तविक बिक्री के साथ कहां मेल खाती है और कहां अंतर उभर रहा है। बढ़ता गैप भविष्य के अंडरस्टॉक या ओवरस्टॉक का शुरुआती संकेत देता है, जिससे रीऑर्डर टाइमिंग बेहतर बनाई जा सकती है।' },
  chart_compliance: { ...(CONTENT.hi.tooltip?.chart_compliance || {}), title: 'आइल-वार अनुपालन', desc: 'यह आइल-स्तर पर निष्पादन गुणवत्ता की तुलना करता है ताकि सुधार के लिए सबसे कमजोर क्षेत्र तुरंत पहचाने जा सकें। कम बार उन क्षेत्रों को दर्शाते हैं जहां प्रक्रिया अनुशासन और शेल्फ रखरखाव पर तत्काल ध्यान चाहिए।' },
  chart_stockout: { ...(CONTENT.hi.tooltip?.chart_stockout || {}), title: 'दिन-वार स्टॉकआउट आवृत्ति', desc: 'यह सप्ताह के किन दिनों में स्टॉकआउट दबाव अधिक है, उसका पैटर्न स्पष्ट करता है। इसका उपयोग स्टाफिंग, प्री-रिस्टॉकिंग और साइकिल-काउंट प्लानिंग को पीक दिनों से पहले अनुकूलित करने के लिए करें।' },
  chart_sku: { ...(CONTENT.hi.tooltip?.chart_sku || {}), title: 'शीर्ष प्रभावित SKU', desc: 'यह चार्ट बार-बार स्टॉकआउट होने वाले SKU को रैंक करता है, जिससे क्रॉनिक समस्याएं अलग दिखती हैं। यह मिन-मैक्स सेटिंग, सप्लायर कैडेंस और शेल्फ स्पेस आवंटन जैसे मूल कारण सुधारों को प्राथमिकता देता है।' },
  chart_revenue: { ...(CONTENT.hi.tooltip?.chart_revenue || {}), title: 'राजस्व प्रभाव विभाजन', desc: 'यह कुल वित्तीय प्रभाव को recovered, lost और prevented भागों में बांटकर दिखाता है। इससे स्पष्ट होता है कि लाभ वास्तव में कहां से आया और कहां टालने योग्य नुकसान अभी भी बना हुआ है।' },
  chart_heatmap: { ...(CONTENT.hi.tooltip?.chart_heatmap || {}), title: 'स्टॉकआउट हीटमैप - आइल × घंटा', desc: 'यह बताता है कि दिन के किस समय और किस आइल में स्टॉकआउट दबाव सबसे अधिक केंद्रित है। गहरे सेल उच्च जोखिम वाले समय-विंडो दर्शाते हैं जहां पहले से रिफिल या निगरानी बढ़ाना सबसे प्रभावी रहता है।' },
  chart_latency: { ...(CONTENT.hi.tooltip?.chart_latency || {}), title: 'अलर्ट विलंब वितरण', desc: 'यह डिटेक्शन से स्टाफ नोटिफिकेशन तक लगने वाले समय का पूरा वितरण दिखाता है, केवल औसत नहीं। तेज बकेट्स में अधिक घनत्व दर्शाता है कि सिस्टम लगातार समय पर कार्रवाई सक्षम कर रहा है।' },
  chart_confidence: { ...(CONTENT.hi.tooltip?.chart_confidence || {}), title: '30 दिनों में डिटेक्शन कॉन्फिडेंस', desc: 'यह मॉडल कॉन्फिडेंस की समय-श्रृंखला ट्रेंड दिखाता है ताकि स्थिरता और सुधार दोनों को ट्रैक किया जा सके। लगातार गिरावट retraining या data drift जांच का संकेत है, जबकि स्थिर वृद्धि feedback loop की सफलता दर्शाती है।' },
});


// Additional Gujarati Features & Innovation Items
CONTENT.gu.features.items[0] = { icon: '👁️', cls: 'fi-orange', title: 'કમ્પ્યુટર વિઝન ડિટેક્શન', desc: 'YOLO-સંચાલિત શેલ્ફ વિશ્લેષણ વાસ્તવિક સમયમાં વિવિધ લાઇટિંગ, એંગલ અને અવરોધોમાં ઉત્પાદનની હાજરી, સ્ટોક સ્તર અને SKU ઓળખ શોધે છે.', chips: ['YOLO', 'FAISS SKU', 'OpenCV'], chipClasses: ['chip', 'chip', 'chip'] };
CONTENT.gu.features.items[1] = { icon: '📐', cls: 'fi-green', title: 'પ્લેનોગ્રામ પાલન', desc: 'ઇચ્છિત શેલ્ફ લેઆઉટ સામે સ્લોટ-બાય-સ્લોટ ભૌમિતિક મેચિંગ. તે સમજૂતી સાથે ગેરરીતિઓ, અનધિકૃત ઉત્પાદનો અને ખૂટતી વસ્તુઓને ઓળખે છે.', chips: ['JSON Layout', 'Row Alignment', 'High Precision'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] };
CONTENT.gu.features.items[2] = { icon: '📈', cls: 'fi-blue', title: 'માંગની આગાહી', desc: 'WMAPE ટ્રેકિંગ સાથે SKU માંગની આગાહી કરવા માટે વેચાણ, પ્રમોશન, હવામાન અને સ્થાનિક ઇવેન્ટ્સ પર પ્રશિક્ષિત પ્રોફેટ + લાઇટજીબીએમ સમય-શ્રેણી મોડેલિંગ.', chips: ['Prophet', 'LightGBM', 'WMAPE'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] };
CONTENT.gu.features.items[3] = { icon: '🚨', cls: 'fi-red', title: 'રીઅલ-ટાઇમ એલર્ટ સિસ્ટમ', desc: 'આવક-જાગૃત પ્રાધાન્યતા સાથે ઍલર્ટ્સ. તે સ્ટાફને ડેશબોર્ડ, મોબાઇલ અને ઇમેઇલ પર મિનિટોમાં સૂચિત કરે છે.', chips: ['Redis Streams', '<5 min SLA'], chipClasses: ['chip', 'chip'] };
CONTENT.gu.features.items[4] = { icon: '⚡', cls: 'fi-yellow', title: 'સ્ટોકઆઉટની આગાહી', desc: 'માંગની આગાહી સાથે વર્તમાન શેલ્ફ સ્થિતિને જોડીને સિસ્ટમ સ્ટોક ક્યારે સમાપ્ત થશે તેની આગાહી કરે છે.', chips: ['Proactive', 'Revenue-Aware'], chipClasses: ['chip chip-yellow', 'chip chip-yellow'] };
CONTENT.gu.features.items[5] = { icon: '🔮', cls: 'fi-purple', title: 'સિનેરિયો સિમ્યુલેશન', desc: 'જો SKU ફરીથી સ્ટોક કરવામાં ન આવે તો સંભવિત નુકસાનનો અંદાજ લગાવવા માટે મેનેજરો માટે વોટ-ઇફ એન્જિન.', chips: ['What-If', 'Unique Feature'], chipClasses: ['chip chip-purple', 'chip chip-purple'] };

CONTENT.gu.innovation.items[0] = { num: '01', title: 'પ્રતિક્રિયાત્મક નહીં, અનુમાનિત', desc: 'સ્ટોકઆઉટ પછી ફક્ત જાણ કરવાને બદલે, વસ્તુઓ ક્યારે સમાપ્ત થશે તેની આગાહી કરવા માટે અમે વર્તમાન શેલ્ફ સ્થિતિ અને માંગના અંદાજોને જોડીએ છીએ.', fullWidth: false };
CONTENT.gu.innovation.items[1] = { num: '02', title: 'આવક આધારિત ચેતવણી પ્રાધાન્યતા', desc: 'દરેક ચેતવણીમાં આવતા થોડા કલાકોમાં જોખમમાં રહેલી આવકનો સમાવેશ થાય છે જેથી સ્ટાફ જાણે કે શું મહત્વનું છે.', fullWidth: false };

Object.assign(CONTENT.gu.forecasting || {}, {
  sub: 'ઐતિહાસિક POS ડેટા, હવામાન, પ્રમોશન અને બાહ્ય પરિબળો પર પ્રશિક્ષિત પ્રોફેટ + લાઇટજીબીએમ મોડેલ આપમેળે દરેક SKU દીઠ શ્રેષ્ઠ પુનઃક્રમાંકન જથ્થાની ગણતરી કરે છે.',
  metricsLabels: ['સરેરાશ ભૂલ (MAE)', 'મૂળ સ. ભૂ. (RMSE)', 'અનોખા SKUs', 'તાલીમ નમૂના'],
  metricSuffixes: [' એકમ', ' એકમ', ' SKUs', 'k પંક્તિ'],
  viewing: 'જોઈ રહ્યા છીએ',
  hoverHint: 'ઉત્પાદન દીઠ વિગતવાર વિશ્લેષણ માટે બાર પર હોવર કરો',
  noReplenishment: '✅ શેલ્ફ સ્થિતિ શ્રેષ્ઠ છે. કોઈ પુનઃપૂર્તિની જરૂર નથી.',
  legendHigh: 'ઉચ્ચ = સ્ટોક < 50% પુનઃઓર્ડર સ્તર',
  legendMedium: 'મધ્યમ = ફરીથી ઓર્ડર થ્રેશોલ્ડથી નીચે સ્ટોક'
});
CONTENT.gu.chartHints = CONTENT.gu.chartHints || {};
CONTENT.gu.chartHints.explain = 'આ ચાર્ટ સમજાવો';

Object.assign(CONTENT.gu.tooltip || {}, {
  kpi1: { ...(CONTENT.gu.tooltip?.kpi1 || {}), title: 'શેલ્ફ હેલ્થ સ્કોર', desc: 'આ એક સંકલિત ઓપરેશન હેલ્થ ઇન્ડેક્સ છે, જે ઉપલબ્ધતા, પ્લેનોગ્રામ પાલન અને ટેગ સચોટતાને એક જ સ્કોરમાં જોડે છે. વધતો સ્કોર ઉત્તમ શેલ્ફ એક્ઝિક્યુશન, ઓછું સ્ટોક જોખમ અને વધુ સ્થિર વેચાણ સૂચવે છે.' },
  kpi2: { ...(CONTENT.gu.tooltip?.kpi2 || {}), title: 'સક્રિય સ્ટોકઆઉટ્સ', desc: 'આ KPI બતાવે છે કે અત્યારે કેટલા શેલ્ફ સ્લોટ ખરેખર ખાલી છે, જ્યાં મલ્ટી-ફ્રેમ વેરિફિકેશન ખોટા એલર્ટ દૂર કરે છે. તેને તરત લેવાય તેવી રીફિલ પ્રાથમિકતા માટે રિયલ-ટાઇમ આવક જોખમ માપ તરીકે વાંચો.' },
  kpi3: { ...(CONTENT.gu.tooltip?.kpi3 || {}), title: 'પ્લેનોગ્રામ પાલન', desc: 'આ માપે છે કે વાસ્તવિક શેલ્ફ ગોઠવણ મંજૂર પ્લેનોગ્રામ સાથે સ્લોટ-સ્તરે કેટલી મેળ ખાય છે. નીચું પાલન સામાન્ય રીતે ગેરસ્થાપન, ખૂટતા ફેસિંગ્સ અથવા અનધિકૃત SKU દર્શાવે છે, જે ગ્રાહક રૂપાંતરણને અસર કરે છે.' },
  kpi4: { ...(CONTENT.gu.tooltip?.kpi4 || {}), title: 'પુનઃપ્રાપ્ત આવક', desc: 'ઝડપી AI અલર્ટ અને સમયસર રીસ્ટોકિંગથી કેટલું સંભવિત આવક નુકસાન અટક્યું તે આ KPI દર્શાવે છે. સિસ્ટમની વ્યાપારી અસર અને ઓપરેશનલ ROI માપવા માટે આ મુખ્ય સંકેતક છે.' },
  chart_demand: { ...(CONTENT.gu.tooltip?.chart_demand || {}), title: 'માંગ પૂર્વાનુમાન સામે વાસ્તવિક વેચાણ', desc: 'આ ચાર્ટ બતાવે છે કે અનુમાનિત માંગ અને વાસ્તવિક વેચાણ ક્યાં મેળ ખાય છે અને ક્યાં અંતર વધી રહ્યું છે. વધતું અંતર આવનારા અન્ડરસ્ટોક અથવા ઓવરસ્ટોકનું વહેલું સંકેત આપે છે, જેથી રી-ઓર્ડર સમય સુધારી શકાય.' },
  chart_compliance: { ...(CONTENT.gu.tooltip?.chart_compliance || {}), title: 'આઇલ પ્રમાણે પાલન', desc: 'આ આઇલ-વાઇઝ એક્ઝિક્યુશન ગુણવત્તાની સરખામણી કરે છે જેથી નબળા વિસ્તારોને ટાર્ગેટેડ રીતે સુધારી શકાય. નીચા બાર સામાન્ય રીતે સ્થાનિક પ્રક્રિયા ખામી અને સતત પ્લેસમેન્ટ ડ્રિફ્ટ બતાવે છે.' },
  chart_stockout: { ...(CONTENT.gu.tooltip?.chart_stockout || {}), title: 'દિવસવાર સ્ટોકઆઉટ આવર્તન', desc: 'આ અઠવાડિયાના કયા દિવસોમાં સ્ટોકઆઉટ દબાણ વધુ છે તે સ્પષ્ટ કરે છે. તેનો ઉપયોગ પીક દિવસો પહેલાં સ્ટાફિંગ, પ્રી-રીસ્ટોકિંગ અને ઇન્વેન્ટરી પ્લાનિંગ માટે કરો.' },
  chart_sku: { ...(CONTENT.gu.tooltip?.chart_sku || {}), title: 'ટોચના અસરગ્રસ્ત SKU', desc: 'આ ચાર્ટ વારંવાર સ્ટોકઆઉટ થતા SKUને ક્રમબદ્ધ કરે છે જેથી એકવારની ભૂલ અને chronic સમસ્યા વચ્ચે ભેદ થાય. તે મિન-મૅક્સ ટ્યુનિંગ, સપ્લાયર cadence અને શેલ્ફ સ્પેસ સુધારણા માટે પ્રાથમિકતા નક્કી કરવામાં મદદ કરે છે.' },
  chart_revenue: { ...(CONTENT.gu.tooltip?.chart_revenue || {}), title: 'આવક અસર વિભાજન', desc: 'કુલ નાણાકીય અસરને recovered, lost અને prevented ભાગોમાં વહેંચીને બતાવે છે. આથી સમજાય છે કે કયો લાભ વાસ્તવમાં પ્રાપ્ત થયો અને કઈ લીકેજ હજી સુધારવાની બાકી છે.' },
  chart_heatmap: { ...(CONTENT.gu.tooltip?.chart_heatmap || {}), title: 'સ્ટોકઆઉટ હીટમૅપ - આઇલ × કલાક', desc: 'દિવસ દરમિયાન કયા સમય અને કયા આઇલમાં સ્ટોકઆઉટ દબાણ કેન્દ્રિત થાય છે તે દૃશ્યરૂપે બતાવે છે. ગાઢ સેલ્સ એવા હાઇ-રિસ્ક સમય સૂચવે છે જ્યાં વહેલી રીફિલ અને નજીકનું મોનીટરીંગ સર્વોત્તમ અસર આપે છે.' },
  chart_latency: { ...(CONTENT.gu.tooltip?.chart_latency || {}), title: 'એલર્ટ વિલંબ વિતરણ', desc: 'આ ડિટેક્શનથી સ્ટાફ નોટિફિકેશન સુધીનો સમય વિતરણ બતાવે છે, માત્ર સરેરાશ નહીં. ઝડપી બકેટમાં વધુ ગાઢતા દર્શાવે છે કે સિસ્ટમ વિશ્વસનીય રીતે સમયસર કાર્યવાહી સુધી પહોંચાડી રહી છે.' },
  chart_confidence: { ...(CONTENT.gu.tooltip?.chart_confidence || {}), title: '30 દિવસનો ડિટેક્શન કૉન્ફિડન્સ ટ્રેન્ડ', desc: 'આ મોડેલ કૉન્ફિડન્સનું સમય સાથેનું વર્તન બતાવે છે જેથી સ્થિરતા, સુધારો અને drift ત્રણેય માપી શકાય. સતત સુધારો feedback loopની અસરકારકતા દર્શાવે છે, જ્યારે ઘટાડો retrainingની જરૂરિયાત તરફ સૂચવે છે.' },
});

// Comprehensive Gujarati overrides for primary UI sections.
Object.assign(CONTENT.gu, {
  meta: {
    ...CONTENT.en.meta,
    htmlLang: 'gu',
    title: 'SmartShelf AI | બહుభાષી રિટેઇલ ઇન્ટેલિજન્સ',
    description: 'SmartShelf AI શેલ્ફ કેમેરાને ડિટેક્શન, પાલન, પૂર્વાનુમાન અને કાર્યવાહી માટે બહુખાંડી રિટેઇલ ઇન્ટેલિજન્સમાં રૂપાંતરિત કરે છે.',
  },
  nav: {
    ...CONTENT.en.nav,
    logo: 'SmartShelf AI',
    links: {
      analysis: 'વિશ્લેષણ',
      features: 'વિશેષતાઓ',
      monitoring: 'મોનિટરિંગ',
      dashboard: 'ડેશબોર્ડ',
      forecasting: 'પૂર્વાનુમાન',
      pipeline: 'પાઇપલાઇન',
      innovation: 'નવતર',
      simulator: 'સિમ્યુલેટર',
    },
    cta: 'લાઇવ ડેમો →',
    themeToggle: 'થીમ બદલો',
  },
  hero: {
    ...CONTENT.en.hero,
    doorLabel: 'SMARTSHELF AI માં આપનું સ્વાગત છે',
    badge: 'DAIICT હેકાથોન · સ્માર્ટ રિટેઇલ ઇન્ટેલિજન્સ',
    slides: [
      'દરેક કેમેરાને આવક એન્જિન બનાવો',
      'AI આધારિત શેલ્ફ ઇન્ટેલિજન્સ',
      'વાસ્તવિક-સમય સ્ટોકઆઉટ શોધ',
      'સ્માર્ટ પ્લેનોગ્રામ પાલન',
    ],
    highlights: ['આવક એન્જિન', 'શેલ્ફ ઇન્ટેલિજન્સ', 'સ્ટોકઆઉટ શોધ', 'પ્લેનોગ્રામ પાલન'],
    subtitle: 'AI આધારિત શેલ્ફ ઇન્ટેલિજન્સ જે વેચાણમાં નુકસાન થાય તે પહેલાં સ્ટોકઆઉટ શોધે છે, પ્લેનોગ્રામ પાલન જાળવે છે અને વાસ્તવિક સમયમાં ઓટોમેટેડ રીપ્લેનિશમેન્ટ ચલાવે છે.',
    primaryCta: 'ડેશબોર્ડ જુઓ →',
    secondaryCta: 'આર્કિટેક્ચર જુઓ',
    stats: [
      { value: '90.5%', label: 'YOLO પ્રિસિઝન (Box)' },
      { value: '84.7%', label: 'YOLO રિકોલ (Box)' },
      { value: '91.2%', label: 'YOLO mAP@50 (Box)' },
      { value: '59.3%', label: 'mAP@50-95 (Box)' },
      { value: '91.22%', label: 'ResNet શ્રેષ્ઠ વેલિડેશન એક્યુરસી' },
    ],
  },
  app: {
    ...CONTENT.en.app,
    ctaTag: 'પરિવર્તન માટે તૈયાર?',
    ctaTitle: 'તમારા સ્ટોર કેમેરાને આવક ઇન્ટેલિજન્સમાં ફેરવો',
    ctaSub: 'SmartShelf AI તમારા વર્તમાન ઇન્ફ્રાસ્ટ્રક્ચરમાંથી વધુ નફો મેળવવામાં મદદ કરે છે.',
    ctaPrimary: 'ડેમો માંગો →',
    ctaSecondary: 'GitHub જુઓ',
    footerLine1: 'DAIICT Hackathon 2025 · Problem Statement 2 માટે બનેલું',
    footerLine2: 'Computer Vision + Forecasting + Revenue Intelligence',
  },
  features: {
    ...CONTENT.en.features,
    tag: 'મુખ્ય ક્ષમતાઓ',
    title: 'તમારા શેલ્ફ માટે\nજરૂરી બધું',
    sub: 'વાસ્તવિક સમયમાં કામ કરતી નવ સંકલિત ઇન્ટેલિજન્સ સ્તરો, જે શેલ્ફ કાર્યક્ષમતા અને આવક પુનઃપ્રાપ્તિ વધારવામાં મદદ કરે છે.',
  },
  monitoring: {
    ...CONTENT.en.monitoring,
    tag: 'લાઇવ ઇન્ટેલિજન્સ',
    title: 'વાસ્તવિક-સમય શેલ્ફ\nદૃશ્યતા',
    sub: 'દરેક શેલ્ફ, દરેક આઇલ અને દરેક SKU વાસ્તવિક સમયમાં ટ્રૅક થાય છે, સાથે કલર-કોડેડ પાલન અને તાત્કાલિક એલર્ટ જનરેશન.',
    training: {
      ...CONTENT.en.monitoring.training,
      show: 'ટ્રેનિંગ વિગતો બતાવો',
      hide: 'ટ્રેનિંગ વિગતો છુપાવો',
    },
    shelf: {
      ...CONTENT.en.monitoring.shelf,
      title: 'આઇલ A2 - શેલ્ફ S1 · સ્ટોર #123',
      legend: ['પૂર્ણ સ્ટોક', 'ઓછો સ્ટોક', 'સ્ટોક નથી', 'પ્લેનોગ્રામ ભંગ'],
      activeAlerts: 'સક્રિય એલર્ટ',
      labels: { full: 'પૂર્ણ', low: 'ઓછો', empty: 'ખાલી', mismatch: '⚠️' },
    },
  },
  dashboard: {
    ...CONTENT.en.dashboard,
    tag: 'એનલિટિક્સ ડેશબોર્ડ',
    title: 'શેલ્ફ ઇન્ટેલિજન્સ માટે\nકમાન્ડ સેન્ટર',
    sub: 'વિગતવાર સમજ માટે કોઈપણ ચાર્ટ અથવા KPI પર ક્લિક કરો.',
    chartHints: { explain: 'આ ચાર્ટ સમજાવો' },
  },
  pipeline: {
    ...CONTENT.en.pipeline,
    tag: 'સિસ્ટમ આર્કિટેક્ચર',
    title: 'એન્ડ-ટુ-એન્ડ AI પાઇપલાઇન',
    sub: 'કેમેરા ફીડથી લઈને વ્યવસાયિક નિર્ણય સુધીની મજબૂત 7-સ્ટેજ પાઇપલાઇન.',
  },
  innovation: {
    ...CONTENT.en.innovation,
    tag: 'અમને ખાસ શું બનાવે છે',
    title: '7 નવતર બાબતો\nજે અમને અલગ પાડે છે',
    sub: 'માત્ર જરૂરિયાતો પૂર્ણ કરવાને બદલે, આ અલગતા SmartShelf AI ને સ્પર્ધામાં આગળ ધપાવે છે.',
    techTag: 'ટેક્નોલોજી સ્ટેક',
    techTitle: 'શ્રેષ્ઠ ઓપન સોર્સ\nટેકનોલોજી પર નિર્મિત',
  },
  feedback: {
    ...CONTENT.en.feedback,
    tag: 'Self-Learning AI',
    title: 'Human-in-the-Loop\nAdaptive Intelligence',
    sub: 'સ્ટાફના સુધારા મોડેલમાં પાછા જાય છે. સમય સાથે false positives ઘટે છે અને સ્ટોર-વિશિષ્ટ એક્યુરસી સુધરે છે.',
    gaugeTitle: 'મોડેલ એક્યુરસી',
    gaugeLabel: 'હાલની ડિટેક્શન એક્યુરસી',
    historyTitle: '30 દિવસમાં એક્યુરસી સુધારો',
    reviewTitle: 'સ્ટાફ રિવ્યૂ કતાર',
    pending: 'બાકી',
    confirm: 'ખાતરી કરો',
    falsePositive: 'ખોટો પોઝિટિવ',
  },
  simulator: {
    ...CONTENT.en.simulator,
    tag: 'ઇન્ટરેક્ટિવ ટૂલ',
    title: 'What-If Scenario\nSimulator',
    sub: 'અમારા AI એન્જિન સાથે વાસ્તવિક રિટેઇલ પરિસ્થિતિઓનું સિમ્યુલેશન કરો અને વાસ્તવિક સમયમાં આવક પર અસર જુઓ.',
    useTitle: 'સિમ્યુલેટર કેવી રીતે ઉપયોગ કરવો',
    controls: {
      ...CONTENT.en.simulator.controls,
      hours: 'રીસ્ટોક સુધી કલાક',
      skus: 'પ્રભાવિત SKUs',
      price: 'પ્રતિ એકમ સરેરાશ ભાવ (₹)',
      aisle: 'આઇલ',
      day: 'અઠવાડિયાનો દિવસ',
      peak: 'પીક કલાકો',
      peakOn: 'પીક',
      peakOff: 'ઓફ-પીક',
    },
    benchmark: {
      ...CONTENT.en.simulator.benchmark,
      industry: 'ઉદ્યોગનો સરેરાશ પ્રતિસાદ',
      smartshelf: 'SmartShelf AI પ્રતિસાદ',
      faster: 'ઝડપી પ્રતિસાદ = વધુ બચત',
      risk: 'જોખમ સ્તર',
      demandSim: 'અલગ પરિસ્થિતિઓ જોવા માટે સ્લાઇડર ફેરવો',
    },
  },
  stats: {
    ...CONTENT.en.stats,
    tag: 'માપી શકાય તેવી અસર',
    title: 'રિટેલર્સ માટે\nખરેખર મહત્વના આંકડા',
    labels: [
      'સ્ટોકઆઉટથી વાર્ષિક વૈશ્વિક નુકસાન',
      'ઝડપી રીપ્લેનિશમેન્ટ પ્રતિસાદ સમય',
      'શેલ્ફ ઈમેજ પર ડિટેક્શન mAP',
      'false positive alerts માં ઘટાડો',
    ],
  },
  analysis: {
    ...CONTENT.en.analysis,
    tag: 'AI વિશ્લેષણ',
    title: 'શેલ્ફ ઈમેજ અપલોડ કરો\nઅને વિશ્લેષણ કરો',
    sub: 'શેલ્ફનો ફોટો અથવા વિડિયો અપલોડ કરો. પાઇપલાઇન પ્રોડક્ટ શોધશે, 43 કેટેગરીમાં વર્ગીકૃત કરશે અને સેકન્ડોમાં પરિણામ આપશે.',
    dropzone: {
      ...CONTENT.en.analysis.dropzone,
      empty: 'શેલ્ફ ઈમેજ અથવા વિડિયો અહીં મૂકો',
      browse: 'અથવા બ્રાઉઝ માટે ક્લિક કરો · JPEG, PNG, MP4',
      previewAlt: 'અપલોડ પૂર્વદર્શન',
    },
    controls: {
      ...CONTENT.en.analysis.controls,
      store: 'સ્ટોર',
      aisle: 'આઇલ',
      shelf: 'શેલ્ફ',
      analyzeImage: 'ઈમેજ વિશ્લેષણ કરો',
      analyzeVideo: 'વિડિયો વિશ્લેષણ કરો',
      analyzing: 'વિશ્લેષણ ચાલી રહ્યું છે...',
      compliance: 'પાલન તપાસો',
    },
    shelfPrefix: 'શેલ્ફ',
    errors: {
      analysisFailed: 'વિશ્લેષણ નિષ્ફળ થયું. બેકએન્ડ ચાલુ છે તેની ખાતરી કરો.',
      complianceFailed: 'પાલન તપાસ નિષ્ફળ ગઈ',
    },
    compliance: {
      ...CONTENT.en.analysis.compliance,
      title: 'પ્લેનોગ્રામ પાલન',
      correctPlacements: 'યોગ્ય સ્થાન',
      viewDetails: 'વિગતો જુઓ',
      hideDetails: 'વિગતો છુપાવો',
      videoSummary: 'વિડિયો વિશ્લેષણ સારાંશ',
      generatedAlerts: 'બનાવેલા એલર્ટ',
      stockLevel: 'સ્ટોક સ્તર',
      frameAnalysis: 'ફ્રેમ',
    },
  },
  floatingAlerts: [
    { title: 'સ્ટોકઆઉટ શોધાયો - આઇલ B4', sub: 'SKU2047 · ₹3,200 જોખમમાં · હમણાં જ' },
    { title: 'લો સ્ટોક ચેતવણી - આઇલ A1', sub: 'SKU1093 · 1.5 કલાકમાં ખાલી થવાનો અંદાજ' },
    { title: 'પ્લેનોગ્રામ ભંગ - C2 Row 3', sub: 'અનધિકૃત પ્રોડક્ટ મળ્યો' },
  ],
  dashboardCharts: {
    ...CONTENT.en.dashboardCharts,
    daysShort: ['સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ', 'રવિ'],
    demandLabel: 'વાસ્તવિક વેચાણ',
    forecastLabel: 'પૂર્વાનુમાન',
    complianceLabel: 'પાલન %',
    stockoutLabel: 'સ્ટોકઆઉટ ઘટનાઓ',
    latencyLabel: 'એલર્ટ સંખ્યા',
    unitsSold: 'વેચાયેલા એકમો',
    complianceTooltip: 'પાલન: ',
    heatmapTitle: 'સ્ટોકઆઉટ હીટમૅપ - આઇલ × કલાક',
    heatmapSubtitle: 'તીવ્રતા સ્ટોકઆઉટ ઘટનાઓની આવર્તન દર્શાવે છે. વિગતો માટે ક્લિક કરો.',
  },
});

// Final Gujarati pass for sections still using English defaults.
CONTENT.gu.features.items = [
  { icon: '👁️', cls: 'fi-orange', title: 'કમ્પ્યુટર વિઝન ડિટેક્શન', desc: 'YOLO આધારિત શેલ્ફ વિશ્લેષણ પ્રોડક્ટ હાજરી, સ્ટોક સ્તર અને SKU ઓળખને વાસ્તવિક સમયમાં શોધે છે.', chips: ['YOLO', 'FAISS SKU', 'OpenCV'], chipClasses: ['chip', 'chip', 'chip'] },
  { icon: '📐', cls: 'fi-green', title: 'પ્લેનોગ્રામ પાલન', desc: 'ઇચ્છિત શેલ્ફ લેઆઉટ સામે સ્લોટ પ્રમાણે ચોક્કસ મેળવણી. ગેરસ્થાપન, અનધિકૃત પ્રોડક્ટ્સ અને ખૂટતા ફેસિંગ્સ શોધે છે.', chips: ['JSON Layout', 'Row Alignment', 'High Precision'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] },
  { icon: '📈', cls: 'fi-blue', title: 'માંગનું પૂર્વાનુમાન', desc: 'Prophet + LightGBM મોડેલ વેચાણ, પ્રમોશન, હવામાન અને સ્થાનિક ઇવેન્ટ્સ આધારિત SKU માંગની આગાહી કરે છે.', chips: ['Prophet', 'LightGBM', 'WMAPE'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] },
  { icon: '🚨', cls: 'fi-red', title: 'રીઅલ-ટાઇમ એલર્ટ એન્જિન', desc: 'Redis Streams આધારિત આવક-પ્રાધાન્ય એલર્ટ સિસ્ટમ, જે મિનિટોમાં સ્ટાફ સુધી ચેતવણી પહોંચાડે છે.', chips: ['Redis Streams', '<5 min SLA'], chipClasses: ['chip', 'chip'] },
  { icon: '⚡', cls: 'fi-yellow', title: 'પ્રેડિક્ટિવ સ્ટોકઆઉટ ઇન્ટેલ', desc: 'વર્તમાન શેલ્ફ સ્થિતિ અને માંગ પૂર્વાનુમાનને જોડીને સિસ્ટમ સ્ટોક ક્યારે ખૂટશે તેનો અંદાજ આપે છે.', chips: ['Proactive', 'Revenue-Aware'], chipClasses: ['chip chip-yellow', 'chip chip-yellow'] },
  { icon: '🔮', cls: 'fi-purple', title: 'સીનેરિયો સિમ્યુલેશન', desc: 'what-if એન્જિન મેનેજરોને રીસ્ટોકમાં વિલંબ થાય તો સંભવિત આવક નુકસાનનું સિમ્યુલેશન કરવા દે છે.', chips: ['What-If', 'Unique Feature'], chipClasses: ['chip chip-purple', 'chip chip-purple'] },
  { icon: '🔊', cls: 'fi-orange', title: 'વોઇસ એલર્ટ સહાયક', desc: 'Web Speech API આધારિત અવાજ ચેતવણીઓ સ્ટોકઆઉટ અને ભંગ સૂચનાઓ બોલીને જણાવે છે.', chips: ['Speech API', 'Multilingual', 'Hands-Free'], chipClasses: ['chip', 'chip', 'chip'] },
  { icon: '🤖', cls: 'fi-blue', title: 'AI Co-Pilot ચેટબોટ', desc: 'Groq LLM આધારિત બહુભાષી સહાયક, જે ડેશબોર્ડ નેવિગેશન અને ઇન્ટેલિજન્ટ જવાબોમાં મદદ કરે છે.', chips: ['Groq LLM', 'Multilingual', 'Context-Aware'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] },
  { icon: '📧', cls: 'fi-green', title: 'SMTP ઇમેઇલ એલર્ટ્સ', desc: 'સ્ટોકઆઉટ, પ્લેનોગ્રામ ભંગ અને અનિયમિતતાઓ માટે કન્ફિગરેબલ ઇમેઇલ નોટિફિકેશન્સ મેનેજર અને સ્ટાફને મોકલે છે.', chips: ['SMTP', 'Configurable', 'Auto-Alert'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] },
];

CONTENT.gu.innovation.items = [
  { num: '01', title: 'પ્રેડિક્ટિવ સ્ટોકઆઉટ, રિએક્ટિવ નહીં', desc: 'સ્ટોક ખૂટ્યા પછી એલર્ટ કરવા કરતાં અમે શેલ્ફ સ્થિતિ અને પૂર્વાનુમાન જોડીને પહેલેથી અંદાજ કરીએ છીએ.', fullWidth: false },
  { num: '02', title: 'આવક-પ્રાધાન્ય એલર્ટિંગ', desc: 'દરેક એલર્ટમાં આગામી કલાકોમાં જોખમમાં રહેલી આવક બતાવવામાં આવે છે જેથી સ્ટાફ પહેલું મહત્વનું કામ કરે.', fullWidth: false },
  { num: '03', title: 'વોઇસ આધારિત એલર્ટ સિસ્ટમ', desc: 'Web Speech API વડે વપરાશકર્તાની ભાષામાં અવાજ ચેતવણીઓ, જેથી busy સ્ટાફ hands-free કામ કરી શકે.', fullWidth: false },
  { num: '04', title: 'Groq LLM સાથે AI Co-Pilot', desc: 'બહુભાષી ચેટબોટ રિટેઇલ પ્રશ્નોના જવાબ આપે છે, ડેશબોર્ડ નેવિગેટ કરે છે અને કોન્ટેક્સ્ટ આધારિત કાર્યવાહી ટ્રિગર કરે છે.', fullWidth: false },
  { num: '05', title: 'SMTP ઇમેઇલ એલર્ટ સિસ્ટમ', desc: 'સ્ટોકઆઉટ, પ્લેનોગ્રામ અને અનિયમિતતા ઇવેન્ટ્સ માટે UI પરથી મેનેજ થતી ઇમેઇલ નોટિફિકેશન્સ.', fullWidth: false },
  { num: '06', title: 'Self-Learning Feedback Loop', desc: 'સ્ટાફના સુધારા મોડેલમાં પાછા ફીડ થાય છે જેથી સમય સાથે false positives ઘટે છે અને એક્યુરસી વધે છે.', fullWidth: false },
  { num: '07', title: 'Scenario Simulation Engine - Unique', desc: 'what-if એન્જિન મેનેજરોને આજે રીસ્ટોક ન થાય તો અંદાજિત નુકસાન સમજવામાં મદદ કરે છે.', fullWidth: true },
];

Object.assign(CONTENT.gu.forecasting || {}, {
  tag: 'AI માંગ આયોજન',
  title: 'પ્રેડિક્ટિવ માંગ અને\nઓટોમેટેડ રીપ્લેનિશમેન્ટ',
  liveModelTitle: 'લાઇવ મોડેલ પ્રદર્શન',
  liveModelSub: 'વાસ્તવિક પ્રોડક્ટ કેટલોગ પર ટ્રેઇન્ડ',
  lastRun: 'છેલ્લું રન',
  chartTitle: 'સ્ટોક સામે સૂચિત રીસ્ટોક',
  chartSub: 'ટોચના 6 પ્રાથમિક પ્રોડક્ટ્સ · વિગત માટે બાર પર હોવર કરો',
  queueTitle: 'રીપ્લેનિશમેન્ટ કતાર',
  queueSub: 'ગણિતીય reorder points અને સૂચિત જથ્થા',
  tableHeaders: ['પ્રોડક્ટ', 'સ્ટોક', 'પૂર્વા.', 'સૂચિત', 'પ્રાથમિકતા'],
  legendHigh: 'High = Stock < 50% reorder level',
  legendMedium: 'Medium = સ્ટોક reorder threshold નીચે',
});

CONTENT.gu.dashboard.kpis = [
  { label: 'શેલ્ફ હેલ્થ સ્કોર', value: '87', unit: '%', change: '↑ +3.2% આ અઠવાડિયે' },
  { label: 'સક્રિય સ્ટોકઆઉટ્સ', value: '12', unit: '', change: '↓ ગઈકાલ કરતા -5' },
  { label: 'પ્લેનોગ્રામ પાલન', value: '92', unit: '%', change: '↑ +1.8% આ અઠવાડિયે' },
  { label: 'પુનઃપ્રાપ્ત આવક', value: '₹2.4', unit: 'L', change: '↑ +12% આ મહિને' },
];
CONTENT.gu.dashboard.charts = {
  demand: { title: 'માંગ પૂર્વાનુમાન vs વાસ્તવિક વેચાણ', sub: '7-દિવસ પૂર્વાનુમાન ચોકસાઇ (WMAPE: 8.3%)', badge: 'પૂર્વાનુમાન' },
  compliance: { title: 'આઇલ મુજબ પાલન', sub: 'પ્રતિ આઇલ પ્લેનોગ્રામ પાલન (%)', badge: 'પ્લેનોગ્રામ' },
  stockout: { title: 'સ્ટોકઆઉટ આવર્તન', sub: 'અઠવાડિયાના દિવસ મુજબ ઇવેન્ટ્સ', badge: 'દૈનિક ઇવેન્ટ્સ' },
  sku: { title: 'ટોચના અસરગ્રસ્ત SKUs', sub: 'આ અઠવાડિયાના સ્ટોકઆઉટ ઇવેન્ટ્સ', badge: 'SKU રેંક' },
  revenue: { title: 'આવક અસર', sub: 'નુકસાન vs પુનઃપ્રાપ્તિ (₹)', badge: 'આવક' },
  heatmap: { title: 'સ્ટોકઆઉટ હીટમૅપ - આઇલ × કલાક', sub: 'તીવ્રતા આવર્તન બતાવે છે. વિગતો માટે ક્લિક કરો.', badge: 'Heatmap' },
  latency: { title: 'એલર્ટ વિલંબ વિતરણ', sub: 'સૂચના સુધીનો સમય (મિનિટ)' },
  confidence: { title: 'સમય સાથે ડિટેક્શન કૉન્ફિડન્સ', sub: 'મોડેલ એક્યુરસી ટ્રેન્ડ - છેલ્લા 30 દિવસ' },
};

CONTENT.gu.dashboardCharts.daysShortAlt = ['સોમ*', 'મંગળ*', 'બુધ*', 'ગુરુ*', 'શુક્ર*', 'શનિ*'];

CONTENT.gu.feedback = {
  ...CONTENT.gu.feedback,
  pipeline: [
    { icon: '📷', label: 'AI Detection', desc: 'YOLO શેલ્ફ અનિયમિતતાઓ શોધે છે' },
    { icon: '👤', label: 'Staff Review', desc: 'સ્ટાફ ડિટેક્શનની ખાતરી કરે અથવા સુધારે' },
    { icon: '🧠', label: 'Model Update', desc: 'ફીડબેકથી adaptive model ટ્રેઇન થાય છે' },
    { icon: '📈', label: 'Accuracy ↑', desc: 'સ્ટોર-વિશિષ્ટ પ્રિસિઝન વધે છે' },
  ],
  stats: ['સ્ટાફ સુધારા', 'False Positives', 'ખાતરી કરેલ', 'નકારેલ'],
  liveDetectionBanner: 'AI વિશ્લેષણમાંથી મળ્યા — મોડેલ એક્યુરસી સુધારવા માટે નીચે રિવ્યૂ કરો',
  recentActivity: 'તાજેતરની ફીડબેક પ્રવૃત્તિ',
  yoloReviewTitle: 'YOLO ડિટેક્શન રિવ્યૂ',
  staffReviewTitle: 'સ્ટાફ રિવ્યૂ કતાર',
  confirmDetection: 'ડિટેક્શન ખાતરી કરો',
  falsePositiveBtn: 'ખોટો પોઝિટિવ',
};

CONTENT.gu.simulator.steps = [
  { num: '1', label: 'પરિસ્થિતિ પસંદ કરો', desc: 'Stockout, Planogram Violation, Seasonal Demand, અથવા Staff Response પસંદ કરો.' },
  { num: '2', label: 'પરિમાણો સમાયોજિત કરો', desc: 'કલાક, SKU અને ભાવ માટે slider ફેરવો; aisle, day અને peak પસંદ કરો.' },
  { num: '3', label: 'અસર વાંચો', desc: 'આવક નુકસાન, અસરગ્રસ્ત units અને recoverable રકમ તરત અપડેટ થાય છે.' },
  { num: '4', label: 'ઉદ્યોગ સાથે સરખામણી કરો', desc: 'SmartShelf પ્રતિસાદ સમય કેવી રીતે બચત આપે છે તે જુઓ.' },
];
CONTENT.gu.simulator.cards = [
  { icon: '📦', title: 'સ્ટોકઆઉટ અસર', desc: 'SKU ખાલી થાય ત્યારે આવકનું નુકસાન.' },
  { icon: '📐', title: 'પ્લેનોગ્રામ ભંગ', desc: 'ખોટી શેલ્ફ પ્લેસમેન્ટથી ચૂકી ગયેલું વેચાણ.' },
  { icon: '📅', title: 'મૌસમી માંગ', desc: 'ઉત્સવો અને વીકએન્ડ દરમિયાન માંગમાં વધારો.' },
  { icon: '👥', title: 'સ્ટાફ પ્રતિસાદ', desc: 'વિલંબિત કાર્યવાહીનો ખર્ચ.' },
];

// Guaranteed Gujarati end-state overrides for remaining mixed-language UI strings.
CONTENT.gu.forecasting = {
  ...(CONTENT.en.forecasting || {}),
  ...(CONTENT.gu.forecasting || {}),
  tag: 'AI માંગ આયોજન',
  title: 'પ્રેડિક્ટિવ માંગ અને\nઓટોમેટેડ રીપ્લેનિશમેન્ટ',
  sub: 'Prophet + LightGBM મોડેલ ઐતિહાસિક POS ડેટા, હવામાન, પ્રમોશન અને બાહ્ય પરિબળો આધારિત SKU દીઠ યોગ્ય રી-ઓર્ડર જથ્થો સૂચવે છે.',
  liveModelTitle: 'લાઇવ મોડેલ પ્રદર્શન',
  liveModelSub: 'વાસ્તવિક પ્રોડક્ટ કેટલોગ પર ટ્રેઇન્ડ',
  lastRun: 'છેલ્લું રન',
  chartTitle: 'સ્ટોક સામે સૂચિત રીસ્ટોક',
  chartSub: 'ટોચના 6 પ્રાથમિક પ્રોડક્ટ્સ · વિગત માટે બાર પર હોવર કરો',
  queueTitle: 'રીપ્લેનિશમેન્ટ કતાર',
  queueSub: 'ગણિતીય reorder points અને સૂચિત જથ્થા',
  tableHeaders: ['પ્રોડક્ટ', 'સ્ટોક', 'પૂર્વા.', 'સૂચિત', 'પ્રાથમિકતા'],
  itemsLabel: 'આઇટમ્સ',
};

CONTENT.gu.feedback = {
  ...(CONTENT.en.feedback || {}),
  ...(CONTENT.gu.feedback || {}),
  tag: 'સેલ્ફ-લર્નિંગ AI',
  title: 'Human-in-the-Loop\nAdaptive Intelligence',
  pipeline: [
    { icon: '📷', label: 'AI શોધ', desc: 'YOLO શેલ્ફ અનિયમિતતાઓ શોધે છે' },
    { icon: '👤', label: 'સ્ટાફ સમીક્ષા', desc: 'સ્ટાફ ડિટેક્શનની ખાતરી કરે અથવા સુધારે' },
    { icon: '🧠', label: 'મોડેલ અપડેટ', desc: 'ફીડબેકથી adaptive model ટ્રેઇન થાય છે' },
    { icon: '📈', label: 'એક્યુરસી ↑', desc: 'સ્ટોર-વિશિષ્ટ પ્રિસિઝન વધે છે' },
  ],
};

CONTENT.gu.simulator = {
  ...(CONTENT.en.simulator || {}),
  ...(CONTENT.gu.simulator || {}),
  title: 'What-If Scenario\nસિમ્યુલેટર',
  steps: [
    { num: '1', label: 'પરિસ્થિતિ પસંદ કરો', desc: 'Stockout, Planogram Violation, Seasonal Demand, અથવા Staff Response પસંદ કરો.' },
    { num: '2', label: 'પરિમાણો સમાયોજિત કરો', desc: 'કલાક, SKU અને ભાવ માટે slider ફેરવો; aisle, day અને peak પસંદ કરો.' },
    { num: '3', label: 'અસર વાંચો', desc: 'આવક નુકસાન, અસરગ્રસ્ત units અને recoverable રકમ તરત અપડેટ થાય છે.' },
    { num: '4', label: 'ઉદ્યોગ સાથે સરખામણી કરો', desc: 'SmartShelf પ્રતિસાદ સમય કેવી રીતે બચત આપે છે તે જુઓ.' },
  ],
};

CONTENT.gu.innovation = {
  ...(CONTENT.en.innovation || {}),
  ...(CONTENT.gu.innovation || {}),
  techTag: 'ટેકનોલોજી સ્ટેક',
  techTitle: 'શ્રેષ્ઠ ઓપન સોર્સ\nટેક્નોલોજી પર નિર્મિત',
};

// Guaranteed Hindi end-state overrides.
CONTENT.hi.meta = {
  ...(CONTENT.en.meta || {}),
  ...(CONTENT.hi.meta || {}),
  htmlLang: 'hi',
  title: 'SmartShelf AI | बहुभाषी रिटेल इंटेलिजेंस',
};

CONTENT.hi.nav = {
  ...(CONTENT.en.nav || {}),
  ...(CONTENT.hi.nav || {}),
  links: {
    analysis: 'विश्लेषण',
    features: 'विशेषताएँ',
    monitoring: 'मॉनिटरिंग',
    dashboard: 'डैशबोर्ड',
    forecasting: 'पूर्वानुमान',
    pipeline: 'पाइपलाइन',
    innovation: 'नवाचार',
    simulator: 'सिम्युलेटर',
  },
  themeToggle: 'थीम बदलें',
};

CONTENT.hi.hero = {
  ...(CONTENT.en.hero || {}),
  ...(CONTENT.hi.hero || {}),
  doorLabel: 'SMARTSHELF AI में आपका स्वागत है',
  badge: 'DAIICT हैकाथॉन · स्मार्ट रिटेल इंटेलिजेंस',
  slides: [
    'हर कैमरे को राजस्व इंजन बनाएं',
    'AI-संचालित शेल्फ इंटेलिजेंस',
    'रीयल-टाइम स्टॉकआउट डिटेक्शन',
    'स्मार्ट प्लेनोग्राम अनुपालन',
  ],
  highlights: ['राजस्व इंजन', 'शेल्फ इंटेलिजेंस', 'स्टॉकआउट डिटेक्शन', 'प्लेनोग्राम अनुपालन'],
  subtitle: 'AI-संचालित शेल्फ इंटेलिजेंस जो बिक्री नुकसान से पहले स्टॉकआउट पहचानता है, प्लेनोग्राम अनुपालन सुनिश्चित करता है और समय पर ऑटोमेटेड रीप्लेनिशमेंट सक्षम करता है।',
  primaryCta: 'डैशबोर्ड देखें →',
  secondaryCta: 'आर्किटेक्चर देखें',
};

CONTENT.hi.features = {
  ...(CONTENT.en.features || {}),
  ...(CONTENT.hi.features || {}),
  tag: 'मुख्य क्षमताएँ',
  title: 'आपकी शेल्फ के लिए\nज़रूरी सब कुछ',
  sub: 'रीयल-टाइम में काम करने वाली नौ एकीकृत इंटेलिजेंस लेयर्स, जो शेल्फ दक्षता और राजस्व रिकवरी बढ़ाती हैं।',
};

CONTENT.hi.analysis = {
  ...(CONTENT.en.analysis || {}),
  ...(CONTENT.hi.analysis || {}),
  tag: 'AI विश्लेषण',
  title: 'शेल्फ इमेज अपलोड करें\nऔर विश्लेषण करें',
  sub: 'शेल्फ फोटो या वीडियो अपलोड करें। पाइपलाइन उत्पाद पहचान कर 43 श्रेणियों में वर्गीकृत करेगी और सेकंडों में परिणाम देगी।',
  dropzone: {
    ...((CONTENT.en.analysis || {}).dropzone || {}),
    ...((CONTENT.hi.analysis || {}).dropzone || {}),
    empty: 'शेल्फ इमेज या वीडियो यहाँ छोड़ें',
    browse: 'या ब्राउज़ करने के लिए क्लिक करें · JPEG, PNG, MP4',
    previewAlt: 'अपलोड प्रीव्यू',
  },
  controls: {
    ...((CONTENT.en.analysis || {}).controls || {}),
    ...((CONTENT.hi.analysis || {}).controls || {}),
    store: 'स्टोर',
    aisle: 'आइल',
    shelf: 'शेल्फ',
    analyzeImage: 'इमेज विश्लेषण करें',
    analyzeVideo: 'वीडियो विश्लेषण करें',
    analyzing: 'विश्लेषण चल रहा है...',
    compliance: 'अनुपालन जांचें',
  },
};

CONTENT.hi.forecasting = {
  ...(CONTENT.en.forecasting || {}),
  ...(CONTENT.hi.forecasting || {}),
  tag: 'AI डिमांड प्लानिंग',
  title: 'प्रेडिक्टिव डिमांड और\nऑटोमेटेड रीप्लेनिशमेंट',
  liveModelTitle: 'लाइव मॉडल प्रदर्शन',
  queueTitle: 'रीप्लेनिशमेंट क्यू',
  queueSub: 'गणितीय reorder points और सुझाई गई मात्रा',
  itemsLabel: 'आइटम',
};

CONTENT.hi.feedback = {
  ...(CONTENT.en.feedback || {}),
  ...(CONTENT.hi.feedback || {}),
  tag: 'सेल्फ-लर्निंग AI',
  title: 'Human-in-the-Loop\nAdaptive Intelligence',
  pipeline: [
    { icon: '📷', label: 'AI डिटेक्शन', desc: 'YOLO शेल्फ अनियमितताएँ पहचानता है' },
    { icon: '👤', label: 'स्टाफ समीक्षा', desc: 'स्टाफ डिटेक्शन की पुष्टि या सुधार करता है' },
    { icon: '🧠', label: 'मॉडल अपडेट', desc: 'फीडबैक से adaptive मॉडल ट्रेन होता है' },
    { icon: '📈', label: 'एक्युरेसी ↑', desc: 'स्टोर-विशिष्ट प्रिसिजन बढ़ती है' },
  ],
};

CONTENT.hi.simulator = {
  ...(CONTENT.en.simulator || {}),
  ...(CONTENT.hi.simulator || {}),
  title: 'What-If Scenario\nसिम्युलेटर',
};

// Guaranteed Hindi end-state overrides for sections still using English defaults.
CONTENT.hi.features.items = [
  { icon: '👁️', cls: 'fi-orange', title: 'कंप्यूटर विज़न डिटेक्शन', desc: 'YOLO आधारित शेल्फ विश्लेषण वास्तविक समय में उत्पाद उपस्थिति, स्टॉक स्तर और SKU पहचान करता है।', chips: ['YOLO', 'FAISS SKU', 'OpenCV'], chipClasses: ['chip', 'chip', 'chip'] },
  { icon: '📐', cls: 'fi-green', title: 'प्लेनोग्राम अनुपालन', desc: 'निर्धारित शेल्फ लेआउट के विरुद्ध स्लॉट-स्तरीय मिलान। यह गलत प्लेसमेंट, अनधिकृत उत्पाद और मिसिंग फेसिंग्स को पहचानता है।', chips: ['JSON Layout', 'Row Alignment', 'High Precision'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] },
  { icon: '📈', cls: 'fi-blue', title: 'मांग पूर्वानुमान', desc: 'Prophet + LightGBM मॉडल बिक्री, प्रमोशन, मौसम और स्थानीय संकेतों के आधार पर SKU-स्तर की मांग का अनुमान लगाता है।', chips: ['Prophet', 'LightGBM', 'WMAPE'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] },
  { icon: '🚨', cls: 'fi-red', title: 'रीयल-टाइम अलर्ट इंजन', desc: 'राजस्व-प्राथमिकता आधारित अलर्ट सिस्टम जो डैशबोर्ड, मोबाइल और ईमेल चैनलों पर मिनटों में कार्रवाई सक्षम करता है।', chips: ['Redis Streams', '<5 min SLA'], chipClasses: ['chip', 'chip'] },
  { icon: '⚡', cls: 'fi-yellow', title: 'पूर्वानुमानित स्टॉकआउट इंटेलिजेंस', desc: 'वर्तमान शेल्फ स्थिति और मांग ट्रेंड को जोड़कर सिस्टम पहले से अनुमान लगाता है कि कौन सा SKU कब खत्म होगा।', chips: ['Proactive', 'Revenue-Aware'], chipClasses: ['chip chip-yellow', 'chip chip-yellow'] },
  { icon: '🔮', cls: 'fi-purple', title: 'परिदृश्य सिमुलेशन', desc: 'What-if इंजन प्रबंधकों को यह देखने देता है कि रीस्टॉक में देरी होने पर संभावित नुकसान कितना होगा।', chips: ['What-If', 'Unique Feature'], chipClasses: ['chip chip-purple', 'chip chip-purple'] },
  { icon: '🔊', cls: 'fi-orange', title: 'वॉयस अलर्ट असिस्टेंट', desc: 'Web Speech API आधारित ऑडियो अलर्ट स्टॉकआउट और भंग घटनाओं की त्वरित आवाज़ सूचना देता है।', chips: ['Speech API', 'Multilingual', 'Hands-Free'], chipClasses: ['chip', 'chip', 'chip'] },
  { icon: '🤖', cls: 'fi-blue', title: 'AI को-पायलट चैटबॉट', desc: 'Groq LLM आधारित बहुभाषी सहायक जो रिटेल प्रश्नों के उत्तर, डैशबोर्ड नेविगेशन और संदर्भित सुझाव देता है।', chips: ['Groq LLM', 'Multilingual', 'Context-Aware'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] },
  { icon: '📧', cls: 'fi-green', title: 'SMTP ईमेल अलर्ट्स', desc: 'स्टॉकआउट, प्लेनोग्राम भंग और असामान्यताओं के लिए कॉन्फ़िगरेबल ईमेल नोटिफिकेशन सीधे टीम तक पहुंचते हैं।', chips: ['SMTP', 'Configurable', 'Auto-Alert'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] },
];

CONTENT.hi.dashboard = {
  ...(CONTENT.en.dashboard || {}),
  ...(CONTENT.hi.dashboard || {}),
  tag: 'एनालिटिक्स डैशबोर्ड',
  title: 'शेल्फ इंटेलिजेंस के लिए\nकमांड सेंटर',
  sub: 'विस्तृत व्याख्या और निर्णय संकेतों के लिए किसी भी KPI या चार्ट पर क्लिक करें।',
  kpis: [
    { label: 'शेल्फ हेल्थ स्कोर', value: '87', unit: '%', change: '↑ +3.2% इस सप्ताह' },
    { label: 'सक्रिय स्टॉकआउट', value: '12', unit: '', change: '↓ कल की तुलना में -5' },
    { label: 'प्लेनोग्राम अनुपालन', value: '92', unit: '%', change: '↑ +1.8% इस सप्ताह' },
    { label: 'रिकवर किया गया राजस्व', value: '₹2.4', unit: 'L', change: '↑ +12% इस महीने' },
  ],
  charts: {
    demand: { title: 'मांग पूर्वानुमान बनाम वास्तविक बिक्री', sub: '7-दिवसीय पूर्वानुमान सटीकता (WMAPE: 8.3%)', badge: 'पूर्वानुमान' },
    compliance: { title: 'आइल-वार अनुपालन', sub: 'प्रति आइल प्लेनोग्राम पालन (%)', badge: 'प्लेनोग्राम' },
    stockout: { title: 'स्टॉकआउट आवृत्ति', sub: 'सप्ताह के दिनों के अनुसार घटनाएं', badge: 'दैनिक घटनाएं' },
    sku: { title: 'शीर्ष प्रभावित SKUs', sub: 'इस सप्ताह स्टॉकआउट घटनाएं', badge: 'SKU रैंक' },
    revenue: { title: 'राजस्व प्रभाव', sub: 'नुकसान बनाम रिकवरी (₹)', badge: 'राजस्व' },
    heatmap: { title: 'स्टॉकआउट हीटमैप - आइल × घंटे', sub: 'तीव्रता घटनाओं की आवृत्ति दिखाती है। विवरण के लिए क्लिक करें।', badge: 'हीटमैप' },
    latency: { title: 'अलर्ट विलंब वितरण', sub: 'डिटेक्शन से सूचना तक का समय (मिनट)' },
    confidence: { title: 'समय के साथ डिटेक्शन कॉन्फिडेंस', sub: 'मॉडल सटीकता ट्रेंड - पिछले 30 दिन' },
  },
  chartHints: {
    explain: 'इस चार्ट को समझाएं',
  },
};

CONTENT.hi.pipeline = {
  ...(CONTENT.en.pipeline || {}),
  ...(CONTENT.hi.pipeline || {}),
  tag: 'सिस्टम आर्किटेक्चर',
  title: 'एंड-टू-एंड AI पाइपलाइन',
  sub: 'रॉ कैमरा फीड से लेकर कार्रवाई योग्य व्यावसायिक अंतर्दृष्टि तक की एकीकृत 7-स्टेज पाइपलाइन।',
  gallery: [
    { image: '/pipeline/camera.png', text: 'कैमरा / वीडियो फीड' },
    { image: '/pipeline/preprocess.png', text: 'फ्रेम प्रीप्रोसेसिंग' },
    { image: '/pipeline/yolo.png', text: 'YOLO डिटेक्शन' },
    { image: '/pipeline/faiss.png', text: 'FAISS SKU मैचिंग' },
    { image: '/pipeline/planogram.png', text: 'प्लेनोग्राम इंजन' },
    { image: '/pipeline/forecast.png', text: 'पूर्वानुमान + अलर्ट' },
    { image: '/pipeline/dashboard.png', text: 'डैशबोर्ड + नोटिफाई' },
  ],
  tech: [
    { icon: '🐍', name: 'Python', desc: 'FastAPI · PyTorch' },
    { icon: '⚡', name: 'Redis Streams', desc: 'रीयल-टाइम अलर्टिंग' },
    { icon: '🍃', name: 'MongoDB', desc: 'NoSQL · डिटेक्शन्स' },
    { icon: '🔮', name: 'Prophet + LGB', desc: 'पूर्वानुमान इंजन' },
    { icon: '🐋', name: 'Docker Compose', desc: 'एज डिप्लॉयमेंट' },
  ],
};

CONTENT.hi.innovation = {
  ...(CONTENT.en.innovation || {}),
  ...(CONTENT.hi.innovation || {}),
  tag: 'हमें अलग क्या बनाता है',
  title: '7 नवाचार जो\nहमें अलग बनाते हैं',
  sub: 'ये विशेषताएँ SmartShelf AI को साधारण डेमो नहीं, बल्कि संचालन-तैयार रिटेल इंटेलिजेंस प्लेटफ़ॉर्म बनाती हैं।',
  items: [
    { num: '01', title: 'पूर्वानुमानित स्टॉकआउट, प्रतिक्रियाशील नहीं', desc: 'स्टॉक खत्म होने के बाद अलर्ट करने के बजाय सिस्टम पहले से अनुमान लगाता है कि कौन-सा SKU कब खत्म होगा।', fullWidth: false },
    { num: '02', title: 'राजस्व-जागरूक अलर्ट प्राथमिकता', desc: 'हर अलर्ट में निकट-कालीन राजस्व जोखिम शामिल होता है ताकि टीम पहले सबसे प्रभावशाली कार्रवाई कर सके।', fullWidth: false },
    { num: '03', title: 'वॉयस-पावर्ड अलर्ट सिस्टम', desc: 'Web Speech API के माध्यम से उपयोगकर्ता की भाषा में अलर्ट सुनाए जाते हैं, जिससे व्यस्त स्टाफ hands-free मॉनिटरिंग कर सकता है।', fullWidth: false },
    { num: '04', title: 'Groq LLM के साथ AI को-पायलट', desc: 'बहुभाषी AI सहायक रिटेल प्रश्नों का उत्तर देता है, डैशबोर्ड नेविगेट कराता है और संदर्भित निर्णय-सहायता देता है।', fullWidth: false },
    { num: '05', title: 'SMTP ईमेल अलर्ट सिस्टम', desc: 'स्टॉकआउट, प्लेनोग्राम और अनियमितता घटनाओं के लिए कॉन्फ़िगरेबल ईमेल नोटिफिकेशन सीधे UI सेटिंग्स से संचालित होते हैं।', fullWidth: false },
    { num: '06', title: 'सेल्फ-लर्निंग फीडबैक लूप', desc: 'स्टाफ सुधार मॉडल में वापस जाते हैं, जिससे समय के साथ false positives घटते हैं और स्टोर-विशिष्ट सटीकता बढ़ती है।', fullWidth: false },
    { num: '07', title: 'परिदृश्य सिमुलेशन इंजन - यूनिक', desc: 'What-if इंजन प्रबंधकों को यह सिमुलेट करने देता है कि आज रीस्टॉक टालने पर अनुमानित नुकसान कितना होगा।', fullWidth: true },
  ],
  techTag: 'टेक्नोलॉजी स्टैक',
  techTitle: 'सर्वश्रेष्ठ ओपन सोर्स\nतकनीक पर निर्मित',
  techSub: 'हर घटक को तेज प्रोटोटाइपिंग और एंटरप्राइज़ विश्वसनीयता के संतुलन के लिए चुना गया है।',
  coreTitle: 'SmartShelf',
  coreSub: 'AI Engine',
};

CONTENT.hi.feedback = {
  ...(CONTENT.en.feedback || {}),
  ...(CONTENT.hi.feedback || {}),
  tag: 'सेल्फ-लर्निंग AI',
  title: 'मानव-इन-द-लूप\nअनुकूली इंटेलिजेंस',
  sub: 'स्टाफ सुधार मॉडल में वापस जाते हैं। समय के साथ false positives घटते हैं और स्टोर-विशिष्ट सटीकता बेहतर होती है।',
};

export function getContentForLanguage(language) {
  const localized = CONTENT[language] || {};
  if (localized === CONTENT.en) return CONTENT.en;

  // Ensure partially translated locales always get full fallback coverage.
  const mergeWithFallback = (baseValue, overrideValue) => {
    if (Array.isArray(baseValue)) {
      if (!Array.isArray(overrideValue)) return baseValue;
      const maxLen = Math.max(baseValue.length, overrideValue.length);
      return Array.from({ length: maxLen }, (_, idx) => {
        const item = overrideValue[idx];
        const fallbackItem = baseValue[idx];
        if (fallbackItem && typeof fallbackItem === 'object' && item && typeof item === 'object') {
          return mergeWithFallback(fallbackItem, item);
        }
        return item ?? fallbackItem;
      });
    }

    if (baseValue && typeof baseValue === 'object') {
      const merged = { ...baseValue };
      if (!overrideValue || typeof overrideValue !== 'object') return merged;

      Object.keys(overrideValue).forEach((key) => {
        merged[key] = key in baseValue
          ? mergeWithFallback(baseValue[key], overrideValue[key])
          : overrideValue[key];
      });
      return merged;
    }

    return overrideValue ?? baseValue;
  };

  return mergeWithFallback(CONTENT.en, localized);
}

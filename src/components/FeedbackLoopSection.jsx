import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { useI18n } from '../i18n/I18nProvider.jsx';
import { submitFeedback, getFeedbackStats } from '../services/api.js';

// Simulated detection data for the feedback demo (used when no YOLO detections available)
const DEMO_DETECTIONS = [
  { id: 1, type: 'stockout', sku: 'SKU2047', aisle: 'A2', pos: 'Row 1, Pos 6', confidence: 0.87, image: '🔴', status: 'pending' },
  { id: 2, type: 'low_stock', sku: 'SKU1093', aisle: 'A1', pos: 'Row 3, Pos 2', confidence: 0.72, image: '🟡', status: 'pending' },
  { id: 3, type: 'misplaced', sku: 'SKU3012', aisle: 'B1', pos: 'Row 2, Pos 5', confidence: 0.64, image: '🟣', status: 'pending' },
  { id: 4, type: 'stockout', sku: 'SKU0881', aisle: 'C1', pos: 'Row 4, Pos 1', confidence: 0.91, image: '🔴', status: 'pending' },
  { id: 5, type: 'low_stock', sku: 'SKU4421', aisle: 'A3', pos: 'Row 1, Pos 8', confidence: 0.58, image: '🟡', status: 'pending' },
];

const ACCURACY_HISTORY = [
  { day: 'D1', value: 82.1 }, { day: 'D5', value: 84.3 }, { day: 'D10', value: 87.6 },
  { day: 'D15', value: 89.2 }, { day: 'D20', value: 91.5 }, { day: 'D25', value: 93.1 },
  { day: 'D30', value: 94.8 },
];

export default function FeedbackLoopSection({ initialDetections }) {
  const { content } = useI18n();
  const [detections, setDetections] = useState(DEMO_DETECTIONS);
  const [isLiveMode, setIsLiveMode] = useState(false);
  const [feedbackLog, setFeedbackLog] = useState([]);
  const [submittingId, setSubmittingId] = useState(null);
  const [showBanner, setShowBanner] = useState(false);

  // Sync detections from Analysis — this is the key integration point
  useEffect(() => {
    if (initialDetections && initialDetections.length > 0) {
      const mapped = initialDetections.map((a, i) => ({
        id: a.alert_id || a._id || `yolo-${i}`,
        type: a.type || 'stockout',
        sku: a.productId || a.product_name || 'Unknown',
        aisle: a.aisle || 'Unknown',
        pos: a.row !== undefined ? `Row ${a.row}, Pos ${a.position}` : 'Unknown',
        confidence: a.priority_score ? Math.min(0.99, a.priority_score / 15) : Math.random() * 0.3 + 0.6,
        image: a.type === 'stockout' ? '🔴' : (a.type === 'low_stock' ? '🟡' : '🟣'),
        status: 'pending',
        priority: a.priority || 'MEDIUM',
        message: a.message || '',
        suggestedAction: a.suggested_action || '',
        revenueImpact: a.revenue_impact || a.estimatedLoss || 0,
        fromYolo: true,  // Flag that this came from actual YOLO detection
      }));
      setDetections(mapped);
      setIsLiveMode(true);
      setShowBanner(true);
      // Auto-scroll to the feedback section
      setTimeout(() => {
        document.getElementById('feedback-loop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 500);
      // Clear banner after 5s
      setTimeout(() => setShowBanner(false), 5000);
    }
  }, [initialDetections]);

  const [accuracy, setAccuracy] = useState(82.1);
  const [falsePositives, setFalsePositives] = useState(47);
  const [totalCorrections, setTotalCorrections] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [gaugeAngle, setGaugeAngle] = useState(0);
  const sectionRef = useRef(null);
  const gaugeRef = useRef(null);
  const hasAnimated = useRef(false);

  // Fetch real feedback stats on mount
  useEffect(() => {
    getFeedbackStats('Store123').then(stats => {
      if (stats && stats.accuracy_current) {
        setAccuracy(stats.accuracy_current);
        setTotalCorrections(stats.total_corrections);
        setFalsePositives(Math.round(stats.false_positive_rate_current * 10));
      }
    }).catch(() => { /* Use defaults */ });
  }, []);

  // Pipeline step cycling — stops on step relevant to current state
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => {
        // If we have live detections and pending reviews, emphasize step 1 (Staff Review)
        if (isLiveMode && detections.some(d => d.status === 'pending')) {
          return prev === 1 ? 1 : (prev + 1) % content.feedback.pipeline.length;
        }
        return (prev + 1) % content.feedback.pipeline.length;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [content.feedback.pipeline.length, isLiveMode, detections]);

  // Animate gauge on scroll
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          let start = null;
          const step = (ts) => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setGaugeAngle(eased * (accuracy / 100) * 180);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [accuracy]);

  const handleCorrection = useCallback(async (detectionId, action) => {
    setSubmittingId(detectionId);

    // Update local state immediately for responsiveness
    setDetections(prev => prev.map(d =>
      d.id === detectionId ? { ...d, status: action } : d
    ));
    setTotalCorrections(prev => prev + 1);

    if (action === 'rejected') {
      setFalsePositives(prev => Math.max(0, prev - 1));
    }

    // Submit feedback to backend (fire-and-forget for UI responsiveness)
    const det = detections.find(d => d.id === detectionId);
    if (det) {
      try {
        const result = await submitFeedback(
          String(detectionId),
          det.sku,
          action,
          'Store123',
          det.aisle,
          ''
        );
        // Add to feedback log
        setFeedbackLog(prev => [{
          id: result.feedback_id || `fb-${Date.now()}`,
          sku: det.sku,
          action,
          time: new Date().toLocaleTimeString(),
          fromYolo: det.fromYolo || false,
        }, ...prev].slice(0, 10));
      } catch (err) {
        console.warn('[Feedback] Backend submission failed, UI updated locally:', err.message);
        // Still log locally even if backend fails
        setFeedbackLog(prev => [{
          id: `local-${Date.now()}`,
          sku: det.sku,
          action,
          time: new Date().toLocaleTimeString(),
          fromYolo: det.fromYolo || false,
        }, ...prev].slice(0, 10));
      }
    }

    // Improve accuracy based on feedback
    setAccuracy(prev => {
      const newAcc = Math.min(99.5, prev + (action === 'confirmed' ? 0.3 : 0.5));
      const targetAngle = (newAcc / 100) * 180;
      if (gaugeRef.current) {
        gsap.to({ val: gaugeAngle }, {
          val: targetAngle,
          duration: 0.8,
          ease: 'power2.out',
          onUpdate: function() {
            setGaugeAngle(this.targets()[0].val);
          }
        });
      }
      return newAcc;
    });

    // Advance pipeline to "Model Update" step when correction is made
    setActiveStep(2);
    setTimeout(() => setSubmittingId(null), 300);
  }, [gaugeAngle, detections]);

  const pendingCount = detections.filter(d => d.status === 'pending').length;
  const confirmedCount = detections.filter(d => d.status === 'confirmed').length;
  const rejectedCount = detections.filter(d => d.status === 'rejected').length;

  // When all are reviewed, advance pipeline to "Accuracy ↑" step
  useEffect(() => {
    if (detections.length > 0 && pendingCount === 0) {
      setActiveStep(3);
    }
  }, [pendingCount, detections.length]);

  return (
    <section id="feedback-loop" className="feedback-section" ref={sectionRef}>
      <div className="feedback-inner">
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>{content.feedback.tag}</div>
          <h2 className="section-title">{content.feedback.title.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>{content.feedback.sub}</p>
        </div>

        {/* Live Detection Banner — shows when YOLO results arrive */}
        {showBanner && isLiveMode && (
          <div className="feedback-live-banner reveal" style={{ transitionDelay: '0.05s' }}>
            <div className="feedback-live-pulse" />
            <span className="feedback-live-text">
              🎯 <strong>{detections.length} YOLO Detection{detections.length > 1 ? 's' : ''}</strong> {content.feedback.liveDetectionBanner || 'received from AI Analysis — Review below to improve model accuracy'}
            </span>
          </div>
        )}

        {/* Pipeline Visualization */}
        <div className="feedback-pipeline reveal" style={{ transitionDelay: '0.1s' }}>
          {content.feedback.pipeline.map((step, i) => (
            <div key={i} className="feedback-pipeline-wrapper">
              <div className={`feedback-pipeline-step ${activeStep === i ? 'active' : ''} ${
                i === 0 && isLiveMode ? 'completed' : ''
              } ${i === 1 && isLiveMode && pendingCount > 0 ? 'needs-action' : ''}`}>
                <div className="feedback-pipeline-icon">{step.icon}</div>
                <div className="feedback-pipeline-label">{step.label}</div>
                <div className="feedback-pipeline-desc">{step.desc}</div>
                {activeStep === i && <div className="feedback-pipeline-pulse" />}
                {/* Completion indicator */}
                {i === 0 && isLiveMode && (
                  <div className="feedback-step-badge completed-badge">{content.feedback.doneBadge || '✓ Done'}</div>
                )}
                {i === 1 && isLiveMode && pendingCount > 0 && (
                  <div className="feedback-step-badge action-badge">{pendingCount} {content.feedback.toReview || 'to review'}</div>
                )}
                {i === 1 && isLiveMode && pendingCount === 0 && detections.length > 0 && (
                  <div className="feedback-step-badge completed-badge">{content.feedback.reviewedBadge || '✓ Reviewed'}</div>
                )}
              </div>
              {i < content.feedback.pipeline.length - 1 && (
                <div className={`feedback-pipeline-arrow ${
                  (isLiveMode && i === 0) || activeStep > i ? 'active' : ''
                }`}>
                  <svg width="40" height="12" viewBox="0 0 40 12">
                    <path d="M0,6 L32,6 M28,1 L34,6 L28,11" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="feedback-content">
          {/* Left: Accuracy Dashboard */}
          <div className="feedback-metrics reveal" style={{ transitionDelay: '0.2s' }}>
            {/* Accuracy Gauge */}
            <div className="feedback-gauge-card">
              <div className="feedback-gauge-title">{content.feedback.gaugeTitle}</div>
              <div className="feedback-gauge-container" ref={gaugeRef}>
                <svg viewBox="0 0 200 120" className="feedback-gauge-svg">
                  {/* Background arc */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  {/* Colored arc */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="url(#gaugeGradient)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${(gaugeAngle / 180) * 251.3} 251.3`}
                  />
                  {/* Needle */}
                  <line
                    x1="100" y1="100"
                    x2={100 + 65 * Math.cos((Math.PI * (180 - gaugeAngle)) / 180)}
                    y2={100 - 65 * Math.sin((Math.PI * (180 - gaugeAngle)) / 180)}
                    stroke="var(--accent)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="100" cy="100" r="4" fill="var(--accent)" />
                  <defs>
                    <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF4757" />
                      <stop offset="40%" stopColor="#FFD700" />
                      <stop offset="100%" stopColor="#00D4AA" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="feedback-gauge-value">{accuracy.toFixed(1)}%</div>
                <div className="feedback-gauge-label">{content.feedback.gaugeLabel}</div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="feedback-stats-grid">
              <div className="feedback-stat-card">
                <div className="feedback-stat-value" style={{ color: 'var(--green)' }}>{totalCorrections}</div>
                <div className="feedback-stat-label">{content.feedback.stats[0]}</div>
              </div>
              <div className="feedback-stat-card">
                <div className="feedback-stat-value" style={{ color: 'var(--red)' }}>{falsePositives}</div>
                <div className="feedback-stat-label">{content.feedback.stats[1]}</div>
              </div>
              <div className="feedback-stat-card">
                <div className="feedback-stat-value" style={{ color: 'var(--blue)' }}>{confirmedCount}</div>
                <div className="feedback-stat-label">{content.feedback.stats[2]}</div>
              </div>
              <div className="feedback-stat-card">
                <div className="feedback-stat-value" style={{ color: 'var(--yellow)' }}>{rejectedCount}</div>
                <div className="feedback-stat-label">{content.feedback.stats[3]}</div>
              </div>
            </div>

            {/* Feedback Activity Log */}
            {feedbackLog.length > 0 && (
              <div className="feedback-activity-card">
                <div className="feedback-activity-title">{content.feedback.recentActivity || '📋 Recent Feedback Activity'}</div>
                <div className="feedback-activity-list">
                  {feedbackLog.map(log => (
                    <div key={log.id} className={`feedback-activity-item ${log.action}`}>
                      <span className="feedback-activity-icon">
                        {log.action === 'confirmed' ? '✓' : '✗'}
                      </span>
                      <span className="feedback-activity-sku">{log.sku}</span>
                      <span className={`feedback-activity-action ${log.action}`}>
                        {log.action === 'confirmed' ? (content.feedback.confirmedWord || 'Confirmed') : (content.feedback.rejectedWord || 'Rejected')}
                      </span>
                      {log.fromYolo && (
                        <span className="feedback-activity-yolo">YOLO</span>
                      )}
                      <span className="feedback-activity-time">{log.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Accuracy History Mini Chart */}
            <div className="feedback-history-card">
              <div className="feedback-history-title">{content.feedback.historyTitle}</div>
              <div className="feedback-history-chart">
                {ACCURACY_HISTORY.map((point, i) => (
                  <div key={i} className="feedback-history-bar-wrap">
                    <div
                      className="feedback-history-bar"
                      style={{
                        height: `${((point.value - 75) / 25) * 100}%`,
                        background: `linear-gradient(180deg, var(--green), rgba(0,212,170,0.3))`,
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                    <div className="feedback-history-label">{point.day}</div>
                    <div className="feedback-history-value">{point.value}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Detection Review Cards */}
          <div className="feedback-review reveal" style={{ transitionDelay: '0.3s' }}>
            <div className="feedback-review-header">
              <div className="feedback-review-title">
                {isLiveMode ? (content.feedback.yoloReviewTitle || '🎯 YOLO Detection Review') : (content.feedback.staffReviewTitle || '📋 Staff Review Queue')}
              </div>
              <div className="feedback-review-count">
                {isLiveMode && (
                  <span className="feedback-yolo-badge">
                    <span className="feedback-yolo-dot" /> {content.feedback.liveFromAI || 'Live from AI'}
                  </span>
                )}
                <span className="feedback-pending-badge">{pendingCount} {content.feedback.pending}</span>
              </div>
            </div>

            {/* Source indicator for YOLO detections */}
            {isLiveMode && (
              <div className="feedback-source-banner">
                <div className="feedback-source-icon">🧠</div>
                <div className="feedback-source-text">
                  <strong>{content.feedback.aiPipelineOutput || 'AI Pipeline Output'}</strong> — {content.feedback.aiPipelineDesc || 'These detections were generated by the YOLO + ResNet model. Your review feedback helps improve model accuracy for this store.'}
                </div>
              </div>
            )}

            <div className="feedback-detection-list">
              {detections.map((det) => (
                <div key={det.id} className={`feedback-detection-card ${det.status !== 'pending' ? 'resolved' : ''} ${
                  submittingId === det.id ? 'submitting' : ''
                } ${det.fromYolo ? 'from-yolo' : ''}`}>
                  <div className="feedback-det-header">
                    <span className="feedback-det-icon">{det.image}</span>
                    <div className="feedback-det-info">
                      <div className="feedback-det-sku">
                        {det.sku}
                        {det.fromYolo && <span className="feedback-det-yolo-tag">AI</span>}
                      </div>
                      <div className="feedback-det-location">{det.aisle} · {det.pos}</div>
                    </div>
                    <div className="feedback-det-conf">
                      <div className="feedback-conf-bar">
                        <div className="feedback-conf-fill" style={{
                          width: `${det.confidence * 100}%`,
                          background: det.confidence > 0.8 ? 'var(--green)' : det.confidence > 0.6 ? 'var(--yellow)' : 'var(--red)'
                        }} />
                      </div>
                      <span className="feedback-conf-text">{(det.confidence * 100).toFixed(0)}%</span>
                    </div>
                  </div>

                  {/* Show priority and revenue impact for YOLO detections */}
                  {det.fromYolo && det.priority && (
                    <div className="feedback-det-meta">
                      <span className={`feedback-priority-badge priority-${det.priority.toLowerCase()}`}>
                        {det.priority}
                      </span>
                      {det.revenueImpact > 0 && (
                        <span className="feedback-revenue-impact">
                          ₹{det.revenueImpact.toLocaleString()} {content.feedback.atRisk || 'at risk'}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Alert message from YOLO */}
                  {det.fromYolo && det.message && (
                    <div className="feedback-det-message">{det.message}</div>
                  )}

                  <div className="feedback-det-type">
                    {det.type === 'stockout' && <span className="feedback-type-badge stockout">STOCKOUT</span>}
                    {det.type === 'low_stock' && <span className="feedback-type-badge lowstock">LOW STOCK</span>}
                    {det.type === 'misplaced' && <span className="feedback-type-badge misplaced">MISPLACED</span>}
                    {det.type === 'planogram_violation' && <span className="feedback-type-badge misplaced">PLANOGRAM VIOLATION</span>}
                  </div>

                  {det.status === 'pending' ? (
                    <div className="feedback-det-actions">
                      <button
                        className="feedback-btn-confirm"
                        onClick={() => handleCorrection(det.id, 'confirmed')}
                        disabled={submittingId === det.id}
                      >
                        {submittingId === det.id ? '⏳' : '✓'} {content.feedback.confirmDetection || 'Confirm Detection'}
                      </button>
                      <button
                        className="feedback-btn-reject"
                        onClick={() => handleCorrection(det.id, 'rejected')}
                        disabled={submittingId === det.id}
                      >
                        {submittingId === det.id ? '⏳' : '✗'} {content.feedback.falsePositiveBtn || 'False Positive'}
                      </button>
                    </div>
                  ) : (
                    <div className={`feedback-det-resolved ${det.status}`}>
                      {det.status === 'confirmed' ? `✓ ${content.feedback.confirmedState}` : `✗ ${content.feedback.rejectedState}`}
                      <span className="feedback-resolved-note">
                         {det.status === 'confirmed'
                          ? (content.feedback.trainingReinforced || ' — Training data reinforced')
                          : (content.feedback.modelReduceSimilar || ' — Model will reduce similar predictions')}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Completion message when all reviewed */}
            {detections.length > 0 && pendingCount === 0 && (
              <div className="feedback-complete-banner">
                <div className="feedback-complete-icon">🎉</div>
                <div className="feedback-complete-text">
                  <strong>{content.feedback.allReviewed || 'All detections reviewed!'}</strong>
                  <br />
                  {confirmedCount} {content.feedback.confirmedWord || 'confirmed'}, {rejectedCount} {content.feedback.rejectedWord || 'rejected'} — {accuracy.toFixed(1)}%
                </div>
              </div>
            )}

            <div className="feedback-loop-note">
              <div className="feedback-loop-icon">💡</div>
              <div>{content.feedback.note}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

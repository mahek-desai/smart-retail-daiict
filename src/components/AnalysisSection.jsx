import { useState, useRef, useCallback, useEffect } from 'react';
import { detectProducts, detectVideo, checkCompliance } from '../services/api.js';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function AnalysisSection({ onNewDetections }) {
  const { content } = useI18n();
  const t = content.analysis;
  const extra = t.extra || {};

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [storeId, setStoreId] = useState('Store123');
  const [aisle, setAisle] = useState('A2');
  const [shelf, setShelf] = useState('S1');
  const [complianceResult, setComplianceResult] = useState(null);
  const [complianceLoading, setComplianceLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [violationFilter, setViolationFilter] = useState('all');
  const [showAllViolations, setShowAllViolations] = useState(false);
  const [showComplianceDetails, setShowComplianceDetails] = useState(false);
  const [selectedFrame, setSelectedFrame] = useState(null);

  const fileInputRef = useRef(null);

  const SHELF_OPTIONS_BY_AISLE = {
    A1: ['S1'],
    A2: ['S1', 'S2'],
    B1: ['S1'],
    B2: ['S2'],
    C1: ['S1'],
  };

  const shelfOptions = SHELF_OPTIONS_BY_AISLE[aisle] || ['S1'];

  useEffect(() => {
    if (!shelfOptions.includes(shelf)) {
      setShelf(shelfOptions[0]);
    }
  }, [aisle, shelf, shelfOptions]);

  const isVideo = file && file.type && file.type.startsWith('video/');

  const getFrameImageSrc = (frame) => {
    if (!frame) return '';
    if (frame.annotated_image_url) return frame.annotated_image_url;
    const raw = frame.annotated_filename || frame.imageUrl || '';
    if (!raw) return '';
    if (raw.startsWith('/results/')) return raw;
    if (/^https?:\/\//i.test(raw)) return raw;
    return `/results/${raw}`;
  };

  const handleFile = useCallback((f) => {
    if (!f) return;
    setFile(f);
    setResult(null);
    setError(null);
    setComplianceResult(null);
    if (f.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(f);
    } else if (f.type.startsWith('video/')) {
      setPreview(URL.createObjectURL(f));
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragActive(true);
  }, []);

  const handleDragLeave = useCallback(() => setDragActive(false), []);

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setComplianceResult(null);
    setViolationFilter('all');
    setShowAllViolations(false);
    setShowComplianceDetails(false);
    try {
      let res;
      if (isVideo) {
        res = await detectVideo(file, storeId, aisle, shelf, 30);
        if (res.frame_results && res.frame_results.length > 0) {
          setSelectedFrame(res.frame_results[0]);
        }
      } else {
        res = await detectProducts(file, storeId, aisle, shelf);
      }
      setResult(res);
      if (res.generated_alerts && onNewDetections) {
        onNewDetections(res.generated_alerts);
      }
    } catch (err) {
      setError(err.message || t.errors.analysisFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleComplianceCheck = async () => {
    setComplianceLoading(true);
    setComplianceResult(null);
    setViolationFilter('all');
    setShowAllViolations(false);
    setShowComplianceDetails(false);
    try {
      const res = await checkCompliance(storeId, aisle, shelf);
      setComplianceResult(res);
      if (res.generated_alerts && onNewDetections) {
        onNewDetections(res.generated_alerts);
      }
    } catch (err) {
      setError(err.message || t.errors.complianceFailed);
    } finally {
      setComplianceLoading(false);
    }
  };

  const analyzeLabel = isVideo ? (t.controls.analyzeVideo || 'Analyze Video') : (t.controls.analyzeImage || 'Analyze Image');

  return (
    <section id="analysis" className="analysis-section">
      <div className="analysis-inner">
        <div className="reveal revealed">
          <div className="section-tag">{t.tag}</div>
          <h2 className="section-title">{t.title.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}</h2>
          <p className="section-sub">{t.sub}</p>
        </div>

        <div className={`analysis-content ${isVideo && result ? 'analysis-content-video-mode' : ''}`}>
          {/* Left: Upload + Controls */}
          <div className="analysis-upload-panel reveal-left revealed">
            {/* Dropzone */}
            <div
              className={`dropzone ${dragActive ? 'dropzone-active' : ''} ${preview ? 'dropzone-has-file' : ''}`}
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                style={{ display: 'none' }}
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />
              {preview ? (
                isVideo ? (
                  <video
                    src={preview}
                    controls
                    preload="metadata"
                    className="dropzone-preview video-preview"
                    style={{ maxWidth: '100%', maxHeight: 280, borderRadius: 8 }}
                  />
                ) : (
                  <img src={preview} alt={t.dropzone.previewAlt} className="dropzone-preview" />
                )
              ) : (
                <div className="dropzone-empty">
                  <div className="dropzone-icon">📷</div>
                  <div className="dropzone-text">{t.dropzone.empty}</div>
                  <div className="dropzone-subtext">{t.dropzone.browse}</div>
                </div>
              )}
            </div>

            {/* Select controls */}
            <div className="analysis-controls">
              <div className="control-group">
                <label>{t.controls.store}</label>
                <select value={storeId} onChange={(e) => setStoreId(e.target.value)}>
                  {t.stores.map((store) => (
                    <option key={store.value} value={store.value} disabled={!store.enabled}>{store.label}</option>
                  ))}
                </select>
              </div>
              <div className="control-group">
                <label>{t.controls.aisle}</label>
                <select value={aisle} onChange={(e) => setAisle(e.target.value)}>
                  {t.aisles.map((item) => (
                    <option key={item.value} value={item.value}>{item.label}</option>
                  ))}
                </select>
              </div>
              <div className="control-group">
                <label>{t.controls.shelf}</label>
                <select value={shelf} onChange={(e) => setShelf(e.target.value)}>
                  {shelfOptions.map((shelfId) => (
                    <option key={shelfId} value={shelfId}>{`${t.shelfPrefix} ${shelfId}`}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Action buttons */}
            <div className="analysis-actions">
              <button
                className="btn-primary analysis-btn"
                onClick={handleAnalyze}
                disabled={!file || loading}
              >
                {loading ? (
                  <><span className="spinner" /> {t.controls.analyzing}</>
                ) : (
                  <>🔍 {analyzeLabel}</>
                )}
              </button>

              {result && (
                <button
                  className="btn-secondary analysis-btn"
                  onClick={handleComplianceCheck}
                  disabled={complianceLoading}
                >
                  {complianceLoading ? (
                    <><span className="spinner" /> {extra.checking || 'Checking...'}</>
                  ) : `📐 ${t.controls.compliance}`}
                </button>
              )}
            </div>

            {error && (
              <div className="analysis-error">
                <span>⚠️</span> {error}
              </div>
            )}

            {complianceResult && (
              <div className="compliance-card compliance-card-inline">
                <div className="status-header">📐 {t.compliance.title}</div>
                <div className="compliance-score-row">
                  <div className={`compliance-score score-${complianceResult.shelf_health}`}>
                    {complianceResult.compliance_score}%
                  </div>
                  <div>
                    <div className="compliance-label">{complianceResult.correct_slots}/{complianceResult.total_slots} {t.compliance.correctPlacements}</div>
                    <div className={`compliance-health health-${complianceResult.shelf_health}`}>
                      {complianceResult.shelf_health?.toUpperCase()}
                    </div>
                  </div>
                </div>

                {(() => {
                  const violations = complianceResult.violations || [];
                  if (!violations.length) return null;
                  const counts = violations.reduce((acc, v) => {
                    const key = (v.violation_type || 'other').toLowerCase();
                    acc[key] = (acc[key] || 0) + 1;
                    return acc;
                  }, {});
                  const filtered = violationFilter === 'all'
                    ? violations
                    : violations.filter(v => (v.violation_type || '').toLowerCase() === violationFilter);
                  const visible = showAllViolations ? filtered : filtered.slice(0, 6);
                  const topSummary = filtered.slice(0, 3);
                  return (
                    <>
                      <div className="violation-summary-row">
                        <button className={`violation-filter-btn ${violationFilter === 'all' ? 'active' : ''}`} onClick={() => setViolationFilter('all')} type="button">{extra.all || 'All'} ({violations.length})</button>
                        <button className={`violation-filter-btn ${violationFilter === 'misplaced' ? 'active' : ''}`} onClick={() => setViolationFilter('misplaced')} type="button">{extra.misplaced || 'Misplaced'} ({counts.misplaced || 0})</button>
                        <button className={`violation-filter-btn ${violationFilter === 'missing' ? 'active' : ''}`} onClick={() => setViolationFilter('missing')} type="button">{extra.missing || 'Missing'} ({counts.missing || 0})</button>
                        <button className={`violation-filter-btn ${violationFilter === 'unauthorized' ? 'active' : ''}`} onClick={() => setViolationFilter('unauthorized')} type="button">{extra.unauthorized || 'Unauthorized'} ({counts.unauthorized || 0})</button>
                      </div>

                      {!showComplianceDetails ? (
                        <div className="violation-mini-grid">
                          {topSummary.map((v, i) => (
                            <div key={i} className={`violation-mini vtype-${v.violation_type}`}>
                              <span className="violation-type">{v.violation_type}</span>
                              <span className="violation-mini-text">{extra.row || 'Row'} {v.row}, {extra.pos || 'Pos'} {v.position}</span>
                              <span className="violation-mini-text">{v.expected_sku ? `${extra.expected || 'Expected'}: ${v.expected_sku}` : `${extra.found || 'Found'}: ${v.detected_sku || 'Unknown'}`}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="violations-list compact-scroll">
                          {visible.map((v, i) => (
                            <div key={i} className={`violation-item vtype-${v.violation_type}`}>
                              <span className="violation-type">{v.violation_type}</span>
                              <span>{extra.row || 'Row'} {v.row}, {extra.pos || 'Pos'} {v.position}</span>
                              {v.expected_sku && <span>{extra.expected || 'Expected'}: {v.expected_sku}</span>}
                              {v.detected_sku && <span>{extra.found || 'Found'}: {v.detected_sku}</span>}
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="compliance-actions-row">
                        <button className="violations-toggle-btn" type="button" onClick={() => setShowComplianceDetails(v => !v)}>
                          {showComplianceDetails ? (t.compliance.hideDetails || 'Hide details') : (t.compliance.viewDetails || 'View details')}
                        </button>
                        {showComplianceDetails && filtered.length > 6 && (
                          <button className="violations-toggle-btn" type="button" onClick={() => setShowAllViolations(v => !v)}>
                            {showAllViolations ? (extra.showLess || 'Show less') : `${extra.showMore || 'Show'} ${filtered.length - 6}`}
                          </button>
                        )}
                      </div>

                      {showComplianceDetails && !filtered.length && (
                        <div className="violations-empty">{extra.noViolations || 'No violations in the selected filter.'}</div>
                      )}
                      {showComplianceDetails && filtered.length > 6 && showAllViolations && (
                        <div className="violations-count-note">{extra.showingAll || `Showing all ${filtered.length} items.`}</div>
                      )}
                    </>
                  );
                })()}
              </div>
            )}

            {/* Video analysis details (left side) */}
            {result && isVideo && (
              <div className="video-analysis-left-stack">
                <div className="shelf-status-card">
                  <div className="status-header">{extra.videoSummary || '📹 Video Analysis Summary'}</div>
                  <div className="status-grid">
                    <div className="status-item">
                      <div className="status-label">{extra.framesAnalyzed || 'Frames Analyzed'}</div>
                      <div className="status-value">{result.frames_analyzed}</div>
                    </div>
                    <div className="status-item">
                      <div className="status-label">{extra.totalFrames || 'Total Frames'}</div>
                      <div className="status-value">{result.total_frames}</div>
                    </div>
                    <div className="status-item">
                      <div className="status-label">{extra.fps || 'FPS'}</div>
                      <div className="status-value">{result.fps?.toFixed(1)}</div>
                    </div>
                    <div className="status-item">
                      <div className="status-label">{extra.avgProductsPerFrame || 'Avg Products / Frame'}</div>
                      <div className="status-value">{result.avg_products_per_frame}</div>
                    </div>
                  </div>
                </div>

                {result.shelf_status && (
                  <div className="shelf-status-card" style={{ marginTop: 12 }}>
                    <div className="status-header">{extra.aggregateShelfStatus || 'Aggregate Shelf Status (Best Frame)'}</div>
                    <div className="status-grid">
                      <div className="status-item">
                        <div className="status-label">{t.compliance.stockLevel || 'Stock Level'}</div>
                        <div className={`status-value stock-${result.shelf_status.stock_level}`}>
                          {result.shelf_status.stock_level?.toUpperCase()}
                        </div>
                      </div>
                      <div className="status-item">
                        <div className="status-label">{extra.coverage || 'Coverage'}</div>
                        <div className="status-value">{(result.shelf_status.coverage_ratio * 100).toFixed(1)}%</div>
                      </div>
                      <div className="status-item">
                        <div className="status-label">{extra.uniqueClasses || 'Unique Classes'}</div>
                        <div className="status-value">{result.shelf_status.unique_classes}</div>
                      </div>
                      <div className="status-item">
                        <div className="status-label">{extra.products || 'Avg Products'}</div>
                        <div className="status-value">{result.shelf_status.total_products_detected}</div>
                      </div>
                    </div>
                    {result.shelf_status.class_distribution && Object.keys(result.shelf_status.class_distribution).length > 0 && (
                      <div className="class-distribution">
                        <div className="status-label" style={{ marginBottom: 8 }}>{extra.detectedAllFrames || 'Detected Products (across all frames)'}</div>
                        <div className="class-chips">
                          {Object.entries(result.shelf_status.class_distribution).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([cls, count]) => (
                            <span key={cls} className="class-chip">{cls.replace(/-/g, ' ')} <strong>×{count}</strong></span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {result.generated_alerts && result.generated_alerts.length > 0 && (
                  <div className="generated-alerts" style={{ marginTop: 12 }}>
                    <div className="status-header">{extra.generatedAlerts || '🚨 Generated Alerts'}</div>
                    {result.generated_alerts.map((alert, idx) => (
                      <div key={idx} className={`alert-card priority-${alert.priority?.toLowerCase()}`}>
                        <div className="alert-card-priority">{alert.priority}</div>
                        <div className="alert-card-message">{alert.message}</div>
                        <div className="alert-card-action">{alert.suggested_action}</div>
                        {alert.revenue_impact > 0 && (
                          <div className="alert-card-impact">₹{alert.revenue_impact.toLocaleString()} {extra.atRisk || 'at risk'}</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Results */}
          <div className="analysis-results-panel reveal-right revealed">
            {!result && !loading && (
              <div className="results-placeholder">
                <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.3 }}>🎯</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {extra.uploadHint || 'Upload an image and click Analyze to see detection results here'}
                </div>
              </div>
            )}

            {loading && (
              <div className="results-loading">
                <div className="pulse-ring" />
                <div style={{ color: 'var(--text-secondary)', marginTop: 24 }}>
                  {extra.analyzingYolo || 'Running YOLO11 detection + ResNet50 classification...'}
                </div>
              </div>
            )}

            {result && !isVideo && (
              <div className="results-content">
                <div className="annotated-image-container" style={{ marginBottom: 24, textAlign: 'center', background: '#000', borderRadius: 12, overflow: 'hidden' }}>
                  <div className="result-header" style={{ padding: 12, background: 'rgba(255,255,255,0.05)', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <span className="result-badge">{extra.annotatedResult || 'Annotated Result'}</span>
                    <span className="result-count" style={{ float: 'right' }}>{result.total_products || result.detections?.length || 0} {extra.productsDetected || 'products detected'}</span>
                  </div>
                  {result.annotated_image_url && (
                    <img src={result.annotated_image_url} alt={extra.annotatedResult || 'Annotated shelf'} className="annotated-image" style={{ maxHeight: '420px', objectFit: 'contain', width: '100%', border: 'none', borderRadius: 0 }} />
                  )}
                </div>

                {result.shelf_status && (
                  <div className="shelf-status-card">
                    <div className="status-header">{extra.shelfStatus || 'Shelf Status'}</div>
                    <div className="status-grid">
                      <div className="status-item">
                        <div className="status-label">{t.compliance.stockLevel || 'Stock Level'}</div>
                        <div className={`status-value stock-${result.shelf_status.stock_level}`}>{result.shelf_status.stock_level?.toUpperCase()}</div>
                      </div>
                      <div className="status-item">
                        <div className="status-label">{extra.coverage || 'Coverage'}</div>
                        <div className="status-value">{(result.shelf_status.coverage_ratio * 100).toFixed(1)}%</div>
                      </div>
                      <div className="status-item">
                        <div className="status-label">{extra.products || 'Products'}</div>
                        <div className="status-value">{result.shelf_status.total_products_detected}</div>
                      </div>
                      <div className="status-item">
                        <div className="status-label">{extra.uniqueClasses || 'Unique Classes'}</div>
                        <div className="status-value">{result.shelf_status.unique_classes}</div>
                      </div>
                    </div>
                    {result.shelf_status.class_distribution && Object.keys(result.shelf_status.class_distribution).length > 0 && (
                      <div className="class-distribution">
                        <div className="status-label" style={{ marginBottom: 8 }}>{extra.detectedProducts || 'Detected Products'}</div>
                        <div className="class-chips">
                          {Object.entries(result.shelf_status.class_distribution).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([cls, count]) => (
                            <span key={cls} className="class-chip">{cls.replace(/-/g, ' ')} <strong>×{count}</strong></span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {result.generated_alerts && result.generated_alerts.length > 0 && (
                  <div className="generated-alerts">
                    <div className="status-header">{extra.generatedAlerts || '🚨 Generated Alerts'}</div>
                    {result.generated_alerts.map((alert, idx) => (
                      <div key={idx} className={`alert-card priority-${alert.priority?.toLowerCase()}`}>
                        <div className="alert-card-priority">{alert.priority}</div>
                        <div className="alert-card-message">{alert.message}</div>
                        <div className="alert-card-action">{alert.suggested_action}</div>
                        {alert.revenue_impact > 0 && (
                          <div className="alert-card-impact">₹{alert.revenue_impact.toLocaleString()} {extra.atRisk || 'at risk'}</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Video results */}
            {result && isVideo && (
              <div className="results-content">
                {result.frame_results && result.frame_results.length > 0 && (
                  <div className="frame-timeline-card" style={{ marginTop: 12, background: 'var(--glass)', border: '1px solid var(--glass-border)', padding: 24, borderRadius: 20 }}>
                    <div className="status-header" style={{ marginBottom: 12 }}>{extra.frameTimeline || '🎬 Frame Timeline'}</div>
                    <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 12 }} className="frame-timeline-scroll">
                      {result.frame_results.map((frame, idx) => (
                        <div
                          key={idx}
                          role="button"
                          onClick={() => setSelectedFrame(frame)}
                          style={{
                            minWidth: 100, padding: '12px',
                            background: selectedFrame === frame ? 'rgba(79,172,254,0.1)' : 'var(--surface)',
                            border: `1px solid ${selectedFrame === frame ? 'var(--blue)' : 'var(--border)'}`,
                            borderRadius: 12, cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
                          }}
                        >
                          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>{t.compliance.frameAnalysis || 'Frame'} {frame.frame_number}</div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{frame.timestamp_sec}s</div>
                          <div style={{ fontSize: '0.75rem', marginTop: 8, color: 'var(--text-secondary)' }}>{frame.total_products} {extra.items || 'items'}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedFrame && (
                  <div style={{ marginTop: 24 }}>
                    <div className="section-tag" style={{ marginBottom: 16 }}>{extra.frameAnalysisTitle || 'Frame'} {selectedFrame.frame_number}</div>
                    {getFrameImageSrc(selectedFrame) && (
                      <div className="annotated-image-container video-annotated-container" style={{ marginBottom: 24, textAlign: 'center', borderRadius: 12, overflow: 'hidden' }}>
                        <div className="result-header" style={{ padding: 12, background: 'rgba(255,255,255,0.05)', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                          <span className="result-badge">{extra.annotatedResult || 'Annotated Frame'}</span>
                          <span className="result-count" style={{ float: 'right' }}>{selectedFrame.total_products} {extra.productsDetected || 'products detected'}</span>
                        </div>
                        <img src={getFrameImageSrc(selectedFrame)} alt="Annotated frame" className="annotated-image" style={{ maxHeight: '72vh', objectFit: 'contain', width: '100%', border: 'none', borderRadius: 0, display: 'block', background: 'transparent' }} />
                      </div>
                    )}

                    {selectedFrame.shelf_status && (
                      <div className="shelf-status-card">
                        <div className="status-header">{extra.shelfStatus || 'Frame Shelf Status'}</div>
                        <div className="status-grid">
                          <div className="status-item">
                            <div className="status-label">{t.compliance.stockLevel || 'Stock Level'}</div>
                            <div className={`status-value stock-${selectedFrame.shelf_status.stock_level}`}>{selectedFrame.shelf_status.stock_level?.toUpperCase()}</div>
                          </div>
                          <div className="status-item">
                            <div className="status-label">{extra.coverage || 'Coverage'}</div>
                            <div className="status-value">{(selectedFrame.shelf_status.coverage_ratio * 100).toFixed(1)}%</div>
                          </div>
                          <div className="status-item">
                            <div className="status-label">{extra.products || 'Products'}</div>
                            <div className="status-value">{selectedFrame.shelf_status.total_products_detected}</div>
                          </div>
                          <div className="status-item">
                            <div className="status-label">{extra.uniqueClasses || 'Unique Classes'}</div>
                            <div className="status-value">{selectedFrame.shelf_status.unique_classes}</div>
                          </div>
                        </div>
                        {selectedFrame.shelf_status.class_distribution && Object.keys(selectedFrame.shelf_status.class_distribution).length > 0 && (
                          <div className="class-distribution">
                            <div className="status-label" style={{ marginBottom: 8 }}>{extra.detectedInFrame || 'Detected in Frame'}</div>
                            <div className="class-chips">
                              {Object.entries(selectedFrame.shelf_status.class_distribution).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([cls, count]) => (
                                <span key={cls} className="class-chip">{cls.replace(/-/g, ' ')} <strong>×{count}</strong></span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

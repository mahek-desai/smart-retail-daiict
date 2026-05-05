/**
 * SmartShelf AI — API Service Layer
 * Connects React frontend to FastAPI backend
 */

import { getApiLanguageHeaders } from '../i18n/config.js';

const API_BASE = '/api/v1';

function withLanguageHeaders(headers = {}) {
  return { ...getApiLanguageHeaders(), ...headers };
}

/**
 * Upload a shelf image for detection + classification
 * @param {File} file - Image file
 * @param {string} storeId - Store identifier
 * @param {string} aisle - Aisle identifier
 * @param {string} shelf - Shelf identifier
 * @returns {Promise<object>} Detection results with annotated image URL
 */
export async function detectProducts(file, storeId = 'Store123', aisle = 'A2', shelf = 'S1') {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('store_id', storeId);
  formData.append('aisle', aisle);
  formData.append('shelf', shelf);

  const res = await fetch(`${API_BASE}/detect`, {
    method: 'POST',
    body: formData,
    headers: withLanguageHeaders(),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Detection failed' }));
    throw new Error(err.detail || 'Detection failed');
  }
  return res.json();
}

/**
 * Upload a video for frame-by-frame analysis
 */
export async function detectVideo(file, storeId = 'Store123', aisle = 'A2', shelf = 'S1', frameInterval = 30) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('store_id', storeId);
  formData.append('aisle', aisle);
  formData.append('shelf', shelf);
  formData.append('frame_interval', frameInterval);

  const res = await fetch(`${API_BASE}/detect/video`, {
    method: 'POST',
    body: formData,
    headers: withLanguageHeaders(),
  });
  if (!res.ok) throw new Error('Video analysis failed');
  return res.json();
}

/**
 * Get dashboard summary KPIs
 */
export async function getDashboardSummary() {
  const res = await fetch(`${API_BASE}/dashboard/summary`, { headers: withLanguageHeaders() });
  if (!res.ok) throw new Error('Failed to load dashboard');
  return res.json();
}

/**
 * Get active alerts
 */
export async function getAlerts(status = 'active', limit = 50) {
  const res = await fetch(`${API_BASE}/alerts?status=${status}&limit=${limit}`, { headers: withLanguageHeaders() });
  if (!res.ok) throw new Error('Failed to load alerts');
  return res.json();
}

/**
 * Acknowledge an alert
 */
export async function acknowledgeAlert(alertId) {
  const res = await fetch(`${API_BASE}/alerts/${alertId}/acknowledge`, { method: 'POST', headers: withLanguageHeaders() });
  if (!res.ok) throw new Error('Failed to acknowledge alert');
  return res.json();
}

/**
 * Create/update planogram
 */
export async function savePlanogram(planogram) {
  const res = await fetch(`${API_BASE}/planogram`, {
    method: 'POST',
    headers: withLanguageHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(planogram),
  });
  if (!res.ok) throw new Error('Failed to save planogram');
  return res.json();
}

/**
 * Get planograms
 */
export async function getPlanograms(storeId = 'Store123', aisle = null) {
  let url = `${API_BASE}/planogram?store_id=${storeId}`;
  if (aisle) url += `&aisle=${aisle}`;
  const res = await fetch(url, { headers: withLanguageHeaders() });
  if (!res.ok) throw new Error('Failed to load planograms');
  return res.json();
}

/**
 * Run planogram compliance check
 */
export async function checkCompliance(storeId = 'Store123', aisle = 'A2', shelfId = 'S1') {
  const formData = new FormData();
  formData.append('store_id', storeId);
  formData.append('aisle', aisle);
  formData.append('shelf_id', shelfId);

  const res = await fetch(`${API_BASE}/planogram/check`, {
    method: 'POST',
    body: formData,
    headers: withLanguageHeaders(),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Compliance check failed');
  }
  return res.json();
}

/**
 * Get heatmap data
 */
export async function getHeatmapData() {
  const res = await fetch(`${API_BASE}/analytics/heatmap`, { headers: withLanguageHeaders() });
  if (!res.ok) throw new Error('Failed to load heatmap');
  return res.json();
}

/**
 * Get model evaluation metrics parsed from saved training artifacts
 */
export async function getModelEvaluationMetrics() {
  const res = await fetch(`${API_BASE}/metrics/model-evaluation`, { headers: withLanguageHeaders() });
  if (!res.ok) throw new Error('Failed to load model evaluation metrics');
  return res.json();
}

/**
 * Get product catalog
 */
export async function getProducts() {
  const res = await fetch(`${API_BASE}/products`, { headers: withLanguageHeaders() });
  if (!res.ok) throw new Error('Failed to load products');
  return res.json();
}

/**
 * Get recent detections
 */
export async function getRecentDetections(limit = 20) {
  const res = await fetch(`${API_BASE}/analytics/detections?limit=${limit}`, { headers: withLanguageHeaders() });
  if (!res.ok) throw new Error('Failed to load detections');
  return res.json();
}

/**
 * WebSocket connection for real-time alerts
 */
export function connectAlertWebSocket(onAlert) {
  const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsUrl = `${wsProtocol}//${window.location.hostname}:8000/ws/alerts`;

  let ws = null;
  let reconnectTimer = null;

  function connect() {
    try {
      ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        console.log('[WS] Connected to alert stream');
      };

      ws.onmessage = (event) => {
        try {
          const alert = JSON.parse(event.data);
          if (alert && alert.alert_id) {
            onAlert(alert);
          }
        } catch (e) {
          // ignore non-JSON messages like "pong"
        }
      };

      ws.onclose = () => {
        console.log('[WS] Disconnected, reconnecting in 5s...');
        reconnectTimer = setTimeout(connect, 5000);
      };

      ws.onerror = (err) => {
        console.log('[WS] Connection error (backend may not be running)');
        ws.close();
      };
    } catch (e) {
      console.log('[WS] Failed to connect');
      reconnectTimer = setTimeout(connect, 5000);
    }
  }

  connect();

  // Return cleanup function
  return () => {
    clearTimeout(reconnectTimer);
    if (ws) ws.close();
  };
}

/**
 * Send a message to the AI Co-Pilot
 */
export async function sendMessageToBot(message, context = {}, language = 'en') {
  const payload = {
    message,
    context
  };

  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: withLanguageHeaders({
      'Content-Type': 'application/json',
      'X-Language': language
    }),
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    let detail = '';
    try {
      const errPayload = await res.json();
      detail = errPayload?.detail || '';
    } catch {
      detail = '';
    }
    const error = new Error(detail || `Chatbot request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

/**
 * Get SMTP settings
 */
export async function getSmtpSettings(options = {}) {
  const res = await fetch(`${API_BASE}/settings/smtp`, { headers: withLanguageHeaders(), signal: options.signal });
  if (!res.ok) throw new Error('Failed to load SMTP settings');
  return res.json();
}

/**
 * Save SMTP settings
 */
export async function saveSmtpSettings(settings) {
  const res = await fetch(`${API_BASE}/settings/smtp`, {
    method: 'POST',
    headers: withLanguageHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(settings),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Failed to save SMTP settings');
  }
  return res.json();
}

/**
 * Test SMTP connection and send test email
 */
export async function testSmtpConnection(settings) {
  const res = await fetch(`${API_BASE}/settings/smtp/test`, {
    method: 'POST',
    headers: withLanguageHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(settings),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'SMTP test failed');
  }
  return res.json();
}

/**
 * Submit human feedback for a detection (confirm or reject)
 */
export async function submitFeedback(detectionId, sku, action, storeId = 'Store123', aisle = 'A2', notes = '') {
  const formData = new FormData();
  formData.append('detection_id', detectionId);
  formData.append('sku', sku);
  formData.append('action', action);
  formData.append('store_id', storeId);
  formData.append('aisle', aisle);
  formData.append('notes', notes);

  const res = await fetch(`${API_BASE}/feedback/submit`, {
    method: 'POST',
    body: formData,
    headers: withLanguageHeaders(),
  });
  if (!res.ok) throw new Error('Failed to submit feedback');
  return res.json();
}

/**
 * Get feedback statistics for the self-learning dashboard
 */
export async function getFeedbackStats(storeId = 'Store123') {
  const res = await fetch(`${API_BASE}/feedback/stats?store_id=${storeId}`, {
    headers: withLanguageHeaders(),
  });
  if (!res.ok) throw new Error('Failed to load feedback stats');
  return res.json();
}

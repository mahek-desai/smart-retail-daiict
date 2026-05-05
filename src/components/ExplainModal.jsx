import React, { useEffect, useRef } from 'react';

export default function ExplainModal({ data, onClose }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!data) return null;

  return (
    <div
      className="explain-overlay"
      ref={overlayRef}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div className="explain-modal">
        {/* Header */}
        <div className="explain-header" style={{ '--accent': data.accentColor || '#4FACFE' }}>
          <div className="explain-header-left">
            <span className="explain-icon">{data.icon}</span>
            <div>
              <div className="explain-title">{data.title}</div>
              <div className="explain-badge">{data.badge}</div>
            </div>
          </div>
          <button className="explain-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* Body */}
        <div className="explain-body">
          <p className="explain-desc">{data.description}</p>

          {data.howToRead && (
            <div className="explain-section">
              <div className="explain-section-title">📖 How to Read This Chart</div>
              <p className="explain-section-text">{data.howToRead}</p>
            </div>
          )}

          {data.keyInsights && (
            <div className="explain-section">
              <div className="explain-section-title">💡 Key Insights</div>
              <ul className="explain-bullets">
                {data.keyInsights.map((ins, i) => (
                  <li key={i}><span className="bullet-dot" style={{ background: data.accentColor || '#4FACFE' }} />{ins}</li>
                ))}
              </ul>
            </div>
          )}

          {data.axes && (
            <div className="explain-section">
              <div className="explain-section-title">📐 Axes Explained</div>
              <div className="explain-axes">
                {data.axes.map((ax, i) => (
                  <div key={i} className="explain-axis-row">
                    <span className="axis-label">{ax.label}</span>
                    <span className="axis-desc">{ax.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.actionTip && (
            <div className="explain-tip">
              <span className="tip-icon">⚡</span>
              <span>{data.actionTip}</span>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .explain-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: overlay-in 0.2s ease;
        }
        @keyframes overlay-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .explain-modal {
          background: #0d1520;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 20px;
          width: 100%;
          max-width: 540px;
          max-height: 85vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06);
          animation: modal-in 0.25s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes modal-in {
          from { opacity: 0; transform: scale(0.88) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }

        /* Header */
        .explain-header {
          padding: 20px 24px;
          background: linear-gradient(135deg, rgba(var(--accent-rgb, 79,172,254),0.12) 0%, rgba(0,0,0,0.3) 100%);
          border-bottom: 1px solid rgba(255,255,255,0.07);
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }
        .explain-header::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, var(--accent, #4FACFE), #00D4AA, #a855f7);
        }
        .explain-header-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .explain-icon {
          font-size: 2rem;
          line-height: 1;
        }
        .explain-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #e0e8ff;
          margin-bottom: 4px;
        }
        .explain-badge {
          display: inline-block;
          padding: 2px 10px;
          border-radius: 20px;
          background: rgba(79,172,254,0.15);
          border: 1px solid rgba(79,172,254,0.3);
          color: #4facfe;
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .explain-close {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          color: rgba(255,255,255,0.6);
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          font-size: 0.85rem;
          transition: all 0.15s;
          flex-shrink: 0;
        }
        .explain-close:hover {
          background: rgba(255,71,87,0.2);
          border-color: rgba(255,71,87,0.4);
          color: #ff4757;
        }

        /* Body */
        .explain-body {
          padding: 24px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.1) transparent;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .explain-desc {
          color: rgba(200,215,240,0.85);
          font-size: 0.92rem;
          line-height: 1.65;
          margin: 0;
        }
        .explain-section {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 16px 18px;
        }
        .explain-section-title {
          font-size: 0.78rem;
          font-weight: 700;
          color: rgba(200,215,240,0.55);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 10px;
        }
        .explain-section-text {
          color: rgba(200,215,240,0.8);
          font-size: 0.88rem;
          line-height: 1.6;
          margin: 0;
        }
        .explain-bullets {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .explain-bullets li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: rgba(200,215,240,0.8);
          font-size: 0.88rem;
          line-height: 1.5;
        }
        .bullet-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          margin-top: 5px;
          flex-shrink: 0;
        }
        .explain-axes {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .explain-axis-row {
          display: flex;
          align-items: baseline;
          gap: 12px;
        }
        .axis-label {
          font-size: 0.78rem;
          font-weight: 700;
          color: #4facfe;
          min-width: 60px;
          flex-shrink: 0;
        }
        .axis-desc {
          color: rgba(200,215,240,0.75);
          font-size: 0.86rem;
          line-height: 1.5;
        }
        .explain-tip {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 14px 16px;
          background: rgba(251,146,60,0.08);
          border: 1px solid rgba(251,146,60,0.2);
          border-radius: 10px;
          color: rgba(251,190,120,0.9);
          font-size: 0.87rem;
          line-height: 1.5;
        }
        .tip-icon { font-size: 1rem; flex-shrink: 0; }

        @media (max-width: 600px) {
          .explain-modal { max-width: 100%; border-radius: 16px 16px 0 0; }
          .explain-overlay { align-items: flex-end; padding: 0; }
        }
      `}</style>
    </div>
  );
}

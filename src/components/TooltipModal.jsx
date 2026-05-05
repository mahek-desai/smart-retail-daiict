import { useI18n } from '../i18n/I18nProvider.jsx';

export default function TooltipModal({ tooltipKey, onClose }) {
  const { content } = useI18n();
  if (!tooltipKey) return null;
  const d = content.tooltip[tooltipKey];
  if (!d) return null;

  return (
    <div
      className="chart-tooltip-overlay show"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="chart-tooltip-modal">
        <button className="tooltip-modal-close" onClick={onClose}>✕</button>
        <div className="tooltip-modal-icon">{d.icon}</div>
        <div className="tooltip-modal-title">{d.title}</div>
        <div className="tooltip-modal-desc">{d.desc}</div>
        <div className="tooltip-modal-meta">
          {d.meta.map((m) => (
            <div key={m.l}>
              <div className="tmm-item-label">{m.l}</div>
              <div className="tmm-item-value">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

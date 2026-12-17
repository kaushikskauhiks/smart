import { Info, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <Info size={18} style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: 2 }} />
      <p className="toast-text">{message}</p>
      <button
        type="button"
        className="toast-close"
        onClick={onClose}
        aria-label="Dismiss notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}

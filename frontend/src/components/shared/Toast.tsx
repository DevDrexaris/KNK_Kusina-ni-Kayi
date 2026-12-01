import { X } from 'lucide-react';
import { useEffect } from 'react';

export function Toast({ text, onClose }: { text: string; onClose: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onClose, 4000);
    return () => window.clearTimeout(t);
  }, [onClose]);
  return (
    <div className="toast" role="status" aria-live="polite">
      <span>{text}</span>
      <button
        type="button"
        className="toast-close touch-button"
        aria-label="Close notification"
        onClick={onClose}
      >
        <X />
      </button>
    </div>
  );
}

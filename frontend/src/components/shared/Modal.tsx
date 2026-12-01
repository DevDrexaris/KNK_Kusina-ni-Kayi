import { Check, AlertTriangle } from 'lucide-react';
import { createPortal } from 'react-dom';

export function Modal({
  title,
  message,
  danger = false,
  confirmLabel,
  onCancel,
  onConfirm,
}: {
  title: string;
  message: string;
  danger?: boolean;
  confirmLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return createPortal(
    <div className="modal-backdrop" role="presentation" onClick={onCancel}>
      <div
        className="confirm-modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`confirm-icon${danger ? ' danger' : ''}`}>
          {danger ? <AlertTriangle /> : <Check />}
        </div>
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="modal-actions">
          <button className="secondary touch-button" onClick={onCancel}>
            Cancel
          </button>
          <button
            className={`${danger ? 'danger-button' : 'primary'} touch-button`}
            onClick={onConfirm}
          >
            {confirmLabel || (danger ? 'Confirm' : 'Continue')}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

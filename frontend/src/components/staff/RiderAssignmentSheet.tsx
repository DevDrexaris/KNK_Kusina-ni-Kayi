import { Check } from 'lucide-react';
import { Modal } from '../shared/Modal';
import { Order } from '../../api';
import { Sheet } from '../shared/Sheet';
import { useState } from 'react';

export function RiderAssignmentSheet({
  order,
  riders,
  onClose,
  onAssign,
  onUnassign,
}: {
  order: Order;
  riders: Array<{ id: number; name: string }>;
  onClose: () => void;
  onAssign: (riderId: number) => Promise<void>;
  onUnassign: () => Promise<void>;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmUnassign, setConfirmUnassign] = useState(false);
  const [busy, setBusy] = useState(false);
  const available = riders.filter((r) => r.id !== order.rider_id);
  const assign = async () => {
    if (selected === null) return;
    setBusy(true);
    try {
      await onAssign(selected);
    } finally {
      setBusy(false);
    }
  };
  const unassign = async () => {
    setBusy(true);
    try {
      await onUnassign();
      setConfirmUnassign(false);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Sheet onClose={onClose}>
      <div className="rider-assignment-sheet">
        <header className="rider-sheet-header">
          <span className="eyebrow">RIDER ASSIGNMENT</span>
          <h2>Manage rider</h2>
          <div className="rider-order-reference">
            <span>Order</span>
            <strong>{order.order_number}</strong>
          </div>
          <p>Assign a different available rider or remove the current assignment.</p>
        </header>
        {order.rider_name && (
          <section className="current-rider-card">
            <div className="current-rider-heading">
              <span>Currently assigned</span>
              <span className="status status-active">Assigned</span>
            </div>
            <strong>{order.rider_name}</strong>
            <p>
              {order.rider_phone || 'No contact number'} ·{' '}
              {order.rider_availability ? 'Available' : 'Unavailable'}
            </p>
            {order.assigned_at && (
              <small>Assigned {new Date(order.assigned_at).toLocaleString()}</small>
            )}
            <button
              className="unassign-rider-button"
              disabled={busy}
              onClick={() => setConfirmUnassign(true)}
            >
              Unassign rider
            </button>
          </section>
        )}
        <section className="available-riders-section">
          <div className="rider-section-heading">
            <h3>Available riders</h3>
            <span>{available.length}</span>
          </div>
          {available.length ? (
            <div className="rider-picker">
              {available.map((r) => (
                <button
                  type="button"
                  className={`rider-card${selected === r.id ? ' selected' : ''}`}
                  key={r.id}
                  aria-pressed={selected === r.id}
                  onClick={() => setSelected(r.id)}
                >
                  <div className="avatar">{r.name[0]}</div>
                  <span>
                    <strong>{r.name}</strong>
                    <small>Available for assignment</small>
                  </span>
                  <span className="rider-select-mark">
                    {selected === r.id ? <Check /> : 'Select'}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="rider-empty-state">No other available riders right now.</div>
          )}
        </section>
        <footer className="rider-sheet-actions">
          <button className="secondary touch-button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="primary touch-button"
            disabled={selected === null || busy}
            onClick={assign}
          >
            {busy ? 'Saving…' : 'Assign selected rider'}
          </button>
        </footer>
      </div>
      {confirmUnassign && (
        <Modal
          danger
          title="Unassign this rider?"
          message={`${order.rider_name} will no longer be assigned to ${order.order_number}. The assignment will remain in delivery history.`}
          confirmLabel={busy ? 'Unassigning…' : 'Unassign rider'}
          onCancel={() => setConfirmUnassign(false)}
          onConfirm={unassign}
        />
      )}
    </Sheet>
  );
}

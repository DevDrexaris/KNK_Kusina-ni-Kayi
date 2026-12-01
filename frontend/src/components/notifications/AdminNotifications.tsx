import { Modal } from '../shared/Modal';
import { Trash2, Bell } from 'lucide-react';
import { api } from '../../api';
import { useEffect, useState } from 'react';

export function AdminNotifications() {
  const [items, setItems] = useState<
    Array<{
      id: number;
      order_number: string;
      customer_name: string;
      cancellation_reason: string;
      updated_at: string;
    }>
  >([]);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const load = () =>
    api
      .notifications()
      .then(setItems)
      .catch(() => {});
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 5000);
    return () => window.clearInterval(timer);
  }, []);
  const unread = items.filter((item) => !seen.includes(item.id)).length;
  const toggle = () => {
    if (open) {
      setClosing(true);
      window.setTimeout(() => {
        setOpen(false);
        setClosing(false);
      }, 220);
    } else setOpen(true);
  };
  const remove = async () => {
    if (deleting === null) return;
    try {
      await api.deleteNotification(deleting);
      setItems((current) => current.filter((item) => item.id !== deleting));
      setSeen((current) => current.filter((id) => id !== deleting));
      setDeleting(null);
    } catch (e) {
      setDeleting(null);
    }
  };
  return (
    <div className="admin-notifications">
      <button
        className="notification-trigger touch-button"
        aria-label={`${unread} notifications`}
        onClick={() => {
          toggle();
          if (!open) setSeen(items.map((item) => item.id));
        }}
      >
        <Bell />
        {unread > 0 && <span className="notification-badge">{unread}</span>}
      </button>
      {open && (
        <div className={`notification-panel${closing ? ' closing' : ''}`}>
          <div className="notification-header">
            <strong>Notifications</strong>
            <small>
              {items.length} cancellation alert{items.length === 1 ? '' : 's'}
            </small>
          </div>
          {items.length ? (
            items.map((item) => (
              <div className="notification-item" key={item.id}>
                <div className="notification-item-heading">
                  <strong>Order {item.order_number} cancelled</strong>
                  <button
                    className="notification-delete touch-button"
                    aria-label={`Delete notification for order ${item.order_number}`}
                    onClick={() => setDeleting(item.id)}
                  >
                    <Trash2 />
                  </button>
                </div>
                <small>
                  {item.customer_name} · {new Date(item.updated_at).toLocaleString()}
                </small>
                <p>Reason: {item.cancellation_reason}</p>
              </div>
            ))
          ) : (
            <div className="notification-empty">No recent notifications.</div>
          )}
        </div>
      )}
      {deleting !== null && (
        <Modal
          danger
          title="Delete notification"
          message="Remove this cancellation alert? The order will remain cancelled."
          confirmLabel="Delete"
          onCancel={() => setDeleting(null)}
          onConfirm={remove}
        />
      )}
    </div>
  );
}

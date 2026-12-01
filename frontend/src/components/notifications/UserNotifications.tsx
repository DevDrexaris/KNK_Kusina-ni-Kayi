import { Bell } from 'lucide-react';
import { api } from '../../api';
import { useEffect, useState } from 'react';

export function UserNotifications() {
  const [items, setItems] = useState<
    Array<{ id: number; order_number: string; status: string; updated_at: string }>
  >([]);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [seen, setSeen] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem('knk-seen-notifications') || '[]'),
  );
  const load = () =>
    api
      .userNotifications()
      .then(setItems)
      .catch(() => {});
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 3000);
    return () => window.clearInterval(timer);
  }, []);
  const key = (item: { id: number; status: string }) => `${item.id}:${item.status}`;
  const unread = items.filter((item) => !seen.includes(key(item))).length;
  const markSeen = () => {
    const keys = items.map(key);
    setSeen(keys);
    localStorage.setItem('knk-seen-notifications', JSON.stringify(keys));
  };
  const toggle = () => {
    if (open) {
      setClosing(true);
      window.setTimeout(() => {
        setOpen(false);
        setClosing(false);
      }, 220);
    } else setOpen(true);
  };
  return (
    <div className="admin-notifications">
      <button
        className="notification-trigger touch-button"
        aria-label={`${unread} order notifications`}
        onClick={() => {
          toggle();
          if (!open) markSeen();
        }}
      >
        <Bell />
        {unread > 0 && <span className="notification-badge">{unread}</span>}
      </button>
      {open && (
        <div className={`notification-panel${closing ? ' closing' : ''}`}>
          <div className="notification-header">
            <strong>Order updates</strong>
            <small>
              {items.length} active order{items.length === 1 ? '' : 's'}
            </small>
          </div>
          {items.length ? (
            items.map((item) => (
              <div className="notification-item" key={item.id}>
                <strong>
                  {item.order_number}: {item.status}
                </strong>
                <small>{new Date(item.updated_at).toLocaleString()}</small>
                <p>Your order status has been updated.</p>
              </div>
            ))
          ) : (
            <div className="notification-empty">No active order updates.</div>
          )}
        </div>
      )}
    </div>
  );
}

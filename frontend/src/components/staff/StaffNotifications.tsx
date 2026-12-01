import { PageTitle } from '../shared/PageTitle';
import { api } from '../../api';
import { peso } from '../../utils/format';
import { useEffect, useRef, useState } from 'react';

export function StaffNotifications() {
  const [items, setItems] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const known = useRef<Set<number> | null>(null);
  useEffect(() => {
    let active = true;
    const load = () =>
      api
        .staffNotifications()
        .then((next: any[]) => {
          if (!active) return;
          if (known.current) {
            const newest = next.find((n) => !known.current!.has(Number(n.id)));
            if (newest)
              setMessage(
                newest.type === 'order_cancelled'
                  ? `${newest.order_number} was cancelled.`
                  : `New order ${newest.order_number} was placed.`,
              );
          }
          known.current = new Set(next.map((n) => Number(n.id)));
          setItems(next);
        })
        .catch((e) => {
          if (active) setMessage((e as Error).message);
        });
    void load();
    const timer = window.setInterval(load, 3000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);
  return (
    <PageTitle title="Notifications" sub="New orders and cancellations appear here automatically.">
      <section className="notification-panel staff-notifications">
        {message && <p className="notice">{message}</p>}
        {items.length ? (
          items.map((n) => (
            <div className="notification-item" key={n.id}>
              <div>
                <strong>
                  {n.type === 'order_cancelled' ? 'Order cancelled' : 'New order received'}
                </strong>
                <p>
                  {n.order_number} · {n.customer_name}
                </p>
                {n.type === 'order_cancelled' && n.cancellation_reason && (
                  <small>{n.cancellation_reason}</small>
                )}
                {n.type === 'order_created' && (
                  <small>
                    {n.status} · {peso(n.total_amount)}
                  </small>
                )}
              </div>
              <time>{new Date(n.created_at).toLocaleString()}</time>
            </div>
          ))
        ) : (
          <div className="notification-empty">
            <strong>No notifications yet</strong>
            <p>
              New customer orders and cancellations will show here automatically. This page checks
              for updates every few seconds.
            </p>
          </div>
        )}
      </section>
    </PageTitle>
  );
}

import { Bell } from 'lucide-react';
import { api, Order } from '../../api';
import { useEffect, useState } from 'react';

export function RiderNotifications() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [open, setOpen] = useState(false);
  const load = () =>
    api
      .riderOrders()
      .then(setOrders)
      .catch(() => {});
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 5000);
    return () => window.clearInterval(timer);
  }, []);
  const active = orders.filter((order) => !['Delivered', 'Cancelled'].includes(order.status));
  return (
    <div className="admin-notifications">
      <button
        type="button"
        className="notification-trigger touch-button"
        aria-label={`${active.length} rider notifications`}
        onClick={() => setOpen(!open)}
      >
        <Bell />
        {active.length > 0 && <span className="notification-badge">{active.length}</span>}
      </button>
      {open && (
        <div className="notification-panel">
          <div className="notification-header">
            <strong>Delivery updates</strong>
            <small>
              {active.length} active assignment{active.length === 1 ? '' : 's'}
            </small>
          </div>
          {active.length ? (
            active.map((order) => (
              <div className="notification-item" key={order.id}>
                <strong>
                  {order.order_number}: {order.status}
                </strong>
                <small>
                  {order.customer_name} · {order.contact_number}
                </small>
                <p>{order.delivery_address}</p>
              </div>
            ))
          ) : (
            <div className="notification-empty">No active delivery assignments.</div>
          )}
        </div>
      )}
    </div>
  );
}

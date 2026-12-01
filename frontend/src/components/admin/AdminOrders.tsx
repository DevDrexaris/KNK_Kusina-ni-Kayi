import { OrderTable } from './OrderTable';
import { PageTitle } from '../shared/PageTitle';
import { Search } from 'lucide-react';
import { api, Order } from '../../api';
import { useEffect, useState } from 'react';

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [riders, setRiders] = useState<Array<{ id: number; name: string }>>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const load = () =>
    Promise.all([api.allOrders(), api.cancellationAlerts(), api.riders(), api.assignmentHistory(q)])
      .then(([o, a, r, h]) => {
        setOrders(o);
        setAlerts(a);
        setRiders(r);
        setHistory(h);
      })
      .catch(() => {});
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 3000);
    return () => window.clearInterval(timer);
  }, [q]);
  const update = async (id: number, status: string) => {
    try {
      await api.updateStatus(id, status);
      load();
    } catch (e) {
      alert((e as Error).message);
    }
  };
  const assign = async (id: number, rider_id: number) => {
    try {
      await api.assignRider(id, rider_id);
      load();
    } catch (e) {
      alert((e as Error).message);
    }
  };
  const filtered = orders.filter((o) =>
    (o.order_number + ' ' + o.customer_name).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <PageTitle title="Orders" sub="Review incoming orders and keep the kitchen moving.">
      <div className="toolbar">
        <div className="search">
          <Search />
          <input
            placeholder="Search order or customer"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </div>
      {alerts.length > 0 && (
        <div className="notice">
          Cancellation alerts: {alerts.length} recent order cancellation(s).
        </div>
      )}
      <section className="panel table-panel">
        <OrderTable orders={filtered} onStatus={update} onAssign={assign} riders={riders} />
      </section>
      <section className="panel table-panel">
        <h2>Rider assignment history</h2>
        <div className="search">
          <Search />
          <input
            placeholder="Search rider or order"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Rider</th>
                <th>Assigned by</th>
                <th>Assigned at</th>
                <th>Ended</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id}>
                  <td>{h.order_number}</td>
                  <td>
                    {h.rider_name}
                    <small>{h.rider_phone}</small>
                  </td>
                  <td>{h.assigned_by_name}</td>
                  <td>{new Date(h.assigned_at).toLocaleString()}</td>
                  <td>
                    {h.ended_at ? new Date(h.ended_at).toLocaleString() : 'Current assignment'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageTitle>
  );
}

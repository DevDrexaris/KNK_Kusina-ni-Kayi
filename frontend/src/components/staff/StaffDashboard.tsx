import { OrderTable } from '../admin/OrderTable';
import { PageTitle } from '../shared/PageTitle';
import { api } from '../../api';
import { useEffect, useState } from 'react';

export function StaffDashboard() {
  const [data, setData] = useState<any>({ counts: {}, recent: [] });
  const load = () =>
    api
      .staffDashboard()
      .then(setData)
      .catch(() => {});
  useEffect(() => {
    load();
    const t = window.setInterval(load, 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <PageTitle title="Staff dashboard" sub="Keep today's orders moving smoothly.">
      {data.available_riders === 0 && (
        <p className="notice">
          No available riders at the moment. Confirm and prepare orders, then assign an available
          rider before dispatching.
        </p>
      )}
      <div className="stats-grid">
        {['Pending', 'Preparing', 'Out for Delivery', 'Completed Today'].map((k) => (
          <div className="stat-card" key={k}>
            <span>{k}</span>
            <strong>{data.counts?.[k] || 0}</strong>
          </div>
        ))}
      </div>
      <section className="panel table-panel">
        <h2>Recent orders</h2>
        <OrderTable orders={data.recent || []} />
      </section>
    </PageTitle>
  );
}

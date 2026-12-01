import { OrderTable } from '../admin/OrderTable';
import { PageTitle } from '../shared/PageTitle';
import { Search } from 'lucide-react';
import { api, Order } from '../../api';
import { useEffect, useState } from 'react';

export function StaffHistory() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  useEffect(() => {
    api
      .staffHistory(q, status)
      .then(setOrders)
      .catch(() => {});
  }, [q, status]);
  return (
    <PageTitle title="Order history" sub="Review completed and cancelled orders.">
      <div className="history-filters">
        <label className="history-search">
          <Search />
          <input
            aria-label="Search order or customer"
            placeholder="Search order or customer"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <label className="history-status">
          <span>Filter by status</span>
          <select
            aria-label="Filter by status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All statuses</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
        </label>
      </div>
      <section className="panel table-panel">
        <OrderTable orders={orders} />
      </section>
    </PageTitle>
  );
}

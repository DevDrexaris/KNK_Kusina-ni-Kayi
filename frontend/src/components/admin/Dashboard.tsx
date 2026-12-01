import { OrderTable } from './OrderTable';
import { PageTitle } from '../shared/PageTitle';
import { UserManagement } from './UserManagement';
import { api, Order, User } from '../../api';
import { peso } from '../../utils/format';
import { randomAdminGreeting } from '../../utils/admin';
import { useEffect, useState } from 'react';

export function Dashboard({ user }: { user: User }) {
  const [greeting] = useState(randomAdminGreeting);
  const [stats, setStats] = useState<any>({});
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    Promise.all([api.stats(), api.allOrders()]).then(([s, o]) => {
      setStats(s);
      setOrders(o.slice(0, 5));
    });
  }, []);
  return (
    <PageTitle title={`${greeting} ${user.name}.`} sub="Here is the pulse of Kusina ni Kayi today.">
      <div className="stat-grid">
        {[
          ['Orders today', stats.orders_today || 0],
          ['Pending orders', stats.pending || 0],
          ['Available products', stats.products_available || 0],
          ['Sales today', peso(stats.sales_today || 0)],
        ].map(([l, v]) => (
          <div className="stat-card" key={l as string}>
            <small>{l}</small>
            <strong>{v}</strong>
          </div>
        ))}
      </div>
      <section className="panel table-panel">
        <div className="panel-title">
          <h2>Recent orders</h2>
          <a href="/admin/orders">View all</a>
        </div>
        <OrderTable orders={orders} />
      </section>
      <h2 className="section-heading">User moderation</h2>
      <UserManagement />
    </PageTitle>
  );
}

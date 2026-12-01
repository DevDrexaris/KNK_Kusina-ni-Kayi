import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api, type Order, type User } from '../../api';
import { RiderDeliveriesSection } from './RiderDeliveriesSection';
import { RiderHistorySection } from './RiderHistorySection';
import { RiderOverviewSection } from './RiderOverviewSection';

export function RiderDashboard({ user: initialUser }: { user?: User }) {
  const [user] = useState<User>(
    initialUser || { id: 0, name: 'Rider', email: '', phone: '', role: 'rider' },
  );
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState('');
  const [deliveryConfirmation, setDeliveryConfirmation] = useState<Order | null>(null);
  const [deliveryBusy, setDeliveryBusy] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;
  const isHistory = path === '/rider/history';
  const isDeliveries = path === '/rider/deliveries';
  const load = () =>
    api
      .riderOrders()
      .then(setOrders)
      .catch((e) => setMessage(e.message));
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 5000);
    return () => clearInterval(timer);
  }, []);
  const active = orders.filter((o) => !['Delivered', 'Cancelled'].includes(o.status));
  const completed = orders.filter((o) => o.status === 'Delivered');
  const today = new Date().toLocaleDateString('en-CA');
  const completedToday = completed.filter(
    (o) => (o.delivered_at || '').slice(0, 10) === today,
  ).length;
  const nextDelivery = [...active].sort((a, b) => a.created_at.localeCompare(b.created_at))[0];
  const history = orders
    .filter((o) => o.status === 'Delivered' || o.status === 'Cancelled')
    .filter((o) => o.order_number.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (b.delivered_at || b.created_at).localeCompare(a.delivered_at || a.created_at));
  const updateStatus = async (order: Order, status: string) => {
    try {
      await api.riderStatus(order.id, status);
      await load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  };
  const confirmDelivery = async () => {
    if (!deliveryConfirmation || deliveryBusy) return;
    setDeliveryBusy(true);
    setMessage('');
    try {
      await api.riderStatus(deliveryConfirmation.id, 'Delivered');
      setDeliveryConfirmation(null);
      await load();
    } catch (e) {
      setMessage((e as Error).message);
    } finally {
      setDeliveryBusy(false);
    }
  };
  const statusClass = (status: string) =>
    status === 'Delivered'
      ? 'status-active'
      : status === 'Cancelled'
        ? 'status-cancelled'
        : 'status';

  return isHistory ? (
    <RiderHistorySection
      message={message}
      query={query}
      onQueryChange={setQuery}
      history={history}
      statusClass={statusClass}
    />
  ) : isDeliveries ? (
    <RiderDeliveriesSection
      message={message}
      active={active}
      statusClass={statusClass}
      updateStatus={updateStatus}
      deliveryConfirmation={deliveryConfirmation}
      setDeliveryConfirmation={setDeliveryConfirmation}
      deliveryBusy={deliveryBusy}
      confirmDelivery={confirmDelivery}
    />
  ) : (
    <RiderOverviewSection
      user={user}
      message={message}
      activeCount={active.length}
      completedToday={completedToday}
      nextDelivery={nextDelivery}
      statusClass={statusClass}
      orders={orders}
      onViewDeliveries={() => navigate('/rider/deliveries')}
      onViewHistory={() => navigate('/rider/history')}
    />
  );
}

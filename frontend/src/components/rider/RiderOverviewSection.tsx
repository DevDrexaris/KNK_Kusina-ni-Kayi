import type { Order, User } from '../../types/api';
import { PageTitle } from '../shared/PageTitle';

export function RiderOverviewSection({
  user,
  message,
  activeCount,
  completedToday,
  nextDelivery,
  statusClass,
  orders,
  onViewDeliveries,
  onViewHistory,
}: {
  user: User;
  message: string;
  activeCount: number;
  completedToday: number;
  nextDelivery: Order | undefined;
  statusClass: (status: string) => string;
  orders: Order[];
  onViewDeliveries: () => void;
  onViewHistory: () => void;
}) {
  return (
    <PageTitle
      title={`Welcome, ${user.name.split(' ')[0]}`}
      sub="Here’s your delivery overview for today."
    >
      {message && <p className="notice">{message}</p>}
      <section className="rider-overview-stats">
        <article>
          <span>Active deliveries</span>
          <strong>{activeCount}</strong>
        </article>
        <article>
          <span>Completed today</span>
          <strong>{completedToday}</strong>
        </article>
      </section>
      <section className="rider-next-delivery">
        <div className="rider-next-heading">
          <div>
            <span className="eyebrow">UP NEXT</span>
            <h2>{nextDelivery ? nextDelivery.order_number : 'You’re all caught up'}</h2>
          </div>
          {nextDelivery && (
            <span className={`status ${statusClass(nextDelivery.status)}`}>
              {nextDelivery.status}
            </span>
          )}
        </div>
        {nextDelivery ? (
          <>
            <p className="rider-next-customer">
              {nextDelivery.customer_name} · {nextDelivery.contact_number}
            </p>
            <p className="rider-next-address">{nextDelivery.delivery_address}</p>
            <button className="primary touch-button" onClick={onViewDeliveries}>
              View delivery details
            </button>
          </>
        ) : (
          <p className="rider-next-empty">New assignments will appear in My Deliveries.</p>
        )}
      </section>
      <section className="rider-recent-activity">
        <div className="rider-section-heading">
          <h2>Recent activity</h2>
          <button className="text-button" onClick={onViewHistory}>
            View history
          </button>
        </div>
        {orders.length ? (
          [...orders]
            .sort((a, b) =>
              (b.delivered_at || b.created_at).localeCompare(a.delivered_at || a.created_at),
            )
            .slice(0, 3)
            .map((o) => (
              <div className="rider-activity-row" key={o.id}>
                <span className="rider-activity-dot" />
                <div>
                  <strong>{o.order_number}</strong>
                  <small>
                    {o.status} · {new Date(o.delivered_at || o.created_at).toLocaleString()}
                  </small>
                </div>
              </div>
            ))
        ) : (
          <p className="rider-next-empty">Your delivery activity will appear here.</p>
        )}
      </section>
    </PageTitle>
  );
}

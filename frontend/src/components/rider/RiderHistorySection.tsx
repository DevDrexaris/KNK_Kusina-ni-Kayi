import type { Order } from '../../types/api';
import { Empty } from '../shared/Empty';
import { PageTitle } from '../shared/PageTitle';
import { Search } from 'lucide-react';

export function RiderHistorySection({
  message,
  query,
  onQueryChange,
  history,
  statusClass,
}: {
  message: string;
  query: string;
  onQueryChange: (query: string) => void;
  history: Order[];
  statusClass: (status: string) => string;
}) {
  return (
    <PageTitle title="Delivery history" sub="Completed and cancelled deliveries assigned to you.">
      {message && <p className="notice">{message}</p>}
      <section className="rider-history-tools">
        <label className="search">
          <Search />
          <input
            aria-label="Search order number"
            placeholder="Search order number"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </label>
      </section>
      <section className="rider-history-list">
        {history.length ? (
          history.map((o) => (
            <article className="rider-history-row" key={o.id}>
              <div>
                <strong>{o.order_number}</strong>
                <small>{o.customer_name}</small>
              </div>
              <span className={`status ${statusClass(o.status)}`}>{o.status}</span>
              <time>
                {o.delivered_at
                  ? new Date(o.delivered_at).toLocaleString()
                  : new Date(o.created_at).toLocaleDateString()}
              </time>
            </article>
          ))
        ) : (
          <Empty text="No matching delivery history" />
        )}
      </section>
    </PageTitle>
  );
}

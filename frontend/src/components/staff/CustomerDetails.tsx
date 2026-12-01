import { Sheet } from '../shared/Sheet';
import { api } from '../../api';
import { peso } from '../../utils/format';
import { useEffect, useState } from 'react';

export function CustomerDetails({ userId, onClose }: { userId: number; onClose: () => void }) {
  const [data, setData] = useState<any | null>(null);
  useEffect(() => {
    api
      .customerDetails(userId)
      .then(setData)
      .catch(() => {});
  }, [userId]);
  return (
    <Sheet onClose={onClose}>
      <div className="customer-details">
        {data ? (
          <>
            <div className="panel-title">
              <div>
                <span className="eyebrow">CUSTOMER DETAILS</span>
                <h2>{data.customer.name}</h2>
                <p>
                  {data.customer.email} · {data.customer.phone}
                </p>
              </div>
              <button className="secondary touch-button" onClick={onClose}>
                Close
              </button>
            </div>
            <section>
              <h3>Saved delivery addresses</h3>
              {data.addresses.length ? (
                data.addresses.map((a: any) => (
                  <div className="detail-card" key={a.id}>
                    <strong>
                      {a.label}
                      {Number(a.is_default) === 1 ? ' · Default' : ''}
                    </strong>
                    <p>
                      {a.recipient_name} · {a.contact_number}
                    </p>
                    <small>{a.delivery_address}</small>
                  </div>
                ))
              ) : (
                <p className="muted">No saved addresses.</p>
              )}
            </section>
            <section>
              <h3>Order history</h3>
              {data.orders.length ? (
                <div className="detail-order-list">
                  {data.orders.map((o: any) => (
                    <div className="detail-order" key={o.id}>
                      <div>
                        <strong>{o.order_number}</strong>
                        <small>{new Date(o.created_at).toLocaleString()}</small>
                        <p>{o.items}</p>
                      </div>
                      <div>
                        <span className="status">{o.status}</span>
                        <strong>{peso(o.total_amount)}</strong>
                        <button
                          className="text-button touch-button"
                          onClick={() =>
                            alert(
                              o.order_number + ' | ' + o.delivery_address + ' | ' + (o.items || ''),
                            )
                          }
                        >
                          View Order Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="muted">No orders yet.</p>
              )}
            </section>
          </>
        ) : (
          <div className="loading">Loading customer details…</div>
        )}
      </div>
    </Sheet>
  );
}

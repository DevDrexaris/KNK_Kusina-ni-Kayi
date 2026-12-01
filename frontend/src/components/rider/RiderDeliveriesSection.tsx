import type { Order } from '../../types/api';
import { Check } from 'lucide-react';
import { Empty } from '../shared/Empty';
import { PageTitle } from '../shared/PageTitle';
import { createPortal } from 'react-dom';
import { peso } from '../../utils/format';

export function RiderDeliveriesSection({
  message,
  active,
  statusClass,
  updateStatus,
  deliveryConfirmation,
  setDeliveryConfirmation,
  deliveryBusy,
  confirmDelivery,
}: {
  message: string;
  active: Order[];
  statusClass: (status: string) => string;
  updateStatus: (order: Order, status: string) => void;
  deliveryConfirmation: Order | null;
  setDeliveryConfirmation: (order: Order | null) => void;
  deliveryBusy: boolean;
  confirmDelivery: () => void;
}) {
  return (
    <PageTitle
      title="My deliveries"
      sub="Your active assignments and the details needed to complete each drop-off."
    >
      {message && <p className="notice">{message}</p>}
      <section className="rider-delivery-list">
        {active.length ? (
          active.map((o) => (
            <article className="rider-delivery-card" key={o.id}>
              <header className="rider-delivery-heading">
                <div>
                  <span className="eyebrow">DELIVERY</span>
                  <h2>{o.order_number}</h2>
                </div>
                <span className={`status ${statusClass(o.status)}`}>{o.status}</span>
              </header>
              <div className="rider-delivery-customer">
                <strong>{o.customer_name}</strong>
                <a href={`tel:${o.contact_number}`}>{o.contact_number}</a>
              </div>
              <div className="rider-delivery-address">
                <span>Delivery address</span>
                <p>{o.delivery_address}</p>
              </div>
              <div className="rider-delivery-items">
                <span>Order details</span>
                <p>{o.items || 'Order items unavailable'}</p>
                <small>
                  {o.payment_method} · {peso(o.total_amount)}
                </small>
              </div>
              <footer className="rider-delivery-actions">
                {o.status !== 'Out for Delivery' && (
                  <button
                    className="primary touch-button"
                    onClick={() => updateStatus(o, 'Out for Delivery')}
                  >
                    Start delivery
                  </button>
                )}
                {o.status === 'Out for Delivery' && (
                  <button
                    className="primary touch-button rider-mark-delivered"
                    onClick={() => setDeliveryConfirmation(o)}
                  >
                    Mark delivered
                  </button>
                )}
              </footer>
            </article>
          ))
        ) : (
          <Empty text="No active deliveries assigned" />
        )}
      </section>
      {deliveryConfirmation &&
        createPortal(
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={() => {
              if (!deliveryBusy) setDeliveryConfirmation(null);
            }}
          >
            <div
              className="confirm-modal rider-delivery-confirmation"
              role="dialog"
              aria-modal="true"
              aria-labelledby="delivery-confirm-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="confirm-icon">
                <Check />
              </div>
              <h2 id="delivery-confirm-title">Confirm delivery?</h2>
              <p>
                Mark order <strong>{deliveryConfirmation.order_number}</strong> as delivered?
              </p>
              <div className="modal-actions">
                <button
                  className="secondary touch-button"
                  disabled={deliveryBusy}
                  onClick={() => setDeliveryConfirmation(null)}
                >
                  Not yet
                </button>
                <button
                  className="primary touch-button rider-confirm-delivery"
                  disabled={deliveryBusy}
                  onClick={confirmDelivery}
                >
                  {deliveryBusy ? 'Confirming…' : 'Yes, mark delivered'}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </PageTitle>
  );
}

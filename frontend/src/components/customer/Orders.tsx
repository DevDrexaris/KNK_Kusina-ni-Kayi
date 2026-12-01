import { AlertTriangle, Star } from 'lucide-react';
import { Empty } from '../shared/Empty';
import { PageTitle } from '../shared/PageTitle';
import { RatingModal } from '../shared/RatingModal';
import { Toast } from '../shared/Toast';
import { api, Order } from '../../api';
import { isOrderRated } from '../../utils/products';
import { peso } from '../../utils/format';
import { useEffect, useState } from 'react';

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [toast, setToast] = useState('');
  const [ratingOrder, setRatingOrder] = useState<Order | null>(null);
  const [cancelling, setCancelling] = useState<Order | null>(null);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const load = () =>
    api
      .myOrders()
      .then(setOrders)
      .catch(() => {});
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 3000);
    return () => window.clearInterval(timer);
  }, []);
  const cancel = async () => {
    if (!cancelling || !reason.trim()) return;
    setBusy(true);
    try {
      await api.cancelOrder(cancelling.id, reason.trim());
      setToast(cancelling.order_number + ' was cancelled.');
      setCancelling(null);
      setReason('');
      load();
    } catch (e) {
      setToast((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <PageTitle title="My orders" sub="KnK order history.">
      {toast && <Toast text={toast} onClose={() => setToast('')} />}{' '}
      {orders.length ? (
        <div className="order-list">
          {orders.map((o) => {
            const canCancel = ['Pending', 'Confirmed', 'Accepted'].includes(o.status);
            return (
              <div className="order-card" key={o.id}>
                <div>
                  <strong>{o.order_number}</strong>
                  <small>{new Date(o.created_at).toLocaleString()}</small>
                  <p>{o.items}</p>
                  {o.rider_name ? (
                    <p>
                      <strong>Your Rider:</strong> {o.rider_name} · {o.rider_phone} · {o.status}
                    </p>
                  ) : (
                    <p className="muted">Waiting for rider assignment.</p>
                  )}
                </div>
                <div className="order-right">
                  <span className="status">{o.status}</span>
                  <strong>{peso(o.total_amount)}</strong>
                  {canCancel && (
                    <button
                      className="cancel-order-button touch-button"
                      title="Cancel this order"
                      onClick={() => {
                        setCancelling(o);
                        setReason('');
                      }}
                    >
                      Cancel Order
                    </button>
                  )}
                  {o.status === 'Delivered' &&
                    (isOrderRated(o) ? (
                      <span className="rated-indicator touch-button">
                        <Star fill="currentColor" /> Rated
                      </span>
                    ) : (
                      <button
                        className="rate-order-button touch-button"
                        onClick={() => setRatingOrder(o)}
                      >
                        <Star /> Rate Order
                      </button>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Empty text="No orders yet." />
      )}
      {cancelling && (
        <div className="modal-backdrop" role="presentation">
          <div className="confirm-modal cancel-dialog" role="dialog" aria-modal="true">
            <div className="confirm-icon danger">
              <AlertTriangle />
            </div>
            <h2>Cancel {cancelling.order_number}?</h2>
            <p>Please tell us why you want to cancel this order.</p>
            <textarea
              required
              autoFocus
              rows={3}
              placeholder="Reason for cancellation"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            <div className="modal-actions">
              <button className="secondary touch-button" onClick={() => setCancelling(null)}>
                Go back
              </button>
              <button
                className="danger-button touch-button"
                disabled={busy || !reason.trim()}
                onClick={cancel}
              >
                {busy ? 'Cancelling…' : 'Confirm Cancellation'}
              </button>
            </div>
          </div>
        </div>
      )}
      {ratingOrder && (
        <RatingModal
          order={ratingOrder}
          onCancel={() => setRatingOrder(null)}
          onSuccess={(rating, review) => {
            setOrders((current) =>
              current.map((order) =>
                order.id === ratingOrder.id
                  ? { ...order, rating_id: order.id, rating, review }
                  : order,
              ),
            );
            setRatingOrder(null);
            setToast('Thank you for rating your order!');
          }}
        />
      )}
    </PageTitle>
  );
}

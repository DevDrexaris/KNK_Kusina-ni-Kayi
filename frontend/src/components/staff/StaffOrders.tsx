import { AlertTriangle } from 'lucide-react';
import { Empty } from '../shared/Empty';
import { PageTitle } from '../shared/PageTitle';
import { RiderAssignmentSheet } from './RiderAssignmentSheet';
import { api, Order } from '../../api';
import { useEffect, useState } from 'react';

export function StaffOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState('');
  const [pickerOrder, setPickerOrder] = useState<Order | null>(null);
  const [cancelOrder, setCancelOrder] = useState<Order | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [cancelBusy, setCancelBusy] = useState(false);
  const [riders, setRiders] = useState<Array<{ id: number; name: string }>>([]);
  const load = () =>
    Promise.all([api.activeOrders(), api.riders()])
      .then(([o, r]) => {
        setOrders(o);
        setRiders(r);
      })
      .catch((e) => setMessage(e.message));
  useEffect(() => {
    load();
    const t = window.setInterval(load, 3000);
    return () => clearInterval(t);
  }, []);
  const update = async (id: number, status: string) => {
    if (status === 'Cancelled') {
      const order = orders.find((item) => item.id === id);
      if (order) {
        setCancelOrder(order);
        setCancelReason('');
      }
      return;
    }
    try {
      await api.staffStatus(id, status);
      setOrders((current) => current.map((o) => (o.id === id ? { ...o, status } : o)));
      setMessage('Order status updated.');
    } catch (e) {
      setMessage((e as Error).message);
    }
  };
  const confirmCancellation = async () => {
    if (!cancelOrder || !cancelReason.trim()) return;
    setCancelBusy(true);
    try {
      await api.staffStatus(cancelOrder.id, 'Cancelled', cancelReason.trim());
      setOrders((current) =>
        current.map((o) => (o.id === cancelOrder.id ? { ...o, status: 'Cancelled' } : o)),
      );
      setMessage(`${cancelOrder.order_number} was cancelled.`);
      setCancelOrder(null);
      setCancelReason('');
    } catch (e) {
      setMessage((e as Error).message);
    } finally {
      setCancelBusy(false);
    }
  };
  const assign = async (riderId: number) => {
    if (!pickerOrder || pickerOrder.rider_id === riderId) return;
    try {
      await api.assignRider(pickerOrder.id, riderId);
      setMessage('Rider assignment updated.');
      setPickerOrder(null);
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  };
  const unassign = async () => {
    if (!pickerOrder) return;
    try {
      await api.unassignRider(pickerOrder.id);
      setMessage('Rider unassigned.');
      setPickerOrder(null);
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  };
  return (
    <PageTitle title="Active orders" sub="Update customer orders and assign available riders.">
      {!riders.length && (
        <p className="notice">
          No available riders at the moment. Please register a rider or wait until an existing rider
          becomes available before dispatching an order.
        </p>
      )}
      {message && <p className="notice">{message}</p>}
      <section className="panel table-panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Status</th>
                <th>Rider</th>
                <th>Delivery record</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.order_number}</strong>
                  </td>
                  <td>{o.customer_name}</td>
                  <td>
                    {['Cancelled', 'Delivered'].includes(o.status) ? (
                      <span
                        className={`status ${o.status === 'Cancelled' ? 'status-cancelled' : 'status-active'}`}
                      >
                        {o.status}
                      </span>
                    ) : (
                      <select value={o.status} onChange={(e) => update(o.id, e.target.value)}>
                        {[
                          'Pending',
                          'Confirmed',
                          'Preparing',
                          'Out for Delivery',
                          'Delivered',
                          'Cancelled',
                        ].map((x) => (
                          <option
                            key={x}
                            disabled={
                              (x === 'Out for Delivery' &&
                                (!o.rider_id || Number(o.rider_availability) !== 1)) ||
                              x === 'Delivered'
                            }
                          >
                            {x}
                          </option>
                        ))}
                      </select>
                    )}
                  </td>
                  <td>
                    <div className="rider-assignment-cell">
                      <button className="secondary touch-button" onClick={() => setPickerOrder(o)}>
                        {o.rider_name ? 'Change rider' : 'Assign rider'}
                      </button>
                      {o.rider_name ? (
                        <div className="assigned-rider-summary">
                          <strong>{o.rider_name}</strong>
                          <span>{o.rider_phone || 'No contact number'}</span>
                          <span>
                            {o.rider_availability ? 'Available' : 'Unavailable'}
                            {o.assigned_at ? ' · ' + new Date(o.assigned_at).toLocaleString() : ''}
                          </span>
                        </div>
                      ) : (
                        <small className="unassigned-label">Waiting for rider assignment</small>
                      )}
                    </div>
                  </td>
                  <td>
                    <small>
                      {o.delivered_by_name
                        ? 'Delivered by ' + o.delivered_by_name
                        : 'Not delivered'}
                    </small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!orders.length && <Empty text="No active orders." />}
        </div>
      </section>
      {pickerOrder && (
        <RiderAssignmentSheet
          order={pickerOrder}
          riders={riders}
          onClose={() => setPickerOrder(null)}
          onAssign={assign}
          onUnassign={unassign}
        />
      )}
      {cancelOrder && (
        <div className="modal-backdrop" role="presentation">
          <div
            className="confirm-modal cancel-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="staff-cancel-title"
          >
            <div className="confirm-icon danger">
              <AlertTriangle />
            </div>
            <h2 id="staff-cancel-title">Cancel {cancelOrder.order_number}?</h2>
            <p>Please provide a reason for cancelling this order.</p>
            <textarea
              required
              autoFocus
              rows={3}
              placeholder="Reason for cancellation"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
            />
            <div className="modal-actions">
              <button
                className="secondary touch-button"
                disabled={cancelBusy}
                onClick={() => setCancelOrder(null)}
              >
                Go back
              </button>
              <button
                className="danger-button touch-button"
                disabled={cancelBusy || !cancelReason.trim()}
                onClick={confirmCancellation}
              >
                {cancelBusy ? 'Cancelling…' : 'Confirm Cancellation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </PageTitle>
  );
}

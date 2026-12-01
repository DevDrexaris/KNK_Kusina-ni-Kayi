import { Empty } from '../shared/Empty';
import { Order } from '../../api';
import { isOrderRated } from '../../utils/products';
import { peso } from '../../utils/format';

export function OrderTable({
  orders,
  onStatus,
  onAssign,
  riders = [],
}: {
  orders: Order[];
  onStatus?: (id: number, s: string) => void;
  onAssign?: (id: number, rider_id: number) => void;
  riders?: Array<{ id: number; name: string }>;
}) {
  return (
    <div className="table-wrap">
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
            {onAssign && <th>Assigned rider</th>}
            <th>Delivery record</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => {
            const deliveryComplete = o.status === 'Delivered' || Boolean(o.delivered_at);
            const status = deliveryComplete ? 'Delivered' : o.status;
            return (
              <tr key={o.id}>
                <td>
                  <strong>{o.order_number}</strong>
                </td>
                <td>{o.customer_name}</td>
                <td>{new Date(o.created_at).toLocaleDateString()}</td>
                <td>{peso(o.total_amount)}</td>
                <td className="order-status-cell">
                  {onStatus && !deliveryComplete && status !== 'Cancelled' ? (
                    <select
                      value={status}
                      onChange={(e) => onStatus(o.id, e.target.value)}
                      aria-label={`Update status for ${o.order_number}`}
                    >
                      {[
                        'Pending',
                        'Confirmed',
                        'Preparing',
                        'Out for Delivery',
                        'Delivered',
                        'Cancelled',
                      ].map((s) => (
                        <option
                          key={s}
                          value={s}
                          disabled={
                            s === 'Delivered' ||
                            (s === 'Out for Delivery' &&
                              (!o.rider_id || Number(o.rider_availability) !== 1))
                          }
                        >
                          {s}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span
                      className={`status ${status === 'Delivered' ? 'status-active' : status === 'Cancelled' ? 'status-cancelled' : ''}`}
                    >
                      {status}
                    </span>
                  )}
                </td>
                {onAssign && (
                  <td>
                    {o.rider_name ? (
                      <small>
                        <strong>{o.rider_name}</strong>
                        <br />
                        {o.rider_phone}
                        <br />
                        {o.assigned_at ? new Date(o.assigned_at).toLocaleString() : ''}
                      </small>
                    ) : (
                      <select
                        value=""
                        onChange={(e) => e.target.value && onAssign(o.id, Number(e.target.value))}
                      >
                        <option value="">Assign available rider</option>
                        {riders.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </td>
                )}
                <td>
                  <small>
                    {o.delivered_by_name
                      ? 'Delivered by ' +
                        o.delivered_by_name +
                        (o.delivered_at ? ' · ' + new Date(o.delivered_at).toLocaleString() : '')
                      : status === 'Delivered'
                        ? `Delivered${o.rider_name ? ' by ' + o.rider_name : ' · Rider not recorded'}`
                        : status === 'Cancelled'
                          ? o.rider_name
                            ? 'Cancelled · Assigned to ' + o.rider_name
                            : 'Order cancelled'
                          : o.rider_name
                            ? 'Assigned to ' + o.rider_name
                            : 'Waiting for rider assignment.'}
                  </small>
                </td>
                <td>
                  {isOrderRated(o) ? (
                    <div className="admin-rating">
                      {Number(o.rating) > 0 && <strong>{'★'.repeat(Number(o.rating))}</strong>}
                      {o.review && <small>{o.review}</small>}
                      {!Number(o.rating) && <small>Rated</small>}
                    </div>
                  ) : (
                    <span className="muted">Not rated</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {!orders.length && <Empty text="No orders to show." />}
    </div>
  );
}

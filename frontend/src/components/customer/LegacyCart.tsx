import { CartItem } from '../../types/cart';
import { Empty } from '../shared/Empty';
import { PageTitle } from '../shared/PageTitle';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { api } from '../../api';
import { peso } from '../../utils/format';
import { useState } from 'react';

export function LegacyCart({
  cart,
  save,
  setToast,
}: {
  cart: CartItem[];
  save: (c: CartItem[]) => void;
  setToast: (s: string) => void;
}) {
  const [form, setForm] = useState({ customer_name: '', contact_number: '', delivery_address: '' });
  const [busy, setBusy] = useState(false);
  const sub = cart.reduce((n, x) => n + x.product.price * x.quantity, 0);
  const checkout = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await api.createOrder({
        ...form,
        items: cart.map((x) => ({ product_id: x.product.id, quantity: x.quantity })),
      });
      save([]);
      setToast(`Order ${r.order_number} placed successfully.`);
      setForm({ customer_name: '', contact_number: '', delivery_address: '' });
    } catch (x) {
      setToast((x as Error).message);
    } finally {
      setBusy(false);
    }
  };
  if (!cart.length)
    return (
      <PageTitle title="Your cart is empty" sub="Add something delicious from the menu.">
        <Empty text="Nothing here yet." />
        <button className="primary" onClick={() => (location.href = '/menu')}>
          Browse menu
        </button>
      </PageTitle>
    );
  return (
    <PageTitle title="Ready to order?" sub="Review your items and tell us where to deliver.">
      <div className="checkout-grid">
        <section className="panel">
          {cart.map((x) => (
            <div className="cart-row" key={x.product.id}>
              <div className="food-thumb">
                <img src={x.imageUrl} alt={x.product.name} />
              </div>
              <div className="grow">
                <strong>{x.product.name}</strong>
                <small>{peso(x.product.price)} each</small>
              </div>
              <div className="quantity">
                <button
                  onClick={() =>
                    save(
                      cart.map((i) =>
                        i.product.id === x.product.id
                          ? { ...i, quantity: Math.max(1, i.quantity - 1) }
                          : i,
                      ),
                    )
                  }
                >
                  <Minus />
                </button>
                <span>{x.quantity}</span>
                <button
                  onClick={() =>
                    save(
                      cart.map((i) =>
                        i.product.id === x.product.id ? { ...i, quantity: i.quantity + 1 } : i,
                      ),
                    )
                  }
                >
                  <Plus />
                </button>
              </div>
              <strong>{peso(x.product.price * x.quantity)}</strong>
              <button
                className="icon-btn"
                onClick={() => save(cart.filter((i) => i.product.id !== x.product.id))}
              >
                <Trash2 />
              </button>
            </div>
          ))}
        </section>
        <section className="panel">
          <h2>Delivery details</h2>
          <form onSubmit={checkout}>
            <label>
              Name
              <input
                required
                value={form.customer_name}
                onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
              />
            </label>
            <label>
              Contact number
              <input
                required
                value={form.contact_number}
                onChange={(e) => setForm({ ...form, contact_number: e.target.value })}
              />
            </label>
            <label>
              Delivery address
              <textarea
                required
                rows={3}
                value={form.delivery_address}
                onChange={(e) => setForm({ ...form, delivery_address: e.target.value })}
              />
            </label>
            <div className="summary">
              <span>
                Subtotal <b>{peso(sub)}</b>
              </span>
              <span>
                Delivery fee <b>{peso(50)}</b>
              </span>
              <strong>
                Total <b>{peso(sub + 50)}</b>
              </strong>
            </div>
            <button className="primary full" disabled={busy}>
              {busy ? 'Placing order…' : 'Place COD order'}
            </button>
          </form>
        </section>
      </div>
    </PageTitle>
  );
}

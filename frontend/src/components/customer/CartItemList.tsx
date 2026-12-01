import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem } from '../../types/cart';
import { peso } from '../../utils/format';

export function CartItemList({
  cart,
  save,
}: {
  cart: CartItem[];
  save: (items: CartItem[]) => void;
}) {
  return (
    <section className="panel">
      {cart.map((item) => (
        <div className="cart-row" key={item.product.id}>
          <div className="food-thumb">
            <img src={item.imageUrl} alt={item.product.name} />
          </div>
          <div className="grow">
            <strong>{item.product.name}</strong>
            <small>{peso(item.product.price)} each</small>
          </div>
          <div className="quantity">
            <button
              aria-label="Decrease quantity"
              onClick={() =>
                save(
                  cart.map((x) =>
                    x.product.id === item.product.id
                      ? { ...x, quantity: Math.max(1, x.quantity - 1) }
                      : x,
                  ),
                )
              }
            >
              <Minus />
            </button>
            <span>{item.quantity}</span>
            <button
              aria-label="Increase quantity"
              onClick={() =>
                save(
                  cart.map((x) =>
                    x.product.id === item.product.id ? { ...x, quantity: x.quantity + 1 } : x,
                  ),
                )
              }
            >
              <Plus />
            </button>
          </div>
          <strong>{peso(item.product.price * item.quantity)}</strong>
          <button
            className="icon-btn"
            aria-label="Remove item"
            onClick={() => save(cart.filter((x) => x.product.id !== item.product.id))}
          >
            <Trash2 />
          </button>
        </div>
      ))}
    </section>
  );
}

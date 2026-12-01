import type { Dispatch, FormEvent, SetStateAction } from 'react';
import type { Address } from '../../api';
import type { AddressDraft, CheckoutForm } from '../../types/cart';
import { peso } from '../../utils/format';

export function CartDeliveryDetails({
  addresses,
  form,
  setForm,
  newAddress,
  setNewAddress,
  busy,
  subtotal,
  choose,
  addAddress,
  checkout,
}: {
  addresses: Address[];
  form: CheckoutForm;
  setForm: Dispatch<SetStateAction<CheckoutForm>>;
  newAddress: AddressDraft | null;
  setNewAddress: Dispatch<SetStateAction<AddressDraft | null>>;
  busy: boolean;
  subtotal: number;
  choose: (id: number) => void;
  addAddress: (event: FormEvent<HTMLFormElement>) => void;
  checkout: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section className="panel">
      <h2>Delivery details</h2>
      {addresses.length > 0 && (
        <label>
          Saved address
          <select
            value={(addresses.find((x) => Number(x.is_default) === 1) || addresses[0]).id}
            onChange={(event) => choose(Number(event.target.value))}
          >
            {addresses.map((address) => (
              <option key={address.id} value={address.id}>
                {address.label} - {address.recipient_name}
                {Number(address.is_default) === 1 ? ' (Default)' : ''}
              </option>
            ))}
          </select>
        </label>
      )}
      {addresses.length < 3 && (
        <button
          className="secondary touch-button"
          type="button"
          onClick={() =>
            setNewAddress({
              label: 'Home',
              recipient_name: '',
              contact_number: '',
              delivery_address: '',
              is_default: addresses.length === 0 ? 1 : 0,
            })
          }
        >
          + Add saved address
        </button>
      )}
      <p className="form-hint">
        Saved addresses can also be edited in{' '}
        <a className="inline-link" href="/account">
          My Account
        </a>
        .
      </p>
      {newAddress && (
        <form className="saved-address-form" onSubmit={addAddress}>
          <h3>Add saved address</h3>
          <label>
            Label
            <select
              value={newAddress.label}
              onChange={(event) =>
                setNewAddress({ ...newAddress, label: event.target.value as Address['label'] })
              }
            >
              <option>Home</option>
              <option>Work</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Recipient name
            <input
              required
              value={newAddress.recipient_name}
              onChange={(event) =>
                setNewAddress({ ...newAddress, recipient_name: event.target.value })
              }
            />
          </label>
          <label>
            Contact number
            <input
              required
              value={newAddress.contact_number}
              onChange={(event) =>
                setNewAddress({ ...newAddress, contact_number: event.target.value })
              }
            />
          </label>
          <label>
            Complete delivery address
            <textarea
              required
              rows={3}
              value={newAddress.delivery_address}
              onChange={(event) =>
                setNewAddress({ ...newAddress, delivery_address: event.target.value })
              }
            />
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={Boolean(newAddress.is_default)}
              onChange={(event) =>
                setNewAddress({ ...newAddress, is_default: event.target.checked ? 1 : 0 })
              }
            />{' '}
            Set as default
          </label>
          <div className="form-actions">
            <button className="primary" type="submit">
              Save address
            </button>
            <button className="secondary" type="button" onClick={() => setNewAddress(null)}>
              Cancel
            </button>
          </div>
        </form>
      )}
      <form onSubmit={checkout}>
        <label>
          Name
          <input
            required
            value={form.customer_name}
            onChange={(event) => setForm({ ...form, customer_name: event.target.value })}
          />
        </label>
        <label>
          Contact number
          <input
            required
            value={form.contact_number}
            onChange={(event) => setForm({ ...form, contact_number: event.target.value })}
          />
        </label>
        <label>
          Delivery address
          <textarea
            required
            rows={3}
            value={form.delivery_address}
            onChange={(event) => setForm({ ...form, delivery_address: event.target.value })}
          />
        </label>
        <div className="summary">
          <span>
            Subtotal <b>{peso(subtotal)}</b>
          </span>
          <span>
            Delivery fee <b>{peso(50)}</b>
          </span>
          <strong>
            Total <b>{peso(subtotal + 50)}</b>
          </strong>
        </div>
        <button className="primary full" disabled={busy}>
          {busy ? 'Placing order…' : 'Place COD order'}
        </button>
      </form>
    </section>
  );
}

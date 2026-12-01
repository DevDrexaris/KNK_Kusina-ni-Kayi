import { Sheet } from '../shared/Sheet';
import { api, Address } from '../../api';
import { useEffect, useState } from 'react';

export function AddressBook() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [editing, setEditing] = useState<Partial<Address> | null>(null);
  const [message, setMessage] = useState('');
  const load = () =>
    api
      .addresses()
      .then(setAddresses)
      .catch((e) => setMessage(e.message));
  useEffect(() => {
    load();
  }, []);
  const save = async () => {
    if (!editing) return;
    try {
      const saved = await api.saveAddress(editing);
      setMessage('Address saved.');
      setEditing(null);
      load();
      void saved;
    } catch (e) {
      setMessage((e as Error).message);
    }
  };
  const remove = async (id: number) => {
    try {
      await api.deleteAddress(id);
      setMessage('Address deleted.');
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  };
  return (
    <section className="panel address-book">
      <div className="panel-title">
        <h2>Saved delivery addresses</h2>
        <span>{addresses.length}/3</span>
      </div>
      {message && <p className="notice">{message}</p>}
      <div className="address-list">
        {addresses.map((a) => (
          <div className="address-card" key={a.id}>
            <div>
              <strong>
                {a.label}
                {Number(a.is_default) === 1 ? ' · Default' : ''}
              </strong>
              <p>
                {a.recipient_name} · {a.contact_number}
              </p>
              <small>{a.delivery_address}</small>
            </div>
            <div>
              <button className="text-button" onClick={() => setEditing(a)}>
                Edit
              </button>
              <button className="text-button danger" onClick={() => remove(a.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      {addresses.length < 3 && (
        <button
          className="secondary touch-button"
          onClick={() => setEditing({ label: 'Home', is_default: addresses.length === 0 ? 1 : 0 })}
        >
          Add address
        </button>
      )}
      {editing && (
        <Sheet onClose={() => setEditing(null)}>
          <h2>{editing.id ? 'Edit saved address' : 'Add saved address'}</h2>
          <label>
            Label
            <select
              value={editing.label || 'Home'}
              onChange={(e) =>
                setEditing({ ...editing, label: e.target.value as Address['label'] })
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
              value={editing.recipient_name || ''}
              onChange={(e) => setEditing({ ...editing, recipient_name: e.target.value })}
            />
          </label>
          <label>
            Contact number
            <input
              value={editing.contact_number || ''}
              onChange={(e) => setEditing({ ...editing, contact_number: e.target.value })}
            />
          </label>
          <label>
            Complete delivery address
            <textarea
              rows={3}
              value={editing.delivery_address || ''}
              onChange={(e) => setEditing({ ...editing, delivery_address: e.target.value })}
            />
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={Boolean(editing.is_default)}
              onChange={(e) => setEditing({ ...editing, is_default: e.target.checked ? 1 : 0 })}
            />
            <span>Set as default</span>
          </label>
          <button className="primary full" onClick={save}>
            Save address
          </button>
        </Sheet>
      )}
    </section>
  );
}

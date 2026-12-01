import { useEffect, useState, type FormEvent } from 'react';
import type { Address } from './api';
import { CartDeliveryDetails } from './components/customer/CartDeliveryDetails';
import { CartItemList } from './components/customer/CartItemList';
import { Empty } from './components/shared/Empty';
import { PageTitle } from './components/shared/PageTitle';
import type { AddressDraft, CartItem, CheckoutForm } from './types/cart';
import { api } from './api';

const blankAddress: AddressDraft = {
  label: 'Home',
  recipient_name: '',
  contact_number: '',
  delivery_address: '',
  is_default: 0,
};

export default function Cart({
  cart,
  save,
  setToast,
}: {
  cart: CartItem[];
  save: (c: CartItem[]) => void;
  setToast: (s: string) => void;
}) {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [form, setForm] = useState<CheckoutForm>({
    customer_name: '',
    contact_number: '',
    delivery_address: '',
  });
  const [newAddress, setNewAddress] = useState<AddressDraft | null>(null);
  const [busy, setBusy] = useState(false);
  const subtotal = cart.reduce((n, x) => n + x.product.price * x.quantity, 0);

  const loadAddresses = () =>
    api
      .addresses()
      .then((items: Address[]) => {
        setAddresses(items);
        const selected = items.find((x) => Number(x.is_default) === 1) || items[0];
        if (selected)
          setForm({
            customer_name: selected.recipient_name,
            contact_number: selected.contact_number,
            delivery_address: selected.delivery_address,
          });
      })
      .catch((error) => setToast((error as Error).message));

  useEffect(() => {
    void loadAddresses();
  }, []);

  const choose = (id: number) => {
    const selected = addresses.find((x) => x.id === id);
    if (selected)
      setForm({
        customer_name: selected.recipient_name,
        contact_number: selected.contact_number,
        delivery_address: selected.delivery_address,
      });
  };

  const addAddress = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newAddress) return;
    try {
      const saved = await api.saveAddress({
        ...newAddress,
        is_default: addresses.length === 0 ? 1 : newAddress.is_default,
      });
      setNewAddress(null);
      await loadAddresses();
      setForm({
        customer_name: saved.recipient_name,
        contact_number: saved.contact_number,
        delivery_address: saved.delivery_address,
      });
      setToast('Saved address added.');
    } catch (error) {
      setToast((error as Error).message);
    }
  };

  const checkout = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    try {
      const result = await api.createOrder({
        ...form,
        items: cart.map((x) => ({ product_id: x.product.id, quantity: x.quantity })),
      });
      save([]);
      setToast(`Order ${result.order_number} placed successfully.`);
    } catch (error) {
      setToast((error as Error).message);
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
        <CartItemList cart={cart} save={save} />
        <CartDeliveryDetails
          addresses={addresses}
          form={form}
          setForm={setForm}
          newAddress={newAddress}
          setNewAddress={setNewAddress}
          busy={busy}
          subtotal={subtotal}
          choose={choose}
          addAddress={addAddress}
          checkout={checkout}
        />
      </div>
    </PageTitle>
  );
}

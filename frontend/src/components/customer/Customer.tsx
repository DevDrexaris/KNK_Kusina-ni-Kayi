import CartView from '../../Cart';
import { AddressBook } from './AddressBook';
import { CartItem } from '../../types/cart';
import { MenuPage } from './MenuPage';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Orders } from './Orders';
import { PageTitle } from '../shared/PageTitle';
import { Shell } from '../layout/Shell';
import { Toast } from '../shared/Toast';
import { api, Product, User } from '../../api';
import { productImageUrl } from '../../utils/products';
import { useState } from 'react';

export function Customer({ user, onLogout }: { user: User; onLogout: () => void }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = JSON.parse(localStorage.getItem('knk-cart') || '[]') as Array<Partial<CartItem>>;
    return saved.map(
      (item) =>
        ({
          ...item,
          imageUrl: item.imageUrl || productImageUrl(item.product as Product),
        }) as CartItem,
    );
  });
  const [toast, setToast] = useState('');
  const save = (c: CartItem[]) => {
    setCart(c);
    localStorage.setItem('knk-cart', JSON.stringify(c));
  };
  const add = (p: Product) => {
    const imageUrl = productImageUrl(p);
    save(
      cart.some((x) => x.product.id === p.id)
        ? cart.map((x) =>
            x.product.id === p.id ? { ...x, quantity: x.quantity + 1, imageUrl } : x,
          )
        : [...cart, { product: p, quantity: 1, imageUrl }],
    );
    setToast(`${p.name} added to cart.`);
  };
  const logout = async () => {
    try {
      await api.logout();
    } finally {
      onLogout();
    }
  };
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  return (
    <Shell user={user} onLogout={logout} cartCount={cartCount}>
      {toast && <Toast text={toast} onClose={() => setToast('')} />}
      <Routes>
        <Route path="/menu" element={<MenuPage add={add} />} />
        <Route path="/cart" element={<CartView cart={cart} save={save} setToast={setToast} />} />
        <Route path="/orders" element={<Orders />} />
        <Route
          path="/account"
          element={
            <PageTitle title="My account" sub="Your KnK account details.">
              <div className="account-card">
                <div className="avatar large">{user.name[0]}</div>
                <h2>{user.name}</h2>
                <p>{user.email}</p>
                <p>{user.phone}</p>
              </div>
              <AddressBook />
            </PageTitle>
          }
        />
        <Route path="*" element={<Navigate to="/menu" replace />} />
      </Routes>
    </Shell>
  );
}

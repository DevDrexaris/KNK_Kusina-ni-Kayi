import { AdminCategories } from './AdminCategories';
import { AdminOrders } from './AdminOrders';
import { AdminProducts } from './AdminProducts';
import { Dashboard } from './Dashboard';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from '../layout/Shell';
import { TeamManagement } from './TeamManagement';
import { api, User } from '../../api';

export function Admin({ user, onLogout }: { user: User; onLogout: () => void }) {
  const logout = async () => {
    try {
      await api.logout();
    } finally {
      onLogout();
    }
  };
  return (
    <Shell user={user} onLogout={logout} cartCount={0}>
      <Routes>
        <Route path="/admin" element={<Dashboard user={user} />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/team" element={<TeamManagement />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </Shell>
  );
}

import { Admin } from './components/admin/Admin';
import { Auth } from './components/auth/Auth';
import { AuthenticatedLoadingScreen } from './components/shared/LoadingScreens';
import { BrowserRouter, Navigate, Route, Routes, useNavigate, useLocation } from 'react-router-dom';
import { Customer } from './components/customer/Customer';
import { RiderDashboard } from './components/rider/RiderDashboard';
import { Shell } from './components/layout/Shell';
import { StaffCustomers } from './components/staff/StaffCustomers';
import { StaffDashboard } from './components/staff/StaffDashboard';
import { StaffHistory } from './components/staff/StaffHistory';
import { StaffNotifications } from './components/staff/StaffNotifications';
import { StaffOrders } from './components/staff/StaffOrders';
import { api, User } from './api';
import { isAuthenticatedUser } from './utils/auth';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [phase, setPhase] = useState<
    'restoring' | 'login' | 'authenticated-loading' | 'authenticated'
  >('restoring');
  const sessionRequest = useRef<Promise<unknown> | null>(null);
  const loginDestination = useRef<string | null>(null);
  const requestedLocation = useRef<{ pathname: string; search: string; hash: string } | null>(
    location.pathname === '/'
      ? null
      : { pathname: location.pathname, search: location.search, hash: location.hash },
  );

  useLayoutEffect(() => {
    document.getElementById('startup-loading')?.remove();
  }, []);
  useEffect(() => {
    let active = true;
    sessionRequest.current ??= api.me().catch(() => null);
    sessionRequest.current.then((restored: unknown) => {
      if (!active) return;
      if (isAuthenticatedUser(restored)) {
        setUser(restored);
        setPhase('authenticated-loading');
      } else setPhase('login');
    });
    return () => {
      active = false;
    };
  }, []);
  useLayoutEffect(() => {
    if (phase !== 'authenticated-loading' || !user) return;
    if (loginDestination.current) {
      navigate(loginDestination.current, { replace: true, state: null });
      loginDestination.current = null;
    }
    const frame = window.requestAnimationFrame(() => setPhase('authenticated'));
    return () => window.cancelAnimationFrame(frame);
  }, [phase, user, navigate]);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setPhase('authenticated-loading');
    const from =
      requestedLocation.current ||
      (location.state as { from?: { pathname?: string; search?: string; hash?: string } } | null)
        ?.from;
    const requestedPath = from?.pathname || '';
    const authorizedPaths: Record<User['role'], string[]> = {
      admin: ['/admin', '/admin/orders', '/admin/products', '/admin/categories', '/admin/team'],
      staff: [
        '/staff',
        '/staff/orders',
        '/staff/history',
        '/staff/customers',
        '/staff/notifications',
      ],
      rider: ['/rider', '/rider/deliveries', '/rider/history'],
      customer: ['/menu', '/cart', '/orders', '/account'],
    };
    const dashboard: Record<User['role'], string> = {
      admin: '/admin',
      staff: '/staff',
      rider: '/rider',
      customer: '/menu',
    };
    const destination = authorizedPaths[loggedInUser.role].includes(requestedPath)
      ? `${requestedPath}${from?.search || ''}${from?.hash || ''}`
      : dashboard[loggedInUser.role];
    loginDestination.current = destination;
    requestedLocation.current = null;
  };
  const handleLogout = () => {
    setUser(null);
    setPhase('login');
    loginDestination.current = null;
    requestedLocation.current = null;
    navigate('/', { replace: true, state: null });
  };

  if (phase === 'restoring') return <AuthenticatedLoadingScreen />;
  if (phase === 'login') {
    if (location.pathname !== '/')
      requestedLocation.current = {
        pathname: location.pathname,
        search: location.search,
        hash: location.hash,
      };
    return (
      <Routes>
        <Route path="/" element={<Auth onLogin={handleLogin} />} />
        <Route path="*" element={<Navigate to="/" replace state={{ from: location }} />} />
      </Routes>
    );
  }
  if (!user) return <AuthenticatedLoadingScreen />;
  if (phase === 'authenticated-loading' && loginDestination.current)
    return <AuthenticatedLoadingScreen />;
  return (
    <>
      {user.role === 'admin' ? (
        <Admin user={user} onLogout={handleLogout} />
      ) : user.role === 'staff' ? (
        <Shell
          user={user}
          onLogout={async () => {
            try {
              await api.logout();
            } finally {
              handleLogout();
            }
          }}
          cartCount={0}
        >
          <Routes>
            <Route path="/staff" element={<StaffDashboard />} />
            <Route path="/staff/orders" element={<StaffOrders />} />
            <Route path="/staff/history" element={<StaffHistory />} />
            <Route path="/staff/customers" element={<StaffCustomers />} />
            <Route path="/staff/notifications" element={<StaffNotifications />} />
            <Route path="*" element={<Navigate to="/staff" replace />} />
          </Routes>
        </Shell>
      ) : user.role === 'rider' ? (
        <Shell
          user={user}
          onLogout={async () => {
            try {
              await api.logout();
            } finally {
              handleLogout();
            }
          }}
          cartCount={0}
        >
          <Routes>
            <Route path="/rider" element={<RiderDashboard user={user} />} />
            <Route path="/rider/deliveries" element={<RiderDashboard user={user} />} />
            <Route path="/rider/history" element={<RiderDashboard user={user} />} />
            <Route path="*" element={<Navigate to="/rider" replace />} />
          </Routes>
        </Shell>
      ) : (
        <Customer user={user} onLogout={handleLogout} />
      )}
      {phase === 'authenticated-loading' && <AuthenticatedLoadingScreen />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

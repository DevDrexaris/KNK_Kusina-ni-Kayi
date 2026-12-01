import { AdminNotifications } from '../notifications/AdminNotifications';
import { Brand } from '../shared/Brand';
import { DashboardDecorations } from '../shared/LoadingScreens';
import { Modal } from '../shared/Modal';
import {
  Home,
  ShoppingBag,
  ClipboardList,
  UserRound,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  Package,
  Tags,
  Users,
  Truck,
  Bell,
  History as HistoryIcon,
} from 'lucide-react';
import { RiderNotifications } from '../notifications/RiderNotifications';
import { UserNotifications } from '../notifications/UserNotifications';
import { api, User } from '../../api';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export function Shell({
  user,
  onLogout,
  cartCount,
  children,
}: {
  user: User;
  onLogout: () => void;
  cartCount: number;
  children: ReactNode;
}) {
  const nav = useNavigate();
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [cartPop, setCartPop] = useState(false);
  const [availability, setAvailability] = useState(Number(user.availability ?? 1) === 1);
  const [availabilityBusy, setAvailabilityBusy] = useState(false);
  const [availabilityMessage, setAvailabilityMessage] = useState('');
  const [bubble, setBubble] = useState({
    transform: 'translateY(0px)',
    width: '0px',
    height: '0px',
  });
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const admin = user.role === 'admin';
  const team = user.role === 'staff' || user.role === 'rider';
  const links = admin
    ? [
        ['/admin', <LayoutDashboard />, 'Dashboard'],
        ['/admin/orders', <ClipboardList />, 'Orders'],
        ['/admin/products', <Package />, 'Products'],
        ['/admin/categories', <Tags />, 'Categories'],
        ['/admin/team', <Users />, 'Staff & Riders'],
      ]
    : team
      ? user.role === 'staff'
        ? [
            ['/staff', <LayoutDashboard />, 'Dashboard'],
            ['/staff/orders', <ClipboardList />, 'Active Orders'],
            ['/staff/history', <HistoryIcon />, 'Order History'],
            ['/staff/customers', <Users />, 'Customers'],
            ['/staff/notifications', <Bell />, 'Notifications'],
          ]
        : [
            ['/rider', <LayoutDashboard />, 'Dashboard'],
            ['/rider/deliveries', <Truck />, 'My Deliveries'],
            ['/rider/history', <HistoryIcon />, 'Delivery History'],
          ]
      : [
          ['/menu', <Home />, 'Home / Menu'],
          ['/cart', <ShoppingBag />, 'My Cart'],
          ['/orders', <ClipboardList />, 'My Orders'],
          ['/account', <UserRound />, 'My Account'],
        ];
  useLayoutEffect(() => {
    const updateBubble = () => {
      const container = navRef.current;
      const active = linkRefs.current[loc.pathname];
      if (!container || !active) return;
      const containerBox = container.getBoundingClientRect();
      const activeBox = active.getBoundingClientRect();
      setBubble({
        transform: `translateY(${activeBox.top - containerBox.top}px)`,
        width: `${activeBox.width}px`,
        height: `${activeBox.height}px`,
      });
    };
    updateBubble();
    const observer = new ResizeObserver(updateBubble);
    if (navRef.current) observer.observe(navRef.current);
    window.addEventListener('resize', updateBubble);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateBubble);
    };
  }, [loc.pathname, admin, open]);
  useEffect(() => {
    const onCartArrival = () => {
      if (loc.pathname === '/cart') return;
      setCartPop(true);
      window.setTimeout(() => setCartPop(false), 900);
    };
    window.addEventListener('knk-cart-arrival', onCartArrival);
    return () => window.removeEventListener('knk-cart-arrival', onCartArrival);
  }, [loc.pathname]);
  const toggleAvailability = async () => {
    if (availabilityBusy) return;
    const next = availability ? 0 : 1;
    setAvailabilityBusy(true);
    setAvailabilityMessage('');
    try {
      await api.riderAvailability(next);
      setAvailability(Boolean(next));
      setAvailabilityMessage(
        next ? 'You are available for new deliveries.' : 'You are unavailable for new deliveries.',
      );
    } catch (e) {
      setAvailabilityMessage((e as Error).message);
    } finally {
      setAvailabilityBusy(false);
    }
  };
  return (
    <div className={`app-shell${open ? ' drawer-open' : ''}`}>
      <DashboardDecorations />
      <button
        className="mobile-menu"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <button
          className="drawer-backdrop"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        />
      )}
      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <Brand />
        <nav ref={navRef} className="sidebar-nav">
          <span className="nav-bubble" aria-hidden="true" style={bubble} />
          {links.map(([to, icon, label]) => (
            <button
              key={to as string}
              ref={(element) => {
                linkRefs.current[to as string] = element;
              }}
              className={loc.pathname === to ? 'active' : ''}
              onClick={() => {
                nav(to as string);
                setOpen(false);
              }}
            >
              {icon}
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="side-bottom">
          <div className="user-chip">
            <div className="avatar">{user.name[0]}</div>
            <span>
              {user.name}
              <small>
                {admin ? 'Administrator' : user.role[0].toUpperCase() + user.role.slice(1)}
              </small>
            </span>
          </div>
          <button onClick={() => setLogoutConfirmOpen(true)}>
            <LogOut />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      <main className="main">
        {admin && (
          <div className="admin-topbar">
            <AdminNotifications />
          </div>
        )}
        {user.role === 'rider' && (
          <div className="rider-topbar">
            <button
              type="button"
              className={`rider-availability-toggle${availability ? ' is-available' : ''}`}
              onClick={toggleAvailability}
              disabled={availabilityBusy}
              aria-pressed={availability}
            >
              <span className="availability-indicator" />
              {availabilityBusy ? 'Updating…' : availability ? 'Available' : 'Unavailable'}
            </button>
            <RiderNotifications />
          </div>
        )}
        {availabilityMessage && user.role === 'rider' && (
          <div className="rider-topbar-message" role="status">
            {availabilityMessage}
            <button
              type="button"
              onClick={() => setAvailabilityMessage('')}
              aria-label="Dismiss message"
            >
              <X />
            </button>
          </div>
        )}
        {!admin && !team && (
          <div className="customer-topbar">
            <UserNotifications />
            <button
              className={`top-cart${cartPop ? ' cart-pop' : ''}`}
              aria-label="Open shopping cart"
              onClick={() => nav('/cart')}
            >
              <ShoppingBag />
              {loc.pathname !== '/cart' && cartCount > 0 && (
                <span className="cart-notice" aria-label={`${cartCount} items in cart`}>
                  +{cartCount}
                </span>
              )}
            </button>
          </div>
        )}
        {children}
      </main>
      {logoutConfirmOpen && (
        <Modal
          danger
          title="Log out?"
          message="Are you sure you want to log out of your account?"
          confirmLabel="Log out"
          onCancel={() => setLogoutConfirmOpen(false)}
          onConfirm={() => {
            setLogoutConfirmOpen(false);
            onLogout();
          }}
        />
      )}
    </div>
  );
}

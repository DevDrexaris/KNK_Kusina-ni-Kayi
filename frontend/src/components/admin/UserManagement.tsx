import { CustomerDetails } from '../staff/CustomerDetails';
import { Empty } from '../shared/Empty';
import { Modal } from '../shared/Modal';
import { api, ManagedUser } from '../../api';
import { useEffect, useState } from 'react';

export function UserManagement() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [message, setMessage] = useState('');
  const [tab, setTab] = useState('customer');
  const [pending, setPending] = useState<{ user: ManagedUser; action: string } | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<number | null>(null);
  const load = () =>
    api
      .adminUsers()
      .then((data) =>
        setUsers(
          data.map((u: ManagedUser) => ({
            ...u,
            role: u.role.toLowerCase() as ManagedUser['role'],
          })),
        ),
      )
      .catch((e) => setMessage(e.message));
  useEffect(() => {
    load();
    const refresh = () => load();
    const created = () => load();
    window.addEventListener('focus', refresh);
    window.addEventListener('knk-team-user-created', created);
    return () => {
      window.removeEventListener('focus', refresh);
      window.removeEventListener('knk-team-user-created', created);
    };
  }, []);
  const moderate = async () => {
    if (!pending) return;
    try {
      await api.moderateUser(pending.user.id, pending.action);
      setMessage(`${pending.user.name} updated.`);
      setPending(null);
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  };
  const group = users.filter((u) => u.role === tab);
  const title = tab === 'customer' ? 'Customers' : tab === 'staff' ? 'Staff' : 'Riders';
  return (
    <div className="user-management">
      {message && <p className="notice">{message}</p>}
      <div className="role-tabs">
        {[
          ['customer', 'Customers'],
          ['staff', 'Staff'],
          ['rider', 'Riders'],
        ].map(([value, label]) => (
          <button
            className={`touch-button ${tab === value ? 'selected' : ''}`}
            key={value}
            onClick={() => setTab(value)}
          >
            {label} <span>{users.filter((u) => u.role === value).length}</span>
          </button>
        ))}
        <button className="secondary touch-button" onClick={load}>
          Refresh accounts
        </button>
      </div>
      <section className="panel table-panel">
        <div className="panel-title">
          <h2>{title}</h2>
          <span>{group.length} account(s)</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Contact</th>
                <th>Total orders</th>
                <th>Saved addresses</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {group.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="user-cell">
                      <div className="avatar">{u.name[0]}</div>
                      <span>
                        <strong>{u.name}</strong>
                        <small>{u.email}</small>
                      </span>
                    </div>
                  </td>
                  <td>{u.phone}</td>
                  <td>{u.order_count || 0}</td>
                  <td>
                    <small>{u.address_summary || 'None saved'}</small>
                  </td>
                  <td>
                    <span className={`status status-${u.account_status}`}>{u.account_status}</span>
                  </td>
                  <td className="user-management-actions">
                    {tab === 'customer' && (
                      <button
                        className="management-action details-action touch-button"
                        onClick={() => setSelectedCustomer(u.id)}
                      >
                        View details
                      </button>
                    )}
                    {tab === 'rider' ? (
                      <>
                        <button
                          className="management-action touch-button"
                          disabled={u.account_status !== 'active'}
                          onClick={() => setPending({ user: u, action: 'deactivate' })}
                        >
                          Deactivate
                        </button>
                        <button
                          className="management-action danger-action touch-button"
                          disabled={u.account_status === 'deleted'}
                          onClick={() => setPending({ user: u, action: 'delete' })}
                        >
                          Delete account
                        </button>
                      </>
                    ) : (
                      <button
                        className="management-action danger-action touch-button"
                        disabled={u.account_status === 'banned'}
                        onClick={() => setPending({ user: u, action: 'ban' })}
                      >
                        Ban
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!group.length && <Empty text={`No ${title.toLowerCase()} found.`} />}
        </div>
      </section>
      {selectedCustomer && (
        <CustomerDetails userId={selectedCustomer} onClose={() => setSelectedCustomer(null)} />
      )}
      {pending && (
        <Modal
          danger={pending.action !== 'deactivate'}
          title={
            pending.action === 'ban'
              ? 'Ban User'
              : pending.action === 'delete'
                ? 'Delete Rider Account'
                : 'Deactivate Rider'
          }
          message={`This will change ${pending.user.name}'s access immediately. Continue?`}
          onCancel={() => setPending(null)}
          onConfirm={moderate}
        />
      )}
    </div>
  );
}

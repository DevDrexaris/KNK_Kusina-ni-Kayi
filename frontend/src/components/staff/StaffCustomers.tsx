import { CustomerDetails } from './CustomerDetails';
import { Empty } from '../shared/Empty';
import { PageTitle } from '../shared/PageTitle';
import { api } from '../../api';
import { useEffect, useState } from 'react';

export function StaffCustomers() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    api
      .staffCustomers()
      .then(setCustomers)
      .catch(() => {});
  }, []);
  return (
    <PageTitle title="Customers" sub="Customer accounts and order totals.">
      <section className="panel table-panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer name</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Total orders</th>
                <th>Saved addresses</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.user_id}>
                  <td>
                    <strong>{c.customer_name || c.name}</strong>
                  </td>
                  <td>{c.email}</td>
                  <td>{c.contact_number || c.phone}</td>
                  <td>{c.order_count}</td>
                  <td>{c.address_count || 0}</td>
                  <td>
                    <button
                      className="secondary touch-button"
                      onClick={() => setSelected(c.user_id)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!customers.length && <Empty text="No customers found." />}
        </div>
      </section>
      {selected && <CustomerDetails userId={selected} onClose={() => setSelected(null)} />}
    </PageTitle>
  );
}

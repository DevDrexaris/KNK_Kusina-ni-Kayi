import { PageTitle } from '../shared/PageTitle';
import { api } from '../../api';
import { useState } from 'react';

export function TeamManagement() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'staff' });
  const [message, setMessage] = useState('');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const created = await api.createTeamUser(form);
      window.dispatchEvent(new CustomEvent('knk-team-user-created', { detail: created }));
      setMessage(`${form.role === 'staff' ? 'Staff' : 'Rider'} account created.`);
      setForm({ ...form, name: '', email: '', phone: '', password: '' });
    } catch (x) {
      setMessage((x as Error).message);
    }
  };
  return (
    <PageTitle title="Staff & riders" sub="Create team accounts.">
      <section className="panel">
        <h2>Add team member</h2>
        <form className="form-grid" onSubmit={submit}>
          <label>
            Name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            Contact
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label>
            Password
            <input
              required
              minLength={6}
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>
          <label>
            Role
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="staff">Staff</option>
              <option value="rider">Rider</option>
            </select>
          </label>
          <button className="primary touch-button">Create account</button>
        </form>
        {message && <p className="notice">{message}</p>}
      </section>
    </PageTitle>
  );
}

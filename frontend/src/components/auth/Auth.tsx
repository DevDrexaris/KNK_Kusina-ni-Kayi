import { Brand } from '../shared/Brand';
import { LoginLoadingScreen, LoginDecorations } from '../shared/LoadingScreens';
import { api, User } from '../../api';
import { isAuthenticatedUser } from '../../utils/auth';
import { useState } from 'react';

export function Auth({ onLogin }: { onLogin: (u: User) => void }) {
  const [register, setRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const user = register
        ? await api.register(form).then(() => api.login(form))
        : await api.login(form);
      if (!isAuthenticatedUser(user))
        throw new Error('Your account role could not be verified. Please try again.');
      onLogin(user);
    } catch (x) {
      setError((x as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className={`auth-page${busy ? ' login-submitting' : ''}`}>
      <div className="auth-page-content">
        <LoginDecorations />
        <div className="auth-card">
          <Brand />
          <div className="auth-copy">
            <span className="eyebrow">WELCOME TO KNK</span>
            <h1 className="take-coffee-heading">
              {register ? '<Bring KnK home>' : '<Good food, good mood>'}
            </h1>
            <p>
              {register
                ? 'Create an account to order comforting local favorites.'
                : 'A warm table of Filipino favorites, ready when you are.'}
            </p>
          </div>
          <form onSubmit={submit}>
            {register && (
              <label>
                Full name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
            )}
            <label>
              Email address
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            {register && (
              <label>
                Contact number
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>
            )}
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
            {error && (
              <div className="error" role="alert">
                {error}
              </div>
            )}
            <button className="primary full" disabled={busy}>
              {busy ? 'Please wait…' : register ? 'Create account' : 'Log in'}
            </button>
          </form>
          <button
            className="link-button"
            disabled={busy}
            onClick={() => {
              setRegister(!register);
              setError('');
            }}
          >
            {register ? 'Already have an account? Log in' : 'New to KnK? Create an account'}
          </button>
        </div>
      </div>
      {busy && <LoginLoadingScreen />}
    </div>
  );
}

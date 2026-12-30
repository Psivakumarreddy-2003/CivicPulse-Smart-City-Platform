
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ErrorMessage } from '../components/UI';

export function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState('citizen@civicpulse.demo');
  const [password, setPassword] = useState('demo123');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);

    try {
      const u = await login(email, password, remember);
      nav(
        u.role === 'admin'
          ? '/admin'
          : u.role === 'officer'
          ? '/officer'
          : '/'
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <span className="eyebrow">WELCOME BACK</span>

        <h1>Sign in to CivicPulse</h1>

        <p className="muted">
          Make your neighbourhood better, together.
        </p>

        <label>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </label>

        <label>
          Password
          <div className="password-row">
            <input
              type={show ? 'text' : 'password'}
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="btn subtle"
              onClick={() => setShow(s => !s)}
            >
              {show ? 'Hide' : 'Show'}
            </button>
          </div>
        </label>

        <label className="check">
          <input
            type="checkbox"
            checked={remember}
            onChange={e => setRemember(e.target.checked)}
          />
          Remember me
        </label>

        <ErrorMessage message={error} />

        <button className="btn primary full" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>

        <p className="muted small">
          New citizen? <Link to="/register">Create an account</Link>
        </p>

      </form>
    </div>
  );
}

export function Register() {
  const { register } = useAuth();
  const nav = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();

    try {
      await register(name, email, password);
      nav('/');
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <span className="eyebrow">JOIN YOUR COMMUNITY</span>

        <h1>Create account</h1>

        <label>
          Full name
          <input
            required
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </label>

        <label>
          Email
          <input
            required
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </label>

        <label>
          Password
          <input
            required
            minLength="6"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </label>

        <ErrorMessage message={error} />

        <button className="btn primary full">
          Register as citizen
        </button>

        <p className="small muted">
          Already registered? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup({ onToken }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ type: 'loading', message: '' });
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || 'Signup failed');
      }
      onToken?.(data.token);
      navigate('/');
    } catch (err) {
      setStatus({ type: 'error', message: err?.message || 'Something went wrong' });
    } finally {
      setStatus((s) => (s.type === 'error' ? s : { type: 'idle', message: '' }));
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#111', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 420, background: 'rgba(0,0,0,0.65)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Sign Up</h1>
          <p style={{ margin: '8px 0 0', color: 'rgba(255,255,255,0.7)' }}>
            Already have an account? <Link to="/login" style={{ color: '#fff', fontWeight: 700, textDecoration: 'none' }}>Log in</Link>.
          </p>
        </div>

        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              autoComplete="name"
              required
              style={{ padding: '12px 12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(20,20,20,0.7)', color: '#fff', outline: 'none' }}
            />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              required
              style={{ padding: '12px 12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(20,20,20,0.7)', color: '#fff', outline: 'none' }}
            />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="new-password"
              minLength={6}
              required
              style={{ padding: '12px 12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(20,20,20,0.7)', color: '#fff', outline: 'none' }}
            />
          </label>

          {status.type === 'error' && (
            <div style={{ background: 'rgba(229,9,20,0.15)', border: '1px solid rgba(229,9,20,0.5)', padding: 10, borderRadius: 8 }}>
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={status.type === 'loading'}
            style={{
              marginTop: 6,
              cursor: status.type === 'loading' ? 'not-allowed' : 'pointer',
              color: '#fff',
              outline: 'none',
              border: 'none',
              fontWeight: 800,
              borderRadius: 8,
              padding: '12px 14px',
              fontSize: '1rem',
              backgroundColor: '#e50914',
              opacity: status.type === 'loading' ? 0.85 : 1,
            }}
          >
            {status.type === 'loading' ? 'Creating account…' : 'Create account'}
          </button>

          <Link to="/" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', fontWeight: 700, textAlign: 'center', marginTop: 6 }}>
            Back to home
          </Link>
        </form>
      </div>
    </div>
  );
}


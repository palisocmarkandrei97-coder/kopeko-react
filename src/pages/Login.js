import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const auth = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (e) => /\S+@\S+\.\S+/.test(e);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      // Simulate async login (replace with real API call)
      await new Promise((res) => setTimeout(res, 700));
      auth.login({ name: email.split('@')[0], email });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError('Unable to sign in. Please try again later.');
    } finally {
      setLoading(false);
    }
  }

  function handleGuest() {
    auth.login({ name: 'Guest' });
    navigate('/dashboard', { replace: true });
  }

  return (
    <div className="login-page">
      <div className="login-card" role="main" aria-labelledby="login-heading">
        <h1 id="login-heading" className="login-title">Sign in to Kopeko</h1>
        <p className="login-sub">Enter your account details to continue.</p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            required
          />

          <label htmlFor="password" className="label">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />

          <div className="form-row">
            <button className="btn-primary login-btn" type="submit" disabled={loading} aria-disabled={loading}>
              {loading && <span className="spinner" aria-hidden="true" />}
              {loading ? 'Signing in…' : 'Sign in'}
            </button>

            <button type="button" className="btn-ghost guest-btn" onClick={handleGuest} disabled={loading}>
              Continue as guest
            </button>
          </div>

          <div className="meta-row">
            <Link to="/forgot" className="link">Forgot password?</Link>
            <span className="sep">·</span>
            <Link to="/contact" className="link">Contact support</Link>
          </div>

          <div className="error" role="alert" aria-live="assertive">{error}</div>
        </form>
      </div>
    </div>
  );
}

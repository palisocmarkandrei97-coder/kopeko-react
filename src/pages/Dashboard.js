import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import './Dashboard.css';

export default function Dashboard() {
  const auth = useAuth();
  const navigate = useNavigate();

  const userName = auth.user?.name ?? 'Guest';

  // Sample stats and recent items (replace with real API data later)
  const stats = useMemo(() => ({
    orders: 128,
    revenue: 4592.5,
    customers: 76,
  }), []);

  const recent = useMemo(() => [
    { id: 453, title: 'Cappuccino Ceramic Mug', status: 'Delivered', date: 'Oct 15, 2025' },
    { id: 452, title: 'Bamboo Serving Board', status: 'Shipped', date: 'Oct 14, 2025' },
    { id: 451, title: 'Stainless Milk Pitcher', status: 'Processing', date: 'Oct 13, 2025' },
  ], []);

  function handleSignOut() {
    auth.logout?.();
    navigate('/login', { replace: true });
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="page-sub">Welcome back, <strong>{userName}</strong></p>
        </div>

        <div className="header-actions">
          <button className="btn-ghost small" onClick={() => navigate('/menu')}>View menu</button>
          <button className="btn-primary small" onClick={handleSignOut}>Sign out</button>
        </div>
      </header>

      <section className="stats-grid" aria-label="Key statistics">
        <div className="stat-card">
          <div className="stat-title">Total orders</div>
          <div className="stat-value">{stats.orders}</div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Revenue</div>
          <div className="stat-value">${stats.revenue.toFixed(2)}</div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Customers</div>
          <div className="stat-value">{stats.customers}</div>
        </div>
      </section>

      <section className="recent" aria-labelledby="recent-heading">
        <div className="recent-head">
          <h2 id="recent-heading">Recent items</h2>
          <Link to="/menu" className="link muted">See all</Link>
        </div>

        <ul className="recent-list">
          {recent.map((r) => (
            <li key={r.id} className="recent-item">
              <div className="item-info">
                <Link to={`/item/${r.id}`} className="item-title">{r.title}</Link>
                <div className="item-meta">{r.date} • <span className={`status ${r.status.toLowerCase()}`}>{r.status}</span></div>
              </div>
              <div className="item-actions">
                <Link to={`/item/${r.id}`} className="btn-ghost tiny">Details</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

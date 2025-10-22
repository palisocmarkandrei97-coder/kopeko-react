import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import './Header.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


export default function Header() {
  const auth = useAuth();
  const navigate = useNavigate();

  return (
    <header className="site-header" role="banner">
      <nav className="navbar" aria-label="Main navigation">
        <div className="navbar-inner container">
          <NavLink className="navbar-brand" to="/" aria-label="Kopeko home">
            <span className="brand-mark">☕</span>
            <span className="brand-name">Kopeko</span>
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="nav"
            aria-expanded={false}
            aria-label="Toggle navigation"
            onClick={(e) => {
              const el = document.getElementById('nav');
              if (el) el.classList.toggle('open');
              const btn = e.currentTarget;
              const expanded = btn.getAttribute('aria-expanded') === 'true';
              btn.setAttribute('aria-expanded', (!expanded).toString());
            }}
          >
            <span className="toggler-icon" aria-hidden="true" />
          </button>

          <div className="nav-collapse" id="nav">
            <ul className="nav-list">
              <li>
                <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/">Home</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/about">About</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/menu">Menu</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/contact">Contact</NavLink>
              </li>
              <li>
                <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/reservation">Reservation</NavLink>
              </li>
            </ul>

            <div className="auth-wrap">
  {auth.user ? (
    <>
      <button
        className="btn btn-ghost no-hover"
        style={{ color: 'white', fontWeight: 500 }}
        onClick={() => navigate('/dashboard')}
      >
        Dashboard
      </button>
      <button
        className="btn btn-primary-solid no-hover"
        style={{ color: 'white', fontWeight: 500 }}
        onClick={() => auth.logout()}
      >
        Logout
      </button>
    </>
  ) : (
    <button
      className="btn btn-primary-solid no-hover"
      style={{ color: 'white', fontWeight: 500 }}
      onClick={() => navigate('/login')}
    >
      Login
    </button>
  )}
</div>

          </div>
        </div>
      </nav>
    </header>
  );
}

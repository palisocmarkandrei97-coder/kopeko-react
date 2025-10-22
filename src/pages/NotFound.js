import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    // Hide global layout (header/footer) while on 404 page
    document.body.classList.add('no-shell');

    // Auto-focus search input for better UX
    const timeout = setTimeout(() => inputRef.current?.focus(), 150);
    return () => {
      clearTimeout(timeout);
      document.body.classList.remove('no-shell');
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/menu?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="notfound-page">
      <div className="notfound-card" role="main" aria-labelledby="nf-title">
        
        <div className="nf-media" aria-hidden="true">
          {/* Friendly illustration */}
          <svg
            width="160"
            height="120"
            viewBox="0 0 160 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="6" y="36" width="112" height="66" rx="8" fill="#eef2ff" />
            <path d="M18 46h88" stroke="#c7d2fe" strokeWidth="2" strokeLinecap="round" />
            <circle cx="136" cy="60" r="18" fill="#fff7ed" stroke="#fed7aa" />
            <path d="M130 56l12 8" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" />
            <path
              d="M48 12c8-6 24-6 32 0 0 0 8 6 8 18v8H40v-8c0-12 8-18 8-18z"
              fill="#fef3c7"
              stroke="#facc15"
            />
          </svg>
        </div>

        <div className="nf-content">
          <p className="nf-code">404</p>
          <h1 id="nf-title" className="nf-title">Oops! Page not found</h1>
          <p className="nf-sub">
            The page you’re looking for doesn’t exist or may have been moved.
            Try searching for what you need below or return to the homepage.
          </p>

          <form className="nf-search" onSubmit={handleSearch} role="search">
            <input
              ref={inputRef}
              type="search"
              className="nf-input"
              placeholder="Search our menu or site — e.g. 'Cappuccino'"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search site content"
            />
            <button type="submit" className="btn-primary">Search</button>
          </form>

          <div className="nf-actions">
            <Link to="/" className="btn-primary">← Back to Home</Link>
            <Link to="/menu" className="btn-ghost">Browse Menu</Link>
            <Link to="/contact" className="btn-ghost">Contact Support</Link>
          </div>

          <ul className="nf-suggestions" aria-label="Suggested links">
            <li><Link to="/menu">☕ Popular: Flat White</Link></li>
            <li><Link to="/about">ℹ️ About Kopeko</Link></li>
            <li><Link to="/contact">📞 Contact Us</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

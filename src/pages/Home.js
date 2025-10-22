import React from 'react';
import './Home.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


export default function Home({ onOrder }) {
  const featured = [
    {
      title: 'Americano',
      desc: 'Bold espresso lightened with hot water.',
      img: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'Cappuccino',
      desc: 'Silky foam and rich espresso.',
      img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'Fresh Pastries',
      desc: 'Baked daily with care.',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt3L4PNBoUQPqNS9YkYoNokNYxbIT9MiwUGA&s'
    }
  ];

  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-inner container">
          <div className="hero-content">
            <h1 className="hero-title">Kopeko Coffee — Crafted with Care</h1>
            <p className="hero-sub">Small-batch roasted beans, thoughtful recipes, and a welcoming space. Taste the difference.</p>
            <div className="hero-ctas">
              <button className="orderol-btn" onClick={onOrder}>Order Online</button>
              <a href="#menu" className="menu-btn">See the Menu</a>
            </div>
            <p className="hero-note">Open daily • Pickup &amp; Delivery • Local beans</p>
          </div>

          <div className="hero-media" aria-hidden="true">
            <div className="media-card">
              <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=60" alt="signature latte" />
              <div className="media-badge">Signature Latte</div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="featured container">
        <h2 className="section-title">Featured</h2>
        <p className="section-sub">Our most-loved drinks and treats — try one today.</p>

        <div className="cards-grid">
          {featured.map((it) => (
            <article key={it.title} className="card-item">
              <div className="card-media">
                <img src={it.img} alt={it.title} />
              </div>
              <div className="card-body">
                <h3>{it.title}</h3>
                <p className="muted">{it.desc}</p>
                <div className="card-actions">
                  <button class="order-btn" onClick={onOrder}>Order</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

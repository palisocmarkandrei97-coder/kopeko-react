import React from 'react';
import './About.css';

export default function About() {
  const team = [
    { name: 'Mark Andrei Palisoc', role: 'Head Roaster', bio: '10+ years roasting and experimenting with single-origin profiles.' },
    { name: 'Flores, Jayvie', role: 'Barista & Operations', bio: 'Runs daily bar operations and trains the team on brew techniques.' },
    { name: 'Daniel Casabon', role: 'Creative Director', bio: 'Designs menus, packaging, and our in-store experiences.' },
    { name: 'Jaimie Ann Lasic', role: 'Green Buyer', bio: 'Sourcing relationships and direct-trade partnerships.' }
  ];

  const timeline = [
    // timeline removed per design update
  ];

  const faq = [
    { q: 'Where do you source beans?', a: 'We buy direct from smallholders and co-ops in manila and palawan and select bisaya producers.' },
    { q: 'Do you offer subscriptions?', a: 'Yes — we offer weekly and monthly roaster subscriptions. Contact us to learn more.' }
  ];

  return (
    <main className="about-page container">
      <section className="about-hero">
        <div className="hero-inner">
          <div>
            <h1 className="title">Our story</h1>
            <p className="lead">Kopeko began with a simple idea: roast better coffee for the neighborhood. We source directly, roast small batches, and focus on flavor and hospitality.</p>
            <p className="muted">Founded 2025 • Family-owned • Community-focused</p>
          </div>
          <div className="hero-image" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=60" alt="coffee beans" />
          </div>
        </div>
      </section>

      <section className="mission">
        <h2>Our mission</h2>
        <p>We pursue clarity in every cup — from bean selection to brewing. We aim to create a welcoming space where great coffee and good company meet.</p>
      </section>

      {/* Milestones removed to simplify the page */}

      <section className="sourcing">
        <h2>Sourcing & Roasting</h2>
        <p>We work directly with producers to ensure fair pricing and traceability. Our roast profiles are developed to highlight origin characteristics, not to mask them.</p>
      </section>

      <section className="values">
        <h2>Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>Quality</h3>
            <p>Every batch is tasted, adjusted, and roasted to bring out unique flavors.</p>
          </div>
          <div className="value-card">
            <h3>Transparency</h3>
            <p>We share origin stories and roast profiles so customers know what they’re drinking.</p>
          </div>
          <div className="value-card">
            <h3>Community</h3>
            <p>We support local producers, host events, and donate to neighborhood causes.</p>
          </div>
        </div>
      </section>

      <section className="team">
        <h2>Meet the team</h2>
        <div className="team-list">
          {team.map((t) => (
            <div key={t.name} className="team-item">
              <div className="avatar" aria-hidden="true">{t.name.split(' ')[0][0]}</div>
              <div>
                <div className="team-name">{t.name}</div>
                <div className="team-role muted">{t.role}</div>
                <div className="team-bio">{t.bio}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="faq">
        <h2>FAQ</h2>
        <div className="faq-list">
          {faq.map(item => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="cta-inner">
          <h3>Visit us or order online</h3>
          <p className="muted">Open daily. Drop by for a tasting or subscribe to our monthly roast.</p>
          <div className="cta-actions">
            <a className="seemenu-btn" href="/menu">See Menu</a>
            <a className="git-btn" href="/contact">Get in touch</a>
          </div>
        </div>
      </section>
    </main>
  );
}

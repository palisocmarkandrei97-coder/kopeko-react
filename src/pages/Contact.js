import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // For now just show a success state (no network call)
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <main className="contact-page container">
      <div className="contact-grid">
        <section className="contact-info">
          <h1>Contact Us</h1>
          <p className="muted">Questions about orders, subscriptions, or events? Reach out — we’ll get back within 24 hours.</p>

          <div className="info-block">
            <h3>Visit</h3>
            <p>123 Brewha<br/>Diyanlang, City</p>
            <p className="muted">Open daily • 7:00 AM — 7:00 PM</p>
          </div>

          <div className="info-block">
            <h3>Contact</h3>
            <p>cappuccino assassino@kopeko.com<br/>+ 09987654321</p>
          </div>

          <div className="map-embed">
            <iframe
              title="Kopeko location"
              src="https://www.google.com/maps?q=123%20Brew%20Lane&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="contact-form">
          <form onSubmit={handleSubmit}>
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} required />

            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required />

            <label>Message</label>
            <textarea name="message" rows="6" value={form.message} onChange={handleChange} required />

            <div className="form-actions">
              <button className="message-btn" type="submit">Send message</button>
              {sent && <div className="sent">Message sent — thanks!</div>}
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

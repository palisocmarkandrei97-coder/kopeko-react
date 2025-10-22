import React, { useState } from 'react';
import './Reservation.css';

function Reservation() {
  const [form, setForm] = useState({ 
    name: '', email: '', phone: '', 
    party_size: 2, reservation_date: '', notes: '' 
  });
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error('Failed to submit');
      setStatus('success');
      setForm({ name: '', email: '', phone: '', party_size: 2, reservation_date: '', notes: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  return (
    <div className="reservation-page">
      <h2 className="reservation-title">✨ Make a Reservation</h2>
      <p className="reservation-subtitle">Book your table in just a few clicks</p>

      <form className="reservation-form" onSubmit={handleSubmit}>
        <label>
          Full Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>

        <label>
          Email Address
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>

        <label>
          Phone Number
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>

        <label>
          Party Size
          <input name="party_size" type="number" min="1" value={form.party_size} onChange={handleChange} required />
        </label>

        <label>
          Reservation Date & Time
          <input name="reservation_date" type="datetime-local" value={form.reservation_date} onChange={handleChange} required />
        </label>

        <label>
          Special Requests
          <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Let us know any preferences..." />
        </label>

        <div className="reservation-actions">
          <button type="submit" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Submitting...' : 'Reserve Table'}
          </button>

          {status === 'success' && <span className="success">✅ Reservation saved!</span>}
          {status === 'error' && <span className="error">❌ Failed to save. Try again.</span>}
        </div>
      </form>
    </div>
  );
}

export default Reservation;

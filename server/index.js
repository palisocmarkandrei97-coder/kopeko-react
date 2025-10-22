require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/reservations', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM reservations ORDER BY reservation_date ASC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

app.post('/api/reservations', async (req, res) => {
  try {
    const { name, email, phone, party_size, reservation_date, notes } = req.body;
    if (!name || !email || !reservation_date) return res.status(400).json({ error: 'missing fields' });
    const [result] = await db.query(
      'INSERT INTO reservations (name,email,phone,party_size,reservation_date,notes) VALUES (?,?,?,?,?,?)',
      [name, email, phone || null, party_size || 1, reservation_date, notes || null]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log('Server running on port', port));

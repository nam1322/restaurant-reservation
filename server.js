// server.js
require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  helmet({
    contentSecurityPolicy: false,   // Disable strict CSP
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: false
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Serve static frontend from ./public
app.use(express.static(path.join(__dirname, 'public')));

// Mongoose model
const reservationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now }
});
const Reservation = mongoose.model('Reservation', reservationSchema);

// Create reservation
app.post('/api/reservations', async (req, res) => {
  try {
    const { name, phone } = req.body;
    if (!name || !phone) return res.status(400).json({ message: 'Name and phone are required.' });
    if (!/^[0-9]{10}$/.test(String(phone))) return res.status(400).json({ message: 'Phone must be 10 digits.' });

    const r = new Reservation({ name, phone: String(phone) });
    await r.save();
    return res.status(201).json({ message: 'Reservation saved', id: r._id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// List reservations (for testing only — protect in production)
app.get('/api/reservations', async (req, res) => {
  try {
    const list = await Reservation.find().sort({ createdAt: -1 }).limit(200);
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// SPA fallback to index.html
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Connect to MongoDB and start server
const start = async () => {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI not set in environment. Create a .env file with MONGODB_URI.');
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error('MongoDB connection error', err);
    process.exit(1);
  }
};

start();

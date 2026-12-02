require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path'); // <-- Tambahan

// Import Routes
const kendaraanRoute = require('./routes/kendaraanRoute');
const authRoute = require('./routes/authRoute');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../../frontend'))); // <-- Tambahan

// Daftarkan Routes
app.use('/api/kendaraan', kendaraanRoute);
app.use('/api/auth', authRoute);

// Route tes API
app.get('/api', (req, res) => {
  res.json({ status: 'success', message: 'API Rent-Mobil berjalan!' });
});

// Jalankan Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
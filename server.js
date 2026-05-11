// app.js
const express = require('express');
const rateLimit = require('express-rate-limit');
const slowDown = require('express-slow-down'); // Pustaka untuk throttling

const app = express();
const port = 3000;

// Konfigurasi Throttling (Memperlambat request)
const apiSpeedLimiter = slowDown({
  windowMs: 15 * 60 * 1000, // Jendela waktu 15 menit
  delayAfter: 2, // 2 permintaan pertama dilayani tanpa penundaan
  delayMs: (hits) => (hits - 2) * 1000, // Permintaan ke-3 ditunda 1 detik, ke-4 ditunda 2 detik, dst.
});

// Konfigurasi Rate Limiting (Memblokir request)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 5, // Maksimal 5 permintaan per IP, setelah itu langsung diblokir (Error 429)
  message: 'Terlalu banyak permintaan, coba lagi setelah 15 menit.',
  standardHeaders: true,   
  legacyHeaders: false,    
});

// Terapkan throttling (slowDown) dan rate limit ke semua route /api
app.use('/api', apiSpeedLimiter, apiLimiter);

app.get('/', (req, res) => {
  res.send('Selamat datang di API!');
});

app.get('/api/test', (req, res) => {
  res.send('Rate limiting dan Throttling diterapkan pada rute ini.');
});

const loginLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, 
  max: 5, 
  message: 'Terlalu banyak percobaan login, coba lagi setelah 5 menit.',
});

app.post('/login', loginLimiter, (req, res) => {
  res.send('Percobaan login berhasil.');
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
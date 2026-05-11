// app.js
const express = require('express');
const rateLimit = require('express-rate-limit');

const app = express();
const port = 3000;

// Konfigurasi Rate Limiting 
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 5, // Maksimal 20 request per IP
  message: 'Terlalu banyak permintaan, coba lagi setelah 15 menit.',
  standardHeaders: true,   // Tambahkan RateLimit-* headers
  legacyHeaders: false,    // Nonaktifkan X-RateLimit-* headers
});

// Terapkan rate limit ke semua route /api
app.use('/api', apiLimiter);

// Rute utama (tanpa rate limit)
app.get('/', (req, res) => {
  res.send('Selamat datang di API!');
});

// Contoh rute API yang dilindungi rate limiting
app.get('/api/test', (req, res) => {
  res.send('Rate limiting diterapkan pada rute ini.');
});

// Rate Limiting khusus untuk login
const loginLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 menit
  max: 5, // Maksimal 5 percobaan
  message: 'Terlalu banyak percobaan login, coba lagi setelah 5 menit.',
});

// Rute login dengan rate limit khusus
app.post('/login', loginLimiter, (req, res) => {
  res.send('Percobaan login berhasil.');
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
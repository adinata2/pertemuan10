const express = require('express');
const rateLimit = require('express-rate-limit'); 
const axios = require('axios'); 

const app = express();
app.use(express.json()); 

// Menerapkan Rate Limiting 
const limiter = rateLimit({
    windowMs: 60 * 1000, //  waktu 1 menit 
    max: 5, // Maksimal 5 request per menit per IP 
    message: {
        error: "Terlalu banyak permintaan, coba lagi nanti.", 
    }
});

// Menggunakan limiter pada semua rute 
app.use(limiter);

// Endpoint POST /klasifikasi 
app.post('/klasifikasi', async (req, res) => {
    try {
        // Terima input dari client 
        const { ph, lembap_udara } = req.body; 

        // Kirim request ke Python ML Service 
        // Catatan: Ubah URL ke IP 103.147.92.133 jika mendeploy ke server kampus 
        const mlServiceUrl = 'http://127.0.0.1:5001/prediksi'; 
        const pythonResponse = await axios.post(mlServiceUrl, {
            ph: ph,
            lembap_udara: lembap_udara
        });

        // Kembalikan hasil prediksi ke client sesuai format JSON yang diminta 
        res.json({
            "input": { 
                "ph": ph, 
                "lembap_udara": lembap_udara 
            },
            "prediksi": pythonResponse.data.prediksi, 
            "model confidence": pythonResponse.data.nilai_confidence 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Gagal terhubung ke ML Service" });
    }
});

// Menjalankan server Node.js
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API Gateway berjalan di port ${PORT}`);
});
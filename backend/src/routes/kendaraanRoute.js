const express = require('express');
const router = express.Router();
const kendaraanController = require('../controllers/kendaraanController');
const upload = require('../middlewares/upload');
const authMiddleware = require('../middlewares/authMiddleware'); // Import satpam

// --- RUTE PUBLIK (Bisa diakses tanpa login) ---
router.get('/', kendaraanController.getAllKendaraan);
router.get('/:id', kendaraanController.getKendaraanById);

// --- RUTE ADMIN (Wajib Login / Bawa Token) ---
router.post('/', authMiddleware, kendaraanController.createKendaraan);
router.put('/:id', authMiddleware, kendaraanController.updateKendaraan);
router.delete('/:id', authMiddleware, kendaraanController.deleteKendaraan);

// Rute Foto (Juga wajib login)
router.post('/:id/foto', authMiddleware, upload.array('foto', 5), kendaraanController.uploadFoto);
router.delete('/foto/:fotoId', authMiddleware, kendaraanController.deleteFoto);

module.exports = router;
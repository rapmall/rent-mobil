const multer = require('multer');

// Simpan file sementara di memory (RAM), bukan di folder lokal
const storage = multer.memoryStorage();

// Filter: hanya izinkan file gambar
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Hanya file gambar yang diizinkan!'), false);
  }
};

// Batas ukuran file: 5MB
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

module.exports = upload;
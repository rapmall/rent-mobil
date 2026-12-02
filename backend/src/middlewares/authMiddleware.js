const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  // 1. Ambil header Authorization
  const authHeader = req.headers.authorization;

  // 2. Cek apakah ada header & formatnya "Bearer <token>"
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ status: 'error', message: 'Akses ditolak. Token tidak ditemukan.' });
  }

  // 3. Ambil token-nya saja
  const token = authHeader.split(' ')[1];

  try {
    // 4. Verifikasi token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Simpan data user di request agar bisa diakses controller
    next(); // Lanjut ke handler berikutnya
  } catch (error) {
    return res.status(401).json({ status: 'error', message: 'Token tidak valid atau sudah kadaluarsa.' });
  }
};

module.exports = authMiddleware;
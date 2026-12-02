const prisma = require('../lib/prisma');
const cloudinary = require('../lib/cloudinary');

// 1. Ambil semua kendaraan
exports.getAllKendaraan = async (req, res) => {
  try {
    const kendaraan = await prisma.kendaraan.findMany({
      include: { photos: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json({ status: 'success', data: kendaraan });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// 2. Ambil kendaraan berdasarkan ID
exports.getKendaraanById = async (req, res) => {
  try {
    const kendaraan = await prisma.kendaraan.findUnique({
      where: { id: req.params.id },
      include: { photos: true }
    });
    if (!kendaraan) {
      return res.status(404).json({ status: 'error', message: 'Kendaraan tidak ditemukan' });
    }
    res.json({ status: 'success', data: kendaraan });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// 3. Tambah kendaraan baru
exports.createKendaraan = async (req, res) => {
  try {
    const { nama, merk, tahun, platNomor, hargaSewa, deskripsi, transmisi, kapasitas } = req.body;
    
    const kendaraan = await prisma.kendaraan.create({
      data: {
        nama,
        merk,
        tahun: parseInt(tahun),
        platNomor,
        hargaSewa: parseInt(hargaSewa),
        deskripsi,
        transmisi,
        kapasitas: kapasitas ? parseInt(kapasitas) : null
      }
    });
    res.status(201).json({ status: 'success', data: kendaraan });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// 4. Update data kendaraan
exports.updateKendaraan = async (req, res) => {
  try {
    const { nama, merk, tahun, platNomor, hargaSewa, status, deskripsi, transmisi, kapasitas } = req.body;
    
    const kendaraan = await prisma.kendaraan.update({
      where: { id: req.params.id },
      data: {
        nama,
        merk,
        tahun: tahun ? parseInt(tahun) : undefined,
        platNomor,
        hargaSewa: hargaSewa ? parseInt(hargaSewa) : undefined,
        status,
        deskripsi,
        transmisi,
        kapasitas: kapasitas ? parseInt(kapasitas) : undefined
      }
    });
    res.json({ status: 'success', data: kendaraan });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// 5. Hapus kendaraan
exports.deleteKendaraan = async (req, res) => {
  try {
    await prisma.kendaraan.delete({
      where: { id: req.params.id }
    });
    res.json({ status: 'success', message: 'Kendaraan berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// 6. Upload Foto Kendaraan
exports.uploadFoto = async (req, res) => {
  try {
    const { id } = req.params; // ID kendaraan

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ status: 'error', message: 'Tidak ada file yang diunggah' });
    }

    const kendaraan = await prisma.kendaraan.findUnique({ where: { id } });
    if (!kendaraan) {
      return res.status(404).json({ status: 'error', message: 'Kendaraan tidak ditemukan' });
    }

    let uploadedFotos = [];

    // Looping jika upload lebih dari 1 foto
    for (let i = 0; i < req.files.length; i++) {
      // Ubah buffer file ke format Base64
      const fileBase64 = req.files[i].buffer.toString('base64');
      const dataUri = `data:${req.files[i].mimetype};base64,${fileBase64}`;

      // Upload ke Cloudinary
      const result = await cloudinary.uploader.upload(dataUri, {
        folder: 'rent-mobil', // Folder di Cloudinary
      });

      // Simpan URL dan public_id ke database
      const foto = await prisma.foto.create({
        data: {
          url: result.secure_url,
          publicId: result.public_id,
          kendaraanId: id,
          isPrimary: i === 0 // Foto pertama otomatis jadi primary
        },
      });
      
      uploadedFotos.push(foto);
    }

    res.status(201).json({ status: 'success', data: uploadedFotos });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// 7. Hapus Foto Kendaraan
exports.deleteFoto = async (req, res) => {
  try {
    const { fotoId } = req.params;

    const foto = await prisma.foto.findUnique({ where: { id: fotoId } });
    if (!foto) {
      return res.status(404).json({ status: 'error', message: 'Foto tidak ditemukan' });
    }

    // Hapus dari Cloudinary
    await cloudinary.uploader.destroy(foto.publicId);

    // Hapus dari Database
    await prisma.foto.delete({ where: { id: fotoId } });

    res.json({ status: 'success', message: 'Foto berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};
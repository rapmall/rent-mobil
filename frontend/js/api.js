// URL backend (ganti nanti saat deploy ke Render)
const API_BASE_URL = './api';

/**
 * Helper fetch dengan penanganan error yang lebih rapi
 */
async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Error ${res.status}`);
  }
  return data;
}

/**
 * Ambil semua kendaraan (publik)
 */
async function getKendaraanList() {
  const res = await apiFetch('/kendaraan');
  return res.data;
}

/**
 * Ambil detail satu kendaraan
 */
async function getKendaraanById(id) {
  const res = await apiFetch(`/kendaraan/${id}`);
  return res.data;
}

/**
 * Format angka ke Rupiah
 */
function formatRupiah(angka) {
  return 'Rp ' + Number(angka).toLocaleString('id-ID');
}

/**
 * Ambil foto utama (isPrimary) atau foto pertama
 */
function getFotoUtama(photos) {
  if (!photos || photos.length === 0) return null;
  const primary = photos.find(p => p.isPrimary);
  return primary ? primary.url : photos[0].url;
}
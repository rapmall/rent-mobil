// Ambil ID dari URL (?id=xxx)
const params = new URLSearchParams(window.location.search);
const idKendaraan = params.get('id');

const loadingEl = document.getElementById('detail-loading');
const contentEl = document.getElementById('detail-content');

/**
 * Render halaman detail
 */
function renderDetail(mobil) {
  const badgeClass = 
    mobil.status === 'TERSEDIA' ? 'badge-tersedia' :
    mobil.status === 'DISEWA' ? 'badge-disewa' : 'badge-perbaikan';

  // Foto utama
  const fotoUtama = getFotoUtama(mobil.photos);
  const mainImageHTML = fotoUtama
    ? `<img src="${fotoUtama}" alt="${mobil.nama}" class="detail-main-img">`
    : `<div class="detail-main-img detail-no-img">Tidak ada foto</div>`;

  // Galeri thumbnail
  const galeriHTML = (mobil.photos || []).map((foto, i) => `
    <img 
      src="${foto.url}" 
      alt="Foto ${i + 1}" 
      class="galeri-thumb ${i === 0 ? 'active' : ''}"
      data-url="${foto.url}"
    >
  `).join('');

  contentEl.innerHTML = `
    <div class="detail-grid">
      <div class="detail-gallery">
        ${mainImageHTML}
        ${mobil.photos && mobil.photos.length > 1 ? `<div class="galeri-thumbs">${galeriHTML}</div>` : ''}
      </div>
      <div class="detail-info">
        <span class="badge ${badgeClass}">${mobil.status}</span>
        <h1 class="detail-title">${mobil.nama}</h1>
        <p class="detail-sub">${mobil.merk} • ${mobil.tahun}</p>
        
        <p class="detail-price">${formatRupiah(mobil.hargaSewa)} <span>/ hari</span></p>

        <div class="detail-specs">
          <div class="spec-item">
            <span class="spec-label">TRANSMISI</span>
            <span class="spec-value">${mobil.transmisi || '-'}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">KAPASITAS</span>
            <span class="spec-value">${mobil.kapasitas ? mobil.kapasitas + ' kursi' : '-'}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">PLAT NOMOR</span>
            <span class="spec-value">${mobil.platNomor}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">TAHUN</span>
            <span class="spec-value">${mobil.tahun}</span>
          </div>
        </div>

        ${mobil.deskripsi ? `<div class="detail-desc"><h3>Deskripsi</h3><p>${mobil.deskripsi}</p></div>` : ''}

        <a href="https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20sewa%20${encodeURIComponent(mobil.nama)}" 
           target="_blank" 
           class="btn btn-primary btn-block">
          Sewa Sekarang →
        </a>
      </div>
    </div>
  `;

  // Aktifkan galeri klik thumbnail
  document.querySelectorAll('.galeri-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const newUrl = thumb.dataset.url;
      document.querySelector('.detail-main-img').src = newUrl;
      document.querySelectorAll('.galeri-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
}

/**
 * Load data detail
 */
async function loadDetail() {
  if (!idKendaraan) {
    loadingEl.textContent = 'ID kendaraan tidak ditemukan di URL.';
    return;
  }

  try {
    const mobil = await getKendaraanById(idKendaraan);
    loadingEl.style.display = 'none';
    contentEl.style.display = 'block';
    renderDetail(mobil);
  } catch (error) {
    loadingEl.textContent = `Gagal memuat detail: ${error.message}`;
  }
}

loadDetail();
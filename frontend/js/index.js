// Ambil elemen container katalog
const katalogGrid = document.getElementById('katalog-grid');

/**
 * Render kartu mobil ke dalam grid
 */
function renderKartuMobil(kendaraanList) {
  if (!kendaraanList || kendaraanList.length === 0) {
    katalogGrid.innerHTML = '<p class="empty">Belum ada mobil yang tersedia.</p>';
    return;
  }

  katalogGrid.innerHTML = kendaraanList.map(mobil => {
    const fotoUrl = getFotoUtama(mobil.photos);
    const gambarHTML = fotoUrl
      ? `<img src="${fotoUrl}" alt="${mobil.nama}" class="kartu-gambar">`
      : `<div class="kartu-gambar" style="display:flex;align-items:center;justify-content:center;color:#9ca3af;">Tidak ada foto</div>`;

    const badgeClass = 
      mobil.status === 'TERSEDIA' ? 'badge-tersedia' :
      mobil.status === 'DISEWA' ? 'badge-disewa' : 'badge-perbaikan';

    return `
      <div class="kartu-mobil">
        ${gambarHTML}
        <div class="kartu-body">
          <span class="badge ${badgeClass}">${mobil.status}</span>
          <h3 class="kartu-nama">${mobil.nama}</h3>
          <p class="kartu-info">
            ${mobil.merk} • ${mobil.tahun} • ${mobil.transmisi || '-'} • ${mobil.kapasitas || '-'} kursi
          </p>
          <p class="kartu-harga">${formatRupiah(mobil.hargaSewa)} <span>/ hari</span></p>
          <a href="detail.html?id=${mobil.id}" class="btn btn-primary btn-block">Lihat Detail</a>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Load data saat halaman dibuka
 */
async function loadKatalog() {
  try {
    const data = await getKendaraanList();
    renderKartuMobil(data);
  } catch (error) {
    katalogGrid.innerHTML = `<p class="empty">Gagal memuat data: ${error.message}</p>`;
  }
}

// Jalankan
loadKatalog();
import { halaman, halamanDari, menu } from './halaman.js';

/* Beri tahu CSS arah perpindahan halaman, lihat bagian "Pindah halaman" di style.css.
   Browser yang belum mendukung transisi antarhalaman tidak pernah mengirim kedua event ini */
function tandaiArah(transisi, urlAsal, urlTujuan) {
  const asal = halamanDari(urlAsal), tujuan = halamanDari(urlTujuan);
  const garuda = [asal, tujuan].includes(halaman.atas) && [asal, tujuan].includes(halaman.garuda);
  transisi.types.add(menu.indexOf(tujuan) < menu.indexOf(asal) ? 'mundur' : 'maju');
  if (garuda) transisi.types.add('garuda');
  return garuda;
}

export function pasangTransisi() {
  addEventListener('pageswap', e => {
    if (e.viewTransition && e.activation?.entry?.url) tandaiArah(e.viewTransition, location.href, e.activation.entry.url);
  });
  addEventListener('pagereveal', e => {
    const asal = window.navigation?.activation?.from?.url;
    const garuda = !!e.viewTransition && !!asal && tandaiArah(e.viewTransition, asal, location.href);
    // Garuda yang datang dari halaman sebelumnya tidak perlu animasi muncul lagi.
    document.documentElement.toggleAttribute('data-garuda-pindah', garuda);
  });
}

// Setiap halaman berada di direktori yang sama agar tautan relatif juga bekerja di subfolder.
// Alamatnya tanpa .html: server mencarikan lima-sila.html untuk /lima-sila.
export const menu = [
  { id: 'atas', label: 'Beranda', file: './', judul: 'Pancaku — Ruang Belajar Interaktif' },
  { id: 'sila', label: 'Lima Sila', file: 'lima-sila', judul: 'Lima Sila Pancasila', deskripsi: 'Kenali lambang, makna, dan contoh penerapan kelima sila dalam kehidupan sehari-hari dan teknologi.' },
  { id: 'garuda', label: 'Garuda', file: 'garuda', judul: 'Bedah Garuda Pancasila', deskripsi: 'Pilih bagian Garuda Pancasila untuk mengenal arti perisai, bulu, dan pita Bhinneka Tunggal Ika.' },
  { id: 'sejarah', label: 'Sejarah', file: 'sejarah', judul: 'Sejarah Pancasila', deskripsi: 'Telusuri lima peristiwa penting dalam perjalanan lahirnya Pancasila.' },
  { id: 'skala', label: 'Simulasi', file: 'simulasi', judul: 'Simulasi Dampak AI', deskripsi: 'Ubah jumlah pengguna dan tingkat kesalahan untuk melihat dampak sosial sebuah aplikasi.' },
  { id: 'kuis', label: 'Kuis', file: 'kuis', judul: 'Kuis Pancasila', deskripsi: 'Uji pemahamanmu tentang Pancasila dan etika teknologi lewat delapan soal beserta pembahasan.' }
];

export const halaman = Object.fromEntries(menu.map(item => [item.id, item]));

export function tautanSila(i) {
  return halaman.sila.file + '?sila=' + (i + 1);
}

export function halamanDari(url) {
  const nama = new URL(url).pathname.split('/').pop().replace(/\.html$/, '');
  return menu.find(item => item.file === nama) ?? halaman.atas;
}

export function halamanAktif() {
  return halamanDari(location.href);
}

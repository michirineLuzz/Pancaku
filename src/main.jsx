import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { halaman, menu, halamanAktif } from './halaman.js';
import { pasangTransisi } from './transisi.js';
import './style.css';

pasangTransisi();
const aktif = halamanAktif();
const lama = menu.find(item => item.id === location.hash.slice(1));

// Tautan lama yang masih memakai .html tetap terbuka, alamatnya saja yang dirapikan.
if (location.pathname.endsWith('.html')) history.replaceState(null, '', aktif.file + location.search + location.hash);

// Dukung tautan yang dibagikan sebelum materi dipisahkan.
if (aktif === halaman.atas && lama && lama !== aktif) {
  location.replace(lama.file);
} else {
  if (aktif !== halaman.atas) document.title = aktif.judul + ' — Pancaku';
  // Render langsung selesai, supaya transisi antarhalaman melihat isi halaman, bukan halaman kosong.
  const root = createRoot(document.getElementById('root'));
  flushSync(() => root.render(<StrictMode><App /></StrictMode>));
}

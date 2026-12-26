import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { menu } from './src/halaman.js';

// Tulis halaman materi dengan referensi aset hasil build yang sama seperti beranda.
// Tautan langsung bisa dibuka di hosting statis tanpa aturan pengalihan server.
const halamanMateri = {
  name: 'halaman-materi',
  apply: 'build',
  enforce: 'post',
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      // Vite membuang atribut blocking saat build. Tanpa itu transisi antarhalaman dimulai dari halaman kosong.
      const template = bundle['index.html'].source.replace('<script type="module"', '<script type="module" blocking="render"');
      bundle['index.html'].source = template;
      for (const { file, judul, deskripsi } of menu.slice(1)) {
        const source = template
          .replace(/<title>.*?<\/title>/, `<title>${judul} — Pancaku</title>`)
          .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${deskripsi}">`);
        this.emitFile({ type: 'asset', fileName: file + '.html', source });
      }
    }
  }
};

export default defineConfig({
  base: './',
  plugins: [react(), halamanMateri],
  // Untuk Cloudflare Tunnel: jalankan `npm run preview`, lalu arahkan cloudflared ke http://127.0.0.1:4303.
  // Kalau memakai domain sendiri, tambahkan domainnya ke allowedHosts.
  preview: { host: '127.0.0.1', port: 4303, strictPort: true, allowedHosts: ['.trycloudflare.com'] }
});

/* Gulir ke satu bagian halaman, tanpa animasi jika pengguna memilih kurangi gerakan */
export function gulirKe(id) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}

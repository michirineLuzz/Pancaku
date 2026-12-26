import { useEffect, useRef, useState } from 'react';

export const kurangiGerak = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Simpan posisi kursor (-1 sampai 1 dari tengah elemen) ke --mx dan --my, dipakai CSS untuk efek miring */
export function ikutiKursor(el, e) {
  if (!el || e.pointerType !== 'mouse' || kurangiGerak()) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
  el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
}

/* Untuk wadah kartu: yang miring hanya kartu di bawah kursor */
export const miringkanKartu = e => ikutiKursor(e.target.closest('.tab'), e);

/* true setelah elemen pertama kali masuk layar */
export function useMasukLayar(ref, ambang = 0.15) {
  const [masuk, setMasuk] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      setMasuk(true);
      obs.disconnect();
    }, { threshold: ambang });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, ambang]);
  return masuk;
}

/* Angka yang berhitung menuju target setiap kali target berubah */
export function useAngka(target, awal = target, ms = 600) {
  const [nilai, setNilai] = useState(awal);
  const kini = useRef(awal);
  useEffect(() => {
    const pasang = n => { kini.current = n; setNilai(n); };
    if (kurangiGerak()) { pasang(target); return; }
    const dari = kini.current;
    const mulai = performance.now();
    let id = requestAnimationFrame(function langkah(t) {
      const p = Math.min(1, Math.max(0, (t - mulai) / ms));
      pasang(Math.round(dari + (target - dari) * (1 - (1 - p) ** 3)));
      if (p < 1) id = requestAnimationFrame(langkah);
    });
    return () => cancelAnimationFrame(id);
  }, [target, ms]);
  return nilai;
}

/* Potongan kertas merah, putih, dan emas yang menyembur dari sebuah elemen.
   Mengembalikan fungsi untuk membersihkannya lebih awal */
export function konfeti(el, jumlah = 24, kuat = 1) {
  if (kurangiGerak()) return () => {};
  const r = el.getBoundingClientRect();
  const wadah = document.createElement('div');
  wadah.className = 'konfeti';
  wadah.setAttribute('aria-hidden', 'true');
  const acak = (a, b) => a + Math.random() * (b - a);
  const warna = ['#b32220', '#ffffff', '#e3a92f'];
  const selesai = Array.from({ length: jumlah }, (_, i) => {
    const k = document.createElement('i');
    k.style.cssText = `left:${acak(r.left, r.right)}px;top:${r.top + r.height / 2}px;background:${warna[i % 3]};width:${acak(6, 10)}px;height:${acak(9, 15)}px`;
    wadah.append(k);
    const x = acak(-130, 130) * kuat, naik = acak(70, 190) * kuat, putar = acak(-720, 720);
    return k.animate([
      { transform: 'none', opacity: 1, easing: 'cubic-bezier(.1,.7,.4,1)' },
      { transform: `translate(${x * 0.7}px, ${-naik}px) rotate(${putar * 0.5}deg)`, opacity: 1, offset: 0.35, easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: `translate(${x}px, ${260 * kuat}px) rotate(${putar}deg)`, opacity: 0 }
    ], { duration: acak(1100, 1900), fill: 'both' }).finished;
  });
  document.body.append(wadah);
  const hapus = () => wadah.remove();
  Promise.allSettled(selesai).then(hapus);
  return hapus;
}

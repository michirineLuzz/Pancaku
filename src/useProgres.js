import { useCallback, useEffect, useState } from 'react';
import { GARUDA, QUIZ, SILA, SIMBOL, TIMELINE } from './data.js';

const STORAGE = 'pancasila.belajar.v1';
export const kunciMateri = {
  sila: SILA.map((_, i) => i),
  garuda: [...GARUDA.map(g => g.bagian), ...SIMBOL.map((_, i) => 's' + i), 'pita'],
  sejarah: TIMELINE.map((_, i) => i),
  skala: ['dicoba'],
  kuis: ['selesai']
};
export const TOTAL = Object.fromEntries(Object.entries(kunciMateri).map(([id, list]) => [id, list.length]));
const totalSemua = Object.values(TOTAL).reduce((a, b) => a + b, 0);

function muat() {
  let data;
  try { data = JSON.parse(localStorage.getItem(STORAGE)); } catch { /* Mode privat */ }
  const dilihat = {};
  for (const [id, valid] of Object.entries(kunciMateri)) {
    const isi = data?.dilihat?.[id];
    dilihat[id] = Array.isArray(isi) ? [...new Set(isi.filter(k => valid.includes(k)))] : [];
  }
  const skor = data?.terbaik;
  const terbaik = Number.isInteger(skor) && skor >= 0 && skor <= QUIZ.length ? skor : null;
  return { dilihat, terbaik };
}

export function useProgres() {
  const [data, setData] = useState(muat);
  const [tersimpan, setTersimpan] = useState(true);
  useEffect(() => {
    // Halaman yang dipulihkan tombol Kembali bisa memuat progres lama.
    const pulihkan = e => {
      if (e.persisted || e.key === STORAGE) setData(muat());
    };
    window.addEventListener('pageshow', pulihkan);
    window.addEventListener('storage', pulihkan);
    return () => {
      window.removeEventListener('pageshow', pulihkan);
      window.removeEventListener('storage', pulihkan);
    };
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(data));
      setTersimpan(true);
    } catch { setTersimpan(false); }
  }, [data]);

  const tandai = useCallback((id, kunci, skor) => {
    setData(prev => {
      const { dilihat } = prev;
      const terbaik = id === 'kuis' ? Math.max(prev.terbaik ?? 0, skor) : prev.terbaik;
      if (dilihat[id].includes(kunci)) return terbaik === prev.terbaik ? prev : { dilihat, terbaik };
      return { dilihat: { ...dilihat, [id]: [...dilihat[id], kunci] }, terbaik };
    });
  }, []);

  const jumlah = Object.values(data.dilihat).reduce((n, isi) => n + isi.length, 0);
  const lanjut = Object.keys(TOTAL).find(id => data.dilihat[id].length < TOTAL[id]);
  return { ...data, tersimpan, tandai, lanjut, persen: Math.round(jumlah / totalSemua * 100) };
}

import { useEffect, useRef, useState } from 'react';
import { GARUDA, PITA, SIMBOL } from '../data.js';
import { useAngka } from '../efek.js';
import { TOTAL } from '../useProgres.js';
import GambarGaruda from './GambarGaruda.jsx';

/* 4 bagian di tubuh, 5 di perisai, 1 pita. Kunci "s0".."s4" = bidang perisai */
const KELOMPOK = [
  { nama: 'Bagian Garuda', isi: GARUDA.map(g => ({ ...g, kunci: g.bagian })) },
  { nama: 'Lambang pada perisai', isi: SIMBOL.map((s, i) => ({ ...s, kunci: 's' + i })) },
  { nama: 'Pita', isi: [{ ...PITA, kunci: 'pita' }] }
];
const SEMUA = KELOMPOK.flatMap(k => k.isi);
const PEMBUKA = { judul: 'Tanggal di balik bulu Garuda', teks: 'Tahukah kamu bahwa jumlah bulu Garuda melambangkan tanggal kemerdekaan Indonesia? Pilih bagian sayap, ekor, atau leher untuk mengungkapnya.' };

/* Berhitung dari nol. Pembaca layar langsung mendapat angka akhirnya */
function Angka({ ke }) {
  const n = useAngka(ke, 0, 900);
  return <p className="angka"><span aria-hidden="true">{n}</span><span className="sr">{ke}</span></p>;
}

export default function Garuda({ dilihat, tandai }) {
  const [terpilih, setTerpilih] = useState(() => {
    const bagian = new URLSearchParams(location.search).get('bagian');
    return SEMUA.some(b => b.kunci === bagian) ? bagian : null;
  });
  const info = SEMUA.find(b => b.kunci === terpilih) ?? PEMBUKA;
  const kotak = useRef(null);

  useEffect(() => {
    if (!terpilih) return;
    tandai('garuda', terpilih);
    if (matchMedia('(max-width: 820px)').matches) {
      kotak.current.scrollIntoView({ block: 'nearest' });
    }
  }, [terpilih, tandai]);

  const pilih = kunci => {
    const baru = terpilih === kunci ? null : kunci;
    setTerpilih(baru);
    history.replaceState(null, '', location.pathname + (baru ? '?bagian=' + baru : ''));
  };
  const kelas = kunci => ['pick', dilihat.includes(kunci) && 'seen', kunci === terpilih && 'on'].filter(Boolean).join(' ');

  return (
    <section id="garuda" className="dark">
      <div className="wrap">
        <p className="eyebrow">Lambang negara</p>
        <h1>Bedah Garuda Pancasila</h1>
        <div className="garuda-petunjuk">
          <p>Pilih bagian Garuda pada gambar atau gunakan tombol untuk membaca maknanya.</p>
          <strong>{dilihat.length} dari {TOTAL.garuda} bagian ditemukan</strong>
        </div>
        <div className="garuda-grid">
          <figure>
            <GambarGaruda terpilih={terpilih} onPilih={pilih} />
            <figcaption className="acuan">
              <a href={import.meta.env.BASE_URL + 'garuda-pancasila.svg'} target="_blank" rel="noopener noreferrer">Buka gambar penuh</a>
              <span aria-hidden="true"> / </span>
              <a href="https://bpip.go.id/public/buku/wp-content/uploads/2024/01/Garuda-Pancasila_Sejarah-Penciptaan-Lambang-Negara.pdf#page=154" target="_blank" rel="noopener noreferrer">Lihat acuan BPIP (PDF) ↗</a>
            </figcaption>
          </figure>
          <div className="gside">
            <div className="ginfo" ref={kotak} aria-live="polite">
              {info.angka && <Angka key={terpilih} ke={Number(info.angka)} />}
              <h3>{info.judul}</h3>
              <p>{info.teks}</p>
            </div>
            <div className="glist">
              {KELOMPOK.map(k => (
                <div key={k.nama}>
                  <h3>{k.nama}</h3>
                  <div>
                    {k.isi.map(b => (
                      <button key={b.kunci} className={kelas(b.kunci)} type="button" aria-pressed={b.kunci === terpilih} onClick={() => pilih(b.kunci)}>{b.judul}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

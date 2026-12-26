import { useRef, useState } from 'react';
import { GARUDA } from '../data.js';
import { konfeti } from '../efek.js';
import { halaman } from '../halaman.js';
import Ikon from './Ikon.jsx';

const angkaDari = bagian => GARUDA.find(g => g.bagian === bagian).angka;
const LEMBAR = [
  { bagian: 'sayap', nama: 'Sayap', arti: 'helai di tiap sayap, untuk tanggal 17' },
  { bagian: 'ekor', nama: 'Ekor', arti: 'helai di ekor, untuk bulan Agustus' },
  { bagian: 'pangkal', nama: 'Pangkal ekor', angka: 19, arti: 'helai di pangkal ekor, dua angka awal tahun' },
  { bagian: 'leher', nama: 'Leher', arti: 'helai di leher, dua angka akhir tahun' }
];

/* Kalender sobek: jumlah bulu Garuda membentuk tanggal proklamasi */
export default function Kalender() {
  const [terbuka, setTerbuka] = useState([]);
  const wadah = useRef(null);
  const lengkap = terbuka.length === LEMBAR.length;

  const sobek = bagian => {
    if (terbuka.includes(bagian)) { setTerbuka(terbuka.filter(b => b !== bagian)); return; }
    setTerbuka([...terbuka, bagian]);
    if (terbuka.length === LEMBAR.length - 1) konfeti(wadah.current, 70, 1.4);
  };

  return (
    <section className="kalender wrap">
      <h2>Tanggal di balik bulu Garuda</h2>
      <p className="sub">Buka keempat lembar kalender untuk menemukan tanggal proklamasi.</p>
      <div className="lembaran" ref={wadah}>
        {LEMBAR.map(({ bagian, nama, arti, angka }) => {
          const buka = terbuka.includes(bagian);
          return (
            <button key={bagian} type="button" className={buka ? 'sobekan buka' : 'sobekan'} aria-expanded={buka} onClick={() => sobek(bagian)}>
              <span className="kepala">{nama}</span>
              <span className="isi" aria-hidden={!buka}><b>{angka ?? angkaDari(bagian)}</b> {arti}</span>
              <span className={'lembar bulu-' + bagian} aria-hidden={buka}><span>Berapa helai bulunya?</span></span>
            </button>
          );
        })}
      </div>
      <p className="temuan" aria-live="polite">
        {lengkap ? <><strong>17 Agustus 1945</strong>, hari proklamasi kemerdekaan Indonesia.</> : `${terbuka.length} dari ${LEMBAR.length} lembar dibuka`}
      </p>
      <a className="btn ghost" href={halaman.garuda.file}>Bedah Garuda lebih lengkap <Ikon nama="kanan" /></a>
    </section>
  );
}

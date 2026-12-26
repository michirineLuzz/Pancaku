import { useRef, useState } from 'react';
import { SILA } from '../data.js';
import { kurangiGerak, useMasukLayar } from '../efek.js';
import { tautanSila } from '../halaman.js';
import Ikon from './Ikon.jsx';

const URUTAN = ['Satu', 'Dua', 'Tiga', 'Empat', 'Lima'];

/* Teks Pancasila menyala kata demi kata, seperti dibacakan saat upacara */
export default function BacaTeks() {
  const [diam] = useState(kurangiGerak);
  const [baris, setBaris] = useState(diam ? SILA.length : 0); // sila yang sedang dibaca
  const [jeda, setJeda] = useState(false);
  const [sorot, setSorot] = useState(null); // sila yang ditunjuk pengunjung
  const daftar = useRef(null);
  const masuk = useMasukLayar(daftar, 0.35);
  const selesai = baris >= SILA.length;
  const tampil = sorot ?? Math.min(baris, SILA.length - 1);

  const tombol = () => {
    if (!selesai) { setJeda(!jeda); return; }
    setBaris(0);
    setJeda(false);
  };
  const [ikon, label] = selesai ? ['ulang', 'Baca dari awal'] : jeda ? ['putar', 'Lanjutkan'] : ['jeda', 'Jeda'];
  const kelas = i => i < baris ? 'sudah' : i === baris && masuk ? 'sedang' : undefined;

  return (
    <section className="dark baca">
      <div className="wrap">
        <div className="baca-samping">
          <h2>Teks Pancasila</h2>
          <div className={`baca-lambang warna-${tampil + 1}`} aria-hidden="true">
            <span key={tampil} className="lambang" style={{ '--pos': tampil * 25 + '%' }} />
          </div>
          {!diam && <button className="btn ghost" type="button" onClick={tombol}><Ikon nama={ikon} /> {label}</button>}
        </div>
        <ol ref={daftar} className={jeda ? 'jeda' : undefined} onPointerLeave={() => setSorot(null)}>
          {SILA.map((s, i) => (
            <li key={s.no} className={kelas(i)}>
              <a href={tautanSila(i)} onPointerEnter={() => setSorot(i)} onFocus={() => setSorot(i)} onBlur={() => setSorot(null)}>
                <b>{URUTAN[i]}</b>
                <span className="kalimat">
                  <span style={{ '--lama': s.nama.length * 60 + 'ms' }} onAnimationEnd={() => setBaris(i + 1)}>{s.nama.replace('/', '/\u200B')}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

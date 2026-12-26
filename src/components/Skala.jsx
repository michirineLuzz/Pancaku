import { memo, useState } from 'react';
import { useAngka } from '../efek.js';

const TITIK = 1000;
const angka = n => n.toLocaleString('id-ID');

/* Urutan acak tetap, supaya titik yang kena tidak melompat-lompat saat digeser.
   URUTAN[i] = giliran titik ke-i berubah merah */
const URUTAN = (() => {
  let benih = 1945;
  const acak = () => (benih = (benih * 48271) % 2147483647);
  const urutan = new Array(TITIK);
  Array.from({ length: TITIK }, (_, i) => ({ i, k: acak() }))
    .sort((a, b) => a.k - b.k)
    .forEach((o, giliran) => { urutan[o.i] = giliran; });
  return urutan;
})();

const Kerumunan = memo(function Kerumunan({ kena }) {
  return (
    <svg viewBox="0 0 400 250" aria-hidden="true">
      {URUTAN.map((giliran, i) => (
        <circle key={i} cx={(i % 40) * 10 + 5} cy={Math.floor(i / 40) * 10 + 5} r="3.4" className={giliran < kena ? 'kena' : undefined} />
      ))}
    </svg>
  );
});

/* Dibulatkan ke dua angka penting, misalnya 12.589 jadi 13.000 */
function jumlahPengguna(pangkat) {
  const mentah = 10 ** pangkat;
  const p = 10 ** (Math.floor(Math.log10(mentah)) - 1);
  return Math.round(mentah / p) * p;
}

function putusan(korban) {
  if (korban < 50) return 'Masih mungkin ditinjau satu per satu.';
  if (korban < 5000) return 'Sudah terlalu banyak untuk dicek manual. Butuh pengujian sebelum rilis.';
  return 'Skala sebesar ini butuh audit etika, pengawasan manusia, dan jalur keberatan.';
}

export default function Skala({ tandai }) {
  const [pangkat, setPangkat] = useState(4);
  const [err, setErr] = useState(1);
  const pengguna = jumlahPengguna(pangkat);
  const korban = Math.round((pengguna * err) / 100);
  const korbanTampil = useAngka(korban, korban, 350);

  return (
    <section id="skala" className="alt" onChange={() => tandai('skala', 'dicoba')}>
      <div className="wrap">
        <p className="eyebrow">Simulasi dampak AI</p>
        <h1>Satu baris kode, jutaan orang</h1>
        <p className="sub">Geser salah satu pengatur untuk melihat berapa orang yang bisa terdampak ketika aplikasi membuat kesalahan.</p>
        <div className="sim">
          <div className="sim-controls">
            <label htmlFor="users"><span>Jumlah pengguna</span> <output htmlFor="users">{angka(pengguna)}</output></label>
            <input type="range" id="users" min="3" max="7" step="0.1" value={pangkat} aria-valuetext={angka(pengguna) + ' pengguna'} onChange={e => setPangkat(+e.target.value)} />
            <label htmlFor="err"><span>Tingkat kesalahan sistem</span> <output htmlFor="err">{angka(err)}%</output></label>
            <input type="range" id="err" min="0.1" max="10" step="0.1" value={err} onChange={e => setErr(+e.target.value)} />
            <p className="big">{angka(korbanTampil)}</p>
            <p>orang terkena dampak kesalahan.</p>
            <p className="verdict">{putusan(korban)}</p>
          </div>
          <figure className="crowd">
            <Kerumunan kena={Math.round((err * TITIK) / 100)} />
            <figcaption>{`Setiap titik mewakili rata-rata ${angka(pengguna / TITIK)} pengguna. Titik merah menunjukkan pengguna yang terdampak.`}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

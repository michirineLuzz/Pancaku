import { useState } from 'react';
import Garuda from './components/Garuda.jsx';
import Hero from './components/Hero.jsx';
import Kuis from './components/Kuis.jsx';
import LimaSila from './components/LimaSila.jsx';
import Sejarah from './components/Sejarah.jsx';
import Skala from './components/Skala.jsx';
import Topbar from './components/Topbar.jsx';
import Ikon from './components/Ikon.jsx';
import { useProgres } from './useProgres.js';
import { SILA } from './data.js';
import { halaman, menu, tautanSila, halamanAktif } from './halaman.js';

const aktif = halamanAktif();
const nomor = Number(new URLSearchParams(location.search).get('sila'));
const awal = SILA.findIndex(s => s.no === nomor);

function NavigasiMateri() {
  const i = menu.indexOf(aktif);
  const sebelum = menu[i - 1];
  const sesudah = menu[i + 1] ?? halaman.atas;
  return (
    <nav className="wrap antar-halaman" aria-label="Pindah materi">
      <a href={sebelum.file} rel="prev"><Ikon nama="kiri" /> {sebelum.label}</a>
      <a href={sesudah.file} rel="next">{sesudah.label} <Ikon nama="kanan" /></a>
    </nav>
  );
}

function Materi({ progres }) {
  const { dilihat, tandai, terbaik } = progres;
  const [sila, setSila] = useState({ i: Math.max(0, awal), arah: 0 });

  const pilihSila = (i, arah) => {
    setSila({ i, arah });
    history.replaceState(null, '', tautanSila(i));
    tandai('sila', i);
  };

  switch (aktif.id) {
    case 'sila':
      return <LimaSila aktif={sila.i} arah={sila.arah} onPilih={pilihSila} dilihat={dilihat.sila} tandai={tandai} />;
    case 'garuda':
      return <Garuda dilihat={dilihat.garuda} tandai={tandai} />;
    case 'sejarah':
      return <Sejarah dilihat={dilihat.sejarah} tandai={tandai} />;
    case 'skala':
      return <Skala tandai={tandai} />;
    case 'kuis':
      return <Kuis tandai={tandai} terbaik={terbaik} />;
    default:
      return <Hero progres={progres} />;
  }
}

export default function App() {
  const progres = useProgres();
  const beranda = aktif.id === 'atas';
  return (
    <>
      <Topbar aktif={aktif.id} progres={progres} />
      <main>
        <Materi progres={progres} />
      </main>
      {!beranda && <NavigasiMateri />}
      <footer className="foot">
        <div className="wrap">
          <a className="kembali" href={beranda ? '#atas' : halaman.atas.file} aria-label="Kembali ke beranda"><Ikon nama={beranda ? 'atas' : 'rumah'} /></a>
          <p className="made">Dibuat oleh</p>
          <p className="names">Dhea Margaretha Hutabarat (2605181117) &amp; Theresia Rachel Manullang (2605181122) | TRPL 1B</p>
          <p className="small">Politeknik Negeri Medan. Materi dikembangkan dari makalah Kelompok 2, “Tanggung Jawab Moral Software Developer terhadap Dampak Sosial Aplikasi Berbasis AI”.</p>
        </div>
      </footer>
    </>
  );
}

import { useRef } from 'react';
import { QUIZ } from '../data.js';
import { ikutiKursor, miringkanKartu, useMasukLayar } from '../efek.js';
import panorama from '../assets/latar-nusantara.webp';
import { halaman, menu, tautanSila } from '../halaman.js';
import { kunciMateri, TOTAL } from '../useProgres.js';
import BacaTeks from './BacaTeks.jsx';
import Bendera from './Bendera.jsx';
import Ikon from './Ikon.jsx';
import GambarGaruda from './GambarGaruda.jsx';
import Kalender from './Kalender.jsx';
import Latihan from './Latihan.jsx';

function bukaMateri(id, dilihat) {
  const berikut = kunciMateri[id].find(k => !dilihat.includes(k));
  const file = halaman[id].file;
  if (berikut === undefined) return file;
  if (id === 'sila') return tautanSila(berikut);
  if (!dilihat.length) return file;
  if (id === 'garuda') return file + '?bagian=' + berikut;
  if (id === 'sejarah') return file + '?peristiwa=' + (berikut + 1);
  return file;
}

function keterangan(id, jumlah, terbaik) {
  if (id === 'kuis') return terbaik === null ? QUIZ.length + ' soal' : `Skor terbaik ${terbaik}/${QUIZ.length}`;
  if (id === 'skala') return jumlah ? 'Sudah dicoba' : 'Dampak AI';
  const unit = { sila: 'sila', garuda: 'bagian', sejarah: 'peristiwa' };
  return (jumlah ? jumlah + ' dari ' : '') + TOTAL[id] + ' ' + unit[id];
}

export default function Hero({ progres }) {
  const { lanjut, dilihat, persen } = progres;
  const kartuRef = useRef(null);
  const kartuMasuk = useMasukLayar(kartuRef);
  const tujuan = lanjut ? bukaMateri(lanjut, dilihat[lanjut]) : halaman.sila.file;
  const selesai = menu.slice(1).filter(({ id }) => dilihat[id].length === TOTAL[id]).length;
  return (
    <>
      <section className="hero" id="atas" onPointerMove={e => ikutiKursor(e.currentTarget, e)}>
        <div className="wrap hero-text">
          <p className="eyebrow"><span className="merah-putih" aria-hidden="true" /> Ruang Belajar Interaktif</p>
          <h1><span>Pancaku</span></h1>
          <p className="lead">Dari musyawarah di kelas hingga etika AI, temukan makna lima sila Pancasila dalam keseharianmu.</p>
          <div className="hero-cta">
            <a className="btn" href={tujuan}>{persen === 100 ? 'Ulangi Materi' : persen > 0 ? 'Lanjut Belajar' : 'Mulai Jelajah'} <Ikon nama="kanan" /></a>
            <a className="btn ghost" href={halaman.kuis.file}><Ikon nama="kuis" /> Coba Kuis</a>
          </div>
        </div>
        <div className="panorama">
          <Bendera src={panorama} />
          <GambarGaruda sampul />
        </div>
      </section>
      <section className="materi wrap">
        <h2 className="ornamen">Jelajahi Materi</h2>
        {persen > 0 && <div className="ringkas-progres">
          <span>{selesai} dari {menu.length - 1} materi selesai</span>
          <progress value={persen} max="100" aria-label="Progres belajar" />
          <b>{persen}%</b>
        </div>}
        <nav className={kartuMasuk ? 'tabs dicap' : 'tabs menunggu'} aria-label="Pilihan materi" ref={kartuRef} onPointerMove={miringkanKartu}>
          {menu.slice(1).map(({ id, label }, i) => (
            <a key={id} className="tab" href={bukaMateri(id, dilihat[id])} style={{ '--urut': i }}>
              <span className="nomor" aria-hidden="true">0{i+1}</span>
              {dilihat[id].length === TOTAL[id] && <span className="dibaca" role="img" aria-label="Selesai"><Ikon nama="cek" size={14} /></span>}
              <span className={'lambang ikon-' + id} />
              <span className="nama-materi">{label} <Ikon nama="kanan" size={17} /></span>
              <span className="info-materi">{keterangan(id, dilihat[id].length, progres.terbaik)}</span>
            </a>
          ))}
        </nav>
      </section>
      <BacaTeks />
      <Latihan />
      <Kalender />
    </>
  );
}

import { useState } from 'react';
import { SILA } from '../data.js';
import { tautanSila } from '../halaman.js';
import Ikon from './Ikon.jsx';

const situasi = [
  {
    cerita: 'Kelasmu ingin memilih tujuan studi wisata. Semua siswa diberi kesempatan menyampaikan usul sebelum kelas mengambil keputusan bersama.',
    sila: 3, alasan: 'Memberi ruang bagi setiap orang untuk berpendapat lalu mengambil keputusan bersama merupakan bentuk musyawarah.'
  },
  {
    cerita: 'Sekolah meminjamkan laptop kepada siswa yang belum punya perangkat agar semua bisa mengikuti pelajaran daring.',
    sila: 4, alasan: 'Pembagian fasilitas sesuai kebutuhan membantu setiap siswa mendapat kesempatan belajar yang adil.'
  },
  {
    cerita: 'Temanmu meminta waktu untuk beribadah saat kalian mengerjakan tugas kelompok. Kalian sepakat beristirahat sejenak.',
    sila: 0, alasan: 'Menghormati waktu ibadah teman memberi ruang bagi setiap orang untuk menjalankan keyakinannya.'
  },
  {
    cerita: 'Di grup kelas, seorang teman diejek karena penampilannya. Kamu menghentikan ejekan itu dan menanyakan keadaannya secara pribadi.',
    sila: 1, alasan: 'Menolak perundungan dan menunjukkan empati adalah cara menjaga martabat sesama manusia.'
  },
  {
    cerita: 'Saat pentas sekolah, kelompokmu memadukan tarian dari beberapa daerah dalam satu pertunjukan bertema Indonesia.',
    sila: 2, alasan: 'Merayakan perbedaan budaya dalam satu karya bersama memperkuat persatuan Indonesia.'
  }
];

export default function Latihan() {
  const [nomor, setNomor] = useState(0);
  const [pilihan, setPilihan] = useState(null);
  const { cerita, sila, alasan } = situasi[nomor];
  const tepat = pilihan === sila;
  const berikut = () => {
    setNomor((nomor + 1) % situasi.length);
    setPilihan(null);
  };
  return (
    <section className="latihan" aria-labelledby="judul-latihan">
      <div className="wrap">
        <div className="cerita">
          <p className="eyebrow">Latihan singkat</p>
          <h2 id="judul-latihan">Sila mana yang paling sesuai?</h2>
          <p className="contoh-situasi" aria-live="polite">{cerita}</p>
          <div className="ganti-situasi">
            <span>Situasi {nomor + 1} dari {situasi.length}</span>
            <button type="button" onClick={berikut}>Situasi lain <Ikon nama="kanan" size={17} /></button>
          </div>
        </div>
        <div className="jawab-sila">
          <div className="opsi-sila" role="group" aria-labelledby="judul-latihan">
            {SILA.map((s, i) =>
              <button key={s.no} type="button" className={'warna-' + s.no}
                aria-pressed={pilihan === i} aria-label={`Sila ${s.no}, ${s.nama}`}
                onClick={() => setPilihan(i)}>
                <span className="lambang" style={{ '--pos': i * 25 + '%' }} />
                Sila {s.no}
              </button>
            )}
          </div>
          <div className="respon" aria-live="polite">
            {pilihan === null
              ? <p>Pilih salah satu lambang untuk memeriksa jawabanmu.</p>
              : <>
                <strong>{tepat ? 'Tepat!' : 'Belum tepat.'} Jawabannya sila ke-{sila + 1}.</strong>
                <p>{alasan}</p>
                <a href={tautanSila(sila)}>Pelajari sila ke-{sila + 1} <Ikon nama="kanan" size={16} /></a>
              </>}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { SILA } from '../data.js';
import Ikon from './Ikon.jsx';
import { miringkanKartu } from '../efek.js';
import { gulirKe } from '../gulir.js';

const namaPendek = ['Ketuhanan', 'Kemanusiaan', 'Persatuan', 'Kerakyatan', 'Keadilan Sosial'];

export default function LimaSila({ aktif, arah, onPilih, dilihat, tandai }) {
  const s = SILA[aktif];
  const tabRef = useRef([]);
  const panelRef = useRef(null);
  const sentuh = useRef(null);

  useEffect(() => {
    if (dilihat.includes(aktif)) return;
    // Tautan dari perisai dan tombol belajar sudah menyebut sila yang dipilih.
    if (new URLSearchParams(location.search).get('sila') === String(aktif + 1)) {
      tandai('sila', aktif);
      return;
    }
    // Untuk kunjungan biasa, tunggu sampai panel benar-benar dibaca.
    let timer;
    const obs = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (entry.intersectionRatio >= 0.25) {
        timer = setTimeout(() => tandai('sila', aktif), 1200);
      }
    }, { threshold: 0.25 });
    obs.observe(panelRef.current);
    return () => {
      clearTimeout(timer);
      obs.disconnect();
    };
  }, [aktif, dilihat, tandai]);

  const geser = d => {
    const n = (aktif + d + SILA.length) % SILA.length;
    onPilih(n, d);
    return n;
  };
  const tombolPanah = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    tabRef.current[geser(d)].focus();
  };
  const akhirSentuh = e => {
    if (!sentuh.current) return;
    const dx = e.changedTouches[0].clientX - sentuh.current.clientX;
    const dy = e.changedTouches[0].clientY - sentuh.current.clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy))) geser(dx < 0 ? 1 : -1);
    sentuh.current = null;
  };
  const pilih = i => {
    onPilih(i, i >= aktif ? 1 : -1);
    gulirKe(matchMedia('(max-width: 700px)').matches ? 'panel' : 'sila');
  };

  return (
    <section id="sila">
      <div className="wrap">
        <h1 className="ornamen">Lima Sila Pancasila</h1>
        <p className="sub">Pilih lambang untuk mengenal makna dan penerapan setiap sila.</p>
        <div className="tabs" role="tablist" aria-label="Pilih sila" onKeyDown={tombolPanah} onPointerMove={miringkanKartu}>
          {SILA.map((t, i) => (
            <button
              key={t.no} ref={el => { tabRef.current[i] = el; }}
              className="tab" role="tab" type="button"
              aria-controls="panel" aria-label={`Sila ${t.no}, ${t.nama}${dilihat.includes(i) ? ', sudah dilihat' : ''}`}
              style={{ '--urut': i }}
              aria-selected={i === aktif} tabIndex={i === aktif ? 0 : -1}
              onClick={() => pilih(i)}
            >
              <span className="nomor">0{t.no}</span>
              {dilihat.includes(i) && <span className="dibaca"><Ikon nama="cek" size={14} /></span>}
              <span className="lambang" style={{ '--pos': i * 25 + '%' }} />
              <span>{namaPendek[i]}</span>
            </button>
          ))}
        </div>
        <article
          className={`panel warna-${aktif + 1}`} id="panel" role="tabpanel" aria-labelledby="pTitle" ref={panelRef}
          style={{ '--dir': arah * 28 + 'px' }}
          onTouchStart={e => { sentuh.current = e.touches[0]; }} onTouchEnd={akhirSentuh}
        >
          {/* Warna sila menyebar dari kartu yang dipilih */}
          {arah !== 0 && <span key={'warna' + aktif} className="siram" style={{ '--x': aktif * 20 + 10 + '%' }} />}
          <div className="pager">
            <span>{dilihat.length} dari 5 sila dipelajari</span>
            <button type="button" aria-label="Sila sebelumnya" onClick={() => geser(-1)}><Ikon nama="kiri" /></button>
            <button type="button" aria-label="Sila berikutnya" onClick={() => geser(1)}><Ikon nama="kanan" /></button>
          </div>
          <div key={aktif} className={arah ? 'swap' : ''}>
            <p className="bunyi">{s.bunyi.replace(', simbol: ', ' · ')}</p>
            <h3 id="pTitle">{s.nama.replace('/', '/\u200B')}</h3>
            <p className="makna">{s.makna}</p>
            <div className="cols">
              <div>
                <h4>Nilai yang terkandung</h4>
                <ul className="nilai">{s.nilai.map(n => <li key={n}>{n}</li>)}</ul>
              </div>
              <div><h4>Contoh sehari-hari</h4><p>{s.contoh}</p></div>
            </div>
            <div className="ai">
              <div><h4>Di dunia AI dan aplikasi</h4><p>{s.ai}</p></div>
              <div><h4>Tanyakan sebelum rilis</h4><p className="refleksi">{s.tanya}</p></div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

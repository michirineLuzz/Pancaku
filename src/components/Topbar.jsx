import { useEffect, useRef, useState } from 'react';
import { TOTAL } from '../useProgres.js';
import { QUIZ } from '../data.js';
import { halaman, menu } from '../halaman.js';
import Ikon from './Ikon.jsx';

export default function Topbar({ aktif, progres }) {
  const { dilihat, persen, terbaik, tersimpan } = progres;
  const [panel, setPanel] = useState(null);
  const header = useRef(null);
  const tombol = useRef(null);
  const buka = (id, e) => {
    tombol.current = e.currentTarget;
    setPanel(panel === id ? null : id);
  };
  useEffect(() => {
    if (!panel) return;
    const desktop = matchMedia('(min-width: 981px)');
    const tutupNav = () => setPanel(null);
    desktop.addEventListener('change', tutupNav);
    function luar(e) { if (!header.current.contains(e.target)) setPanel(null); }
    function tutup(e) {
      if (e.key === 'Escape') { setPanel(null); tombol.current?.focus(); }
    }
    document.addEventListener('pointerdown', luar);
    document.addEventListener('focusin', luar);
    document.addEventListener('keydown', tutup);
    return () => {
      desktop.removeEventListener('change', tutupNav);
      document.removeEventListener('pointerdown', luar);
      document.removeEventListener('focusin', luar);
      document.removeEventListener('keydown', tutup);
    };
  }, [panel]);

  return (
    <header className="topbar" ref={header} onClick={e => { if (e.target.closest('a')) setPanel(null); }}>
      <div className="wrap bar-inner">
        <a href={halaman.atas.file} className="brand">Pancaku</a>
        <div className="nav-area">
          <button type="button" className="mobile-menu" aria-label="Menu utama" aria-expanded={panel === 'nav'} aria-controls="nav" onClick={e => buka('nav', e)}>
            <Ikon nama={panel === 'nav' ? 'tutup' : 'menu'} size={23} />
          </button>
          <nav id="nav" className={panel === 'nav' ? 'nav open' : 'nav'} aria-label="Navigasi utama">
            {menu.map(({ id, label, file }) => (
              <a key={id} href={file} aria-current={aktif === id ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
        </div>
        <div className="progress-area">
          <button className="progress" type="button" aria-controls="rincian" aria-expanded={panel === 'progres'} onClick={e => buka('progres', e)}>
            <span className="donut" style={{ '--pct': persen + '%' }} />
            <span>Progres <b>{persen}%</b></span><Ikon nama="bawah" size={15} />
          </button>
          <div className="pop" id="rincian" hidden={panel !== 'progres'}>
            <h3>Progres belajar</h3>
            {menu.slice(1).map(({ id, label, file }) =>
              <a key={id} href={file}>
                {label}
                <span>{dilihat[id].length === TOTAL[id] && <Ikon nama="cek" size={16} />}{dilihat[id].length} / {TOTAL[id]}</span>
              </a>
            )}
            {terbaik !== null && <strong>Skor terbaik {terbaik}/{QUIZ.length}</strong>}
            <p>{tersimpan ? 'Progres tersimpan di browser ini.' : 'Penyimpanan diblokir. Progres hanya tersedia selama halaman ini terbuka.'}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

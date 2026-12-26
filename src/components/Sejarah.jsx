import { Fragment, useEffect, useState } from 'react';
import { TIMELINE } from '../data.js';
import { TOTAL } from '../useProgres.js';
import Ikon from './Ikon.jsx';

const tujuan = Number(new URLSearchParams(location.search).get('peristiwa')) - 1;

function Peristiwa({ e, id, urut, dilihat, onBuka, awal }) {
  const [sejakAwal] = useState(dilihat); // garisnya ikut tergambar saat halaman dibuka
  const [terbuka, setTerbuka] = useState(awal);
  const klik = () => {
    setTerbuka(!terbuka);
    onBuka();
  };
  return (
    <li className={dilihat ? sejakAwal ? 'terisi awal' : 'terisi' : undefined} style={{ '--urut': urut }}>
      <button className={dilihat ? 'node seen' : 'node'} type="button" aria-expanded={terbuka} aria-controls={id} onClick={klik}>
        <b>{e.tgl}</b><small>{e.singkat}</small><Ikon nama="tambah" />
      </button>
      <div className={terbuka ? 'tl-detail open' : 'tl-detail'} id={id} aria-hidden={!terbuka}>
        <div><h3>{e.judul}</h3><p>{e.teks}</p></div>
      </div>
    </li>
  );
}

export default function Sejarah({ dilihat, tandai }) {
  useEffect(() => {
    if (!TIMELINE[tujuan]) return;
    tandai('sejarah', tujuan);
    document.getElementById('tl' + tujuan)?.parentElement.scrollIntoView({ block: 'nearest' });
  }, [tandai]);
  return (
    <section id="sejarah">
      <div className="wrap">
        <p className="eyebrow">Sejarah</p>
        <h1>Perjalanan lahirnya Pancasila</h1>
        <p className="sub">Ketuk satu peristiwa untuk membaca ceritanya. <strong>{`${dilihat.length} dari ${TOTAL.sejarah} peristiwa dibuka`}</strong></p>
        <ol className="tl">
          {TIMELINE.map((e, i) => (
            <Fragment key={e.tgl}>
              {i === TIMELINE.length - 1 && <li className="jeda" style={{ '--urut': i }}>Hampir 71 tahun kemudian</li>}
              <Peristiwa e={e} id={'tl' + i} awal={i === tujuan} urut={i === TIMELINE.length - 1 ? i + 1 : i} dilihat={dilihat.includes(i)} onBuka={() => tandai('sejarah', i)} />
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}

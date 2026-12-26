import { useState } from 'react';
import { GARUDA, PITA, SILA } from '../data.js';
import { halaman, tautanSila } from '../halaman.js';

// Koordinat viewBox SVG setelah titik awal horizontal digeser ke nol.
const perisai = [
  'M242.3 282.8H311.3L311.5 334.6C311.5 350 300.8 371.5 276.9 378.8C252.9 371.4 242.2 350 242.2 334.6Z',
  'M311.5 317.3H368.5V335.8C368.5 371.9 340.1 421.8 276.9 439.1V378.8C300.8 371.5 311.5 350 311.5 334.6Z',
  'M276.8 214.8H368.4V312.3H311.3V282.8H276.8Z',
  'M185.2 214.8H276.8V282.8H242.3V312.3H185.2Z',
  'M185.1 317.3H242.2V334.6C242.2 350 252.9 371.4 276.9 378.8V439.1C213.4 421.9 185.1 371.9 185.1 335.8Z'
];
const tubuh = {
  garis: 'M184.6 309H242.2V321H184.6Z M311.5 309H369V321H311.5Z',
  sayap: 'M53 5Q-16 49 8 235Q36 396 176 384L189 357L184 215H218L224 201Q194 210 183 184C167 145 131 173 67 91Q42 50 53 5Z M501 5Q570 49 546 235Q518 396 378 384L365 357L370 215H336L330 201Q360 210 371 184C387 145 423 173 487 91Q512 50 501 5Z',
  leher: 'M194 142V81L309 49L345 212L330 215H221L232 176L252 135Z',
  ekor: 'M224 414Q277 455 329 414L346 516Q277 544 206 516Z M196 545Q277 578 357 545L380 590L277 597L174 590Z',
  pita: 'M29 448L63 444L47 413Q88 434 107 465L131 470L172 499Q277 561 382 499L423 470L447 465Q466 434 507 413L491 444L525 448L466 500L422 495Q277 628 132 495L88 500Z'
};
const pusat = {
  garis: '277px 315px', sayap: '277px 203px', leher: '274px 149px', ekor: '277px 515px', pita: '277px 510px',
  s0: '277px 326px', s1: '325px 370px', s2: '325px 265px', s3: '228px 265px', s4: '228px 370px'
};
const nama = { ...Object.fromEntries(GARUDA.map(g => [g.bagian, g.judul])), pita: PITA.judul };
// Salinan SVG lambang negara dari situs lokal Jelajah Pancasila (/pancasila/src/assets/garuda.svg).
const gambar = import.meta.env.BASE_URL + 'garuda-pancasila.svg';

export default function GambarGaruda({ sampul = false, terpilih, onPilih }) {
  const [sorot, setSorot] = useState(null);
  const aktif = sorot || terpilih;
  const bidang = (kunci, d, i) => {
    const judul = i === undefined ? nama[kunci] : `Sila ${i+1}, ${SILA[i].nama}`;
    const area = <path className="bidang" data-part={kunci} d={d}><title>{judul}</title></path>;
    if (sampul) {
      return <a key={kunci} aria-label={'Buka ' + judul} href={tautanSila(i)}>{area}</a>;
    }
    return (
      <g key={kunci} onPointerEnter={e => { if (e.pointerType === 'mouse') setSorot(kunci); }}
        onPointerLeave={() => setSorot(null)} onClick={() => onPilih(kunci)}>
        {area}
      </g>
    );
  };

  return (
    <div className={sampul ? 'garuda-sampul' : 'gbox'}>
      <svg viewBox="0 0 553.9 595.3" role={sampul ? 'group' : 'img'} aria-label="Lambang negara Garuda Pancasila dengan perisai dan pita Bhinneka Tunggal Ika">
        <image href={gambar} width="553.9" height="595.3" className={aktif ? 'redup' : ''} />
        {aktif && <>
          <clipPath id="sorotan"><path d={tubuh[aktif] ?? perisai[Number(aktif.slice(1))]} /></clipPath>
          {/* key membuat animasinya berjalan lagi setiap ganti bagian */}
          <g key={aktif} className="terangkat" style={{ transformOrigin: pusat[aktif] }} pointerEvents="none">
            <image href={gambar} width="553.9" height="595.3" clipPath="url(#sorotan)" />
            {aktif === 'garis' && <path d={tubuh.garis} fill="#ffde6b" opacity=".75" />}
          </g>
        </>}
        {sampul
          ? <a href={halaman.garuda.file} aria-label="Jelajahi Garuda Pancasila"><rect width="553.9" height="595.3" fill="transparent"><title>Jelajahi Garuda Pancasila</title></rect></a>
          : Object.entries(tubuh).map(([kunci, d]) => bidang(kunci, d))}
        {perisai.map((d, i) => bidang('s' + i, d, i))}
      </svg>
    </div>
  );
}

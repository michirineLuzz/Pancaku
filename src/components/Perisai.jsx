import { SILA } from '../data.js';

/* Perisai Garuda, dipakai di hero dan di gambar Garuda.
   Indeks bidang sama dengan SILA: 0 bintang, 1 rantai, 2 beringin, 3 banteng, 4 padi kapas */
const TEPI = 'M8 8H192V130Q192 200 100 234Q8 200 8 130Z';
const BIDANG = [
  { d: 'M71 82H129V118Q129 139 100 150Q71 139 71 118Z', x: 80, y: 91, s: 40 },
  { d: 'M100 112H192V240H100Z', x: 130, y: 124, s: 52 },
  { d: 'M100 8H192V112H100Z', x: 122, y: 18, s: 62 },
  { d: 'M8 8H100V112H8Z', x: 16, y: 18, s: 62 },
  { d: 'M8 112H100V240H8Z', x: 15, y: 122, s: 54 }
];

/* propsBidang(i): atribut tambahan untuk bidang sila ke-i
   propsGaris: atribut garis khatulistiwa. Tanpa ini garisnya tidak bisa diklik */
export default function Perisai({ idClip, propsBidang, propsGaris }) {
  const bidang = i => {
    const b = BIDANG[i];
    const { className = '', ...props } = propsBidang(i);
    return (
      <g key={i} className={`q q${i} ${className}`} {...props}>
        <path d={b.d} fill={SILA[i].latar} />
        <use href={'#' + SILA[i].sym} x={b.x} y={b.y} width={b.s} height={b.s} />
        <path className="ring" d={b.d} />
      </g>
    );
  };
  return (
    <>
      <clipPath id={idClip}><path d={TEPI} /></clipPath>
      <path className="tepi" d={TEPI} fill="#1B0A0C" stroke="#fff" strokeWidth="14" strokeLinejoin="round" paintOrder="stroke" />
      <g clipPath={`url(#${idClip})`}>
        {[3, 2, 4, 1].map(bidang)}
        <g {...(propsGaris ?? { pointerEvents: 'none' })}>
          <rect x="0" y="100" width="200" height="24" fill="transparent" />
          <rect x="0" y="108" width="200" height="8" fill="#1B0A0C" />
        </g>
      </g>
      <path d={TEPI} fill="none" stroke="#1B0A0C" strokeWidth="6" strokeLinejoin="round" pointerEvents="none" />
      {bidang(0)}
    </>
  );
}

/* Gambar kelima simbol sila. Dipakai ulang lewat <use href="#sym-..."> */
export function SpriteSimbol() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <symbol id="sym-star" viewBox="0 0 100 100">
        <polygon fill="#EDB321" points="50,6 60.9,37.4 94.1,38.1 67.6,58.2 77.3,90 50,71 22.7,90 32.4,58.2 5.9,38.1 39.1,37.4"/>
      </symbol>
      <symbol id="sym-rantai" viewBox="0 0 100 100">
        <g fill="none" stroke="#EDB321" strokeWidth="3.6">
          <circle cx="50.0" cy="14.0" r="7.6"/>
          <rect x="56.2" y="9.6" width="13.6" height="13.6" transform="rotate(-68.8 63.0 16.4)"/>
          <circle cx="74.3" cy="23.4" r="7.6"/>
          <rect x="75.4" y="27.2" width="13.6" height="13.6" transform="rotate(-26.5 82.2 34.0)"/>
          <circle cx="85.8" cy="46.7" r="7.6"/>
          <rect x="77.8" y="53.1" width="13.6" height="13.6" transform="rotate(15.9 84.6 59.9)"/>
          <circle cx="78.7" cy="71.7" r="7.6"/>
          <rect x="62.2" y="73.8" width="13.6" height="13.6" transform="rotate(58.2 69.0 80.6)"/>
          <circle cx="56.6" cy="85.4" r="7.6"/>
          <rect x="36.6" y="78.6" width="13.6" height="13.6" transform="rotate(100.6 43.4 85.4)"/>
          <circle cx="31.0" cy="80.6" r="7.6"/>
          <rect x="14.5" y="64.9" width="13.6" height="13.6" transform="rotate(142.9 21.3 71.7)"/>
          <circle cx="15.4" cy="59.9" r="7.6"/>
          <rect x="7.4" y="39.9" width="13.6" height="13.6" transform="rotate(185.3 14.2 46.7)"/>
          <circle cx="17.8" cy="34.0" r="7.6"/>
          <rect x="18.9" y="16.6" width="13.6" height="13.6" transform="rotate(227.6 25.7 23.4)"/>
          <circle cx="37.0" cy="16.4" r="7.6"/>
        </g>
      </symbol>
      <symbol id="sym-beringin" viewBox="0 0 100 100">
        <path fill="#6B3F1D" d="M43 50H57L58 74Q62 86 78 92H22Q38 86 42 74Z"/>
        <path d="M27 58V80M35 60V84M65 60V84M73 58V80" stroke="#6B3F1D" strokeWidth="2.6" strokeLinecap="round" fill="none"/>
        <g fill="#1F6B45">
          <circle cx="50" cy="24" r="17"/><circle cx="31" cy="31" r="15"/><circle cx="69" cy="31" r="15"/>
          <circle cx="19" cy="47" r="14"/><circle cx="81" cy="47" r="14"/><circle cx="38" cy="49" r="14"/>
          <circle cx="62" cy="49" r="14"/><circle cx="50" cy="42" r="15"/>
        </g>
      </symbol>
      <symbol id="sym-banteng" viewBox="0 0 100 100">
        <g fill="#fff">
          <path d="M36 25C22 30 12 22 14 6C5 18 5 40 33 40Z"/><path d="M64 25C78 30 88 22 86 6C95 18 95 40 67 40Z"/>
        </g>
        <g fill="#1B0A0C">
          <path d="M33 42Q18 38 10 48Q20 58 35 51Z"/><path d="M67 42Q82 38 90 48Q80 58 65 51Z"/>
          <path d="M31 28Q50 15 69 28Q72 42 66 56L64 78Q62 92 50 93Q38 92 36 78L34 56Q28 42 31 28Z"/>
        </g>
        <g fill="#fff">
          <path d="M38 47L46 51L39 54Z"/><path d="M62 47L54 51L61 54Z"/>
          <ellipse cx="44" cy="81" rx="2.6" ry="3.6"/><ellipse cx="56" cy="81" rx="2.6" ry="3.6"/>
        </g>
      </symbol>
      <symbol id="sym-padi" viewBox="0 0 100 100">
        <g fill="none" stroke="#1F6B45" strokeWidth="3.4" strokeLinecap="round">
          <path d="M62 95Q42 82 40 70Q36 40 18 14"/><path d="M38 95Q58 82 63 66Q70 46 80 20"/>
          <path d="M66 58L52 46M71 44L88 50"/>
        </g>
        <g fill="#E3A414">
          <ellipse cx="35.0" cy="74.0" rx="3.6" ry="7" transform="rotate(-38 35.0 74.0)"/>
          <ellipse cx="45.0" cy="71.0" rx="3.6" ry="7" transform="rotate(26 45.0 71.0)"/>
          <ellipse cx="29.7" cy="64.3" rx="3.6" ry="7" transform="rotate(-38 29.7 64.3)"/>
          <ellipse cx="39.7" cy="61.3" rx="3.6" ry="7" transform="rotate(26 39.7 61.3)"/>
          <ellipse cx="24.8" cy="54.7" rx="3.6" ry="7" transform="rotate(-38 24.8 54.7)"/>
          <ellipse cx="34.8" cy="51.7" rx="3.6" ry="7" transform="rotate(26 34.8 51.7)"/>
          <ellipse cx="20.4" cy="45.0" rx="3.6" ry="7" transform="rotate(-38 20.4 45.0)"/>
          <ellipse cx="30.4" cy="42.0" rx="3.6" ry="7" transform="rotate(26 30.4 42.0)"/>
          <ellipse cx="16.9" cy="35.3" rx="3.6" ry="7" transform="rotate(-38 16.9 35.3)"/>
          <ellipse cx="26.9" cy="32.3" rx="3.6" ry="7" transform="rotate(26 26.9 32.3)"/>
          <ellipse cx="14.4" cy="25.7" rx="3.6" ry="7" transform="rotate(-38 14.4 25.7)"/>
          <ellipse cx="24.4" cy="22.7" rx="3.6" ry="7" transform="rotate(26 24.4 22.7)"/>
          <ellipse cx="13.2" cy="16.0" rx="3.6" ry="7" transform="rotate(-38 13.2 16.0)"/>
          <ellipse cx="23.2" cy="13.0" rx="3.6" ry="7" transform="rotate(26 23.2 13.0)"/>
        </g>
        <g>
          <g transform="translate(79 20) scale(1.1)"><path d="M-9 3Q-12 14 0 14Q12 14 9 3L0 8Z" fill="#1F6B45"/><g fill="#fff" stroke="#1F6B45" strokeWidth="1.8"><circle cx="-6" cy="0" r="6.5"/><circle cx="6" cy="0" r="6.5"/><circle cx="0" cy="-6" r="7"/></g></g><g transform="translate(55 42) scale(0.95)"><path d="M-9 3Q-12 14 0 14Q12 14 9 3L0 8Z" fill="#1F6B45"/><g fill="#fff" stroke="#1F6B45" strokeWidth="1.8"><circle cx="-6" cy="0" r="6.5"/><circle cx="6" cy="0" r="6.5"/><circle cx="0" cy="-6" r="7"/></g></g><g transform="translate(86 48) scale(0.95)"><path d="M-9 3Q-12 14 0 14Q12 14 9 3L0 8Z" fill="#1F6B45"/><g fill="#fff" stroke="#1F6B45" strokeWidth="1.8"><circle cx="-6" cy="0" r="6.5"/><circle cx="6" cy="0" r="6.5"/><circle cx="0" cy="-6" r="7"/></g></g><g transform="translate(70 70) scale(0.9)"><path d="M-9 3Q-12 14 0 14Q12 14 9 3L0 8Z" fill="#1F6B45"/><g fill="#fff" stroke="#1F6B45" strokeWidth="1.8"><circle cx="-6" cy="0" r="6.5"/><circle cx="6" cy="0" r="6.5"/><circle cx="0" cy="-6" r="7"/></g></g>
        </g>
      </symbol>
    </svg>
  );
}

export default function Simbol({ sym, className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <use href={'#' + sym} />
    </svg>
  );
}

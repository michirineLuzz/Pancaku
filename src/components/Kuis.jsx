import { useEffect, useRef, useState } from 'react';
import { QUIZ } from '../data.js';
import { konfeti, useAngka } from '../efek.js';
import Ikon from './Ikon.jsx';

const SESI = 'pancasila.kuis.v1';

function muatPutaran() {
  try {
    const data = JSON.parse(sessionStorage.getItem(SESI));
    if (Number.isInteger(data?.no) && data.no >= 0 && data.no <= QUIZ.length &&
        Array.isArray(data.jawaban) && [data.no, data.no + 1].includes(data.jawaban.length) &&
        data.jawaban.every((k, i) => Number.isInteger(k) && QUIZ[i]?.o[k] !== undefined)) {
      return data;
    }
  } catch { /* Kuis tetap bisa digunakan jika penyimpanan diblokir. */ }
  return { no: 0, jawaban: [] };
}

function pesanHasil(skor) {
  const pct = skor / QUIZ.length;
  if (pct === 1) return { judul: 'Sempurna!', teks: 'Kamu paham Pancasila luar dan dalam. Bagikan ke temanmu.' };
  if (pct >= 0.6) return { judul: 'Bagus sekali!', teks: 'Pemahamanmu sudah kuat. Jelajahi lagi bagian sila untuk menyempurnakannya.' };
  return { judul: 'Ayo coba lagi!', teks: 'Tidak apa-apa. Jelajahi bagian lima sila dan Garuda, lalu coba kuisnya lagi.' };
}

function Hasil({ skor, onUlang, jawaban }) {
  const { judul, teks } = pesanHasil(skor);
  const heading = useRef(null);
  const skorTampil = useAngka(skor, 0, 900);
  useEffect(() => { heading.current.focus(); }, []);
  useEffect(() => {
    if (skor / QUIZ.length >= 0.6) return konfeti(heading.current, skor === QUIZ.length ? 120 : 50, 1.8);
  }, [skor]);
  return (
    <div className="quiz result">
      <p className="score-big" aria-label={`Skor ${skor} dari ${QUIZ.length}`}>{`${skorTampil}/${QUIZ.length}`}</p>
      <h3 ref={heading} tabIndex={-1}>{judul}</h3>
      <p>{teks}</p>
      {skor < QUIZ.length && <details className="review">
        <summary>Bahas jawaban yang keliru ({QUIZ.length - skor})</summary>
        {QUIZ.map((q, i) => jawaban[i] !== q.a && (
          <div key={i}>
            <h4>{i + 1}. {q.t}</h4>
            <p>Jawabanmu — {q.o[jawaban[i]]}</p>
            <strong>Jawaban benar — {q.o[q.a]}</strong>
            <p>{q.e}</p>
          </div>
        ))}
      </details>}
      <button className="btn" type="button" onClick={onUlang}><Ikon nama="ulang" /> Main lagi</button>
    </div>
  );
}

export default function Kuis({ tandai, terbaik }) {
  const [{ no, jawaban }, setKuis] = useState(muatPutaran);
  const [putaran, setPutaran] = useState(0); // berapa kali "Main lagi" ditekan
  const lanjutRef = useRef(null);
  const soalRef = useRef(null);
  const bagianRef = useRef(null);

  const q = QUIZ[no];
  const pilihan = jawaban[no];
  const terjawab = pilihan !== undefined;
  const skor = jawaban.filter((k, i) => k === QUIZ[i].a).length;
  const terakhir = no === QUIZ.length - 1;

  useEffect(() => {
    try {
      sessionStorage.setItem(SESI, JSON.stringify({ no, jawaban }));
    } catch { /* Sesi hanya tersedia di halaman ini. */ }
  }, [no, jawaban]);

  useEffect(() => {
    if (terjawab) lanjutRef.current?.focus();
    else if (no > 0) soalRef.current?.focus();
  }, [terjawab, no]);

  /* Setelah "Main lagi", kembali ke awal kuis supaya soal pertama tidak tertutup header */
  useEffect(() => {
    if (!putaran) return;
    soalRef.current?.focus({ preventScroll: true });
    bagianRef.current.scrollIntoView({ behavior: 'instant' });
  }, [putaran]);

  const jawab = (k, tombol) => {
    if (k === q.a) konfeti(tombol);
    setKuis({ no, jawaban: [...jawaban, k] });
  };
  const lanjut = () => {
    if (terakhir) tandai('kuis', 'selesai', skor);
    setKuis({ no: no + 1, jawaban });
  };
  const ulang = () => { setKuis({ no: 0, jawaban: [] }); setPutaran(putaran + 1); };

  const kelasBar = i => {
    if (i < jawaban.length) return jawaban[i] === QUIZ[i].a ? 'ok' : 'no';
    return i === no ? 'now' : undefined;
  };
  const kelasOpsi = k => {
    if (terjawab && k === q.a) return 'opt ok';
    return terjawab && k === pilihan ? 'opt no' : 'opt';
  };

  return (
    <section id="kuis" ref={bagianRef}>
      <div className="wrap">
        <div className="quiz-intro">
          <p className="eyebrow">Uji pemahaman</p>
          <h1>Kuis Kilat</h1>
          <p className="sub">Delapan soal singkat dengan pembahasan langsung di setiap soal.</p>
          {terbaik !== null && <p className="terbaik"><Ikon nama="piala" /> Skor terbaik {terbaik}/{QUIZ.length}</p>}
        </div>
        {no >= QUIZ.length ? <Hasil skor={skor} jawaban={jawaban} onUlang={ulang} /> : (
          <div className="quiz">
            <ol className="qbar" aria-hidden="true">
              {QUIZ.map((_, i) => <li key={i} className={kelasBar(i)} style={{ '--urut': i }} />)}
            </ol>
            <p className="qhead">{`Soal ${no + 1} dari ${QUIZ.length}. Skor: ${skor}`}</p>
            <div key={no} className="swap">
              <h3 ref={soalRef} tabIndex={-1}>{q.t}</h3>
              <div className="opts">
                {q.o.map((teks, k) => (
                  <button key={k} className={kelasOpsi(k)} type="button" disabled={terjawab} onClick={e => jawab(k, e.currentTarget)}>{teks}</button>
                ))}
              </div>
            </div>
            <p className="fb" aria-live="polite">{terjawab && (pilihan === q.a ? 'Benar! ' : 'Belum tepat. ') + q.e}</p>
            {terjawab && <button className="btn" type="button" ref={lanjutRef} onClick={lanjut}>{terakhir ? 'Lihat hasil' : 'Soal berikutnya'}</button>}
          </div>
        )}
      </div>
    </section>
  );
}

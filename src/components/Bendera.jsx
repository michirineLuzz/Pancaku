import { useEffect, useRef } from 'react';
import { kurangiGerak } from '../efek.js';

/* Mengibarkan bendera di panorama. Gambar aslinya digambar ulang dengan WebGL,
   lalu hanya bagian bendera yang digelombangkan. Kalau WebGL tidak ada, gambar diamnya tetap tampil. */

/* Batas bendera pada gambar berukuran 1500 x 600: [x, tepi atas, batas merah-putih].
   Gelombang memudar di bawah batas itu supaya gunung dan Borobudur tidak ikut bergerak */
const BATAS = [
  [510, 462, 468], [600, 356, 412], [705, 290, 366], [830, 262, 352], [900, 218, 358],
  [1050, 178, 360], [1200, 158, 350], [1330, 142, 310], [1420, 95, 280], [1500, 50, 262]
];
const LEBAR = 250, TINGGI = 100;

function bobotBendera() {
  const data = new Uint8Array(LEBAR * TINGGI);
  const halus = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let px = 0; px < LEBAR; px++) {
    const x = (px + 0.5) / LEBAR * 1500;
    const i = BATAS.findIndex(b => b[0] >= x);
    if (i < 1) continue;
    const [a, b] = [BATAS[i - 1], BATAS[i]];
    const t = (x - a[0]) / (b[0] - a[0]);
    const atas = a[1] + (b[1] - a[1]) * t, tengah = a[2] + (b[2] - a[2]) * t;
    for (let py = 0; py < TINGGI; py++) {
      const y = (py + 0.5) / TINGGI * 600;
      data[py * LEBAR + px] = 255 * halus(510, 720, x) * halus(atas - 42, atas - 6, y) * (1 - halus(tengah, tengah + 58, y));
    }
  }
  return data;
}

const VERTEX = `attribute vec2 p; varying vec2 uv;
void main(){ uv = vec2(p.x, -p.y) * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
const FRAGMENT = `precision highp float;
varying vec2 uv; uniform sampler2D gambar, bobot; uniform float t;
void main(){
  float m = texture2D(bobot, uv).r;
  float s = uv.x * 2.5 - uv.y * .8;
  float a = s * 8. - t * 2.1, b = s * 15. - t * 3.3 + uv.y * 7.;
  vec2 geser = vec2(cos(b) * .0025, sin(a) * .011 + sin(b) * .004) * m;
  vec3 c = texture2D(gambar, uv + geser).rgb;
  c *= 1. + (cos(a) * .10 + cos(b) * .05) * m * m * m;
  gl_FragColor = vec4(c, 1.);
}`;

function siapkan(canvas, img) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [jenis, kode] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const sh = gl.createShader(jenis);
    gl.shaderSource(sh, kode);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  const tekstur = (unit, nama, isi) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    isi();
    gl.uniform1i(gl.getUniformLocation(prog, nama), unit);
  };
  tekstur(0, 'gambar', () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img));
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  tekstur(1, 'bobot', () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, LEBAR, TINGGI, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, bobotBendera()));

  const waktu = gl.getUniformLocation(prog, 't');
  return {
    ukur() {
      const w = Math.min(img.naturalWidth, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio)));
      canvas.width = w;
      canvas.height = Math.round(w * canvas.clientHeight / canvas.clientWidth);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    gambar(detik) {
      gl.uniform1f(waktu, detik);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}

export default function Bendera({ src }) {
  const imgRef = useRef(null);
  const wadahRef = useRef(null);

  useEffect(() => {
    if (kurangiGerak()) return;
    const img = imgRef.current;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    let id = 0, batal = false, pengamat = [];
    const berhenti = () => { cancelAnimationFrame(id); id = 0; };

    img.decode().then(() => {
      if (batal) return;
      wadahRef.current.append(canvas);
      const layar = siapkan(canvas, img);
      if (!layar) { canvas.remove(); return; }
      const putar = ms => { layar.gambar(ms / 1000); id = requestAnimationFrame(putar); };
      const ukuran = new ResizeObserver(() => { layar.ukur(); layar.gambar(performance.now() / 1000); });
      /* Berhenti menggambar saat hero tidak terlihat */
      const terlihat = new IntersectionObserver(([e]) => {
        berhenti();
        if (e.isIntersecting) id = requestAnimationFrame(putar);
      });
      canvas.addEventListener('webglcontextlost', () => { pengamat.forEach(o => o.disconnect()); berhenti(); canvas.remove(); });
      ukuran.observe(canvas);
      terlihat.observe(canvas);
      pengamat = [ukuran, terlihat];
    }).catch(() => { /* Gambar gagal dimuat, tidak ada yang dikibarkan */ });

    return () => {
      batal = true;
      pengamat.forEach(o => o.disconnect());
      berhenti();
      canvas.remove();
    };
  }, []);

  return (
    <div className="bendera" ref={wadahRef}>
      <img ref={imgRef} src={src} fetchPriority="high" alt="" />
    </div>
  );
}

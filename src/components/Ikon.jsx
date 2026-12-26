const bentuk = {
  rumah: 'M3 10l9-8 9 8v11h-6v-7H9v7H3Z',
  kanan: 'M4 12h16m-7-7 7 7-7 7',
  kiri: 'M20 12H4m7-7-7 7 7 7',
  atas: 'M12 20V4m-7 7 7-7 7 7',
  bawah: 'm6 9 6 6 6-6',
  menu: 'M3 5h18M3 12h18M3 19h18',
  tutup: 'M5 5l14 14M19 5 5 19',
  cek: 'm4 12 5 5L20 6',
  kuis: 'M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8.5 14l2.5 2.5 4.5-5',
  buku: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  piala: 'M6 3h12v5c0 5-2 8-6 8S6 13 6 8V3ZM6 5H2q0 7 5 7M18 5h4q0 7-5 7m-5 4v5m-4 0h8',
  tambah: 'M4 12h16M12 4v16',
  jeda: 'M8 5v14M16 5v14',
  putar: 'M7 4l13 8-13 8Z',
  ulang: 'M3 4v6h6M3 10a9 9 0 1 1 2 8'
};

export default function Ikon({ nama, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={bentuk[nama]} />
    </svg>
  );
}

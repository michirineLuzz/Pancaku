/* Semua isi konten ada di sini. Mau ubah teks? Cukup edit file ini. */

/* latar = warna bidang sila itu di perisai Garuda */
export const SILA = [
  {
    no: 1, latar: "#1B0A0C", sym: "sym-star",
    nama: "Ketuhanan Yang Maha Esa",
    bunyi: "Sila pertama, simbol: bintang",
    makna: "Bangsa Indonesia percaya dan bertakwa kepada Tuhan sesuai agama dan kepercayaannya masing-masing, serta saling menghormati satu sama lain.",
    nilai: ["Iman dan takwa", "Toleransi", "Kejujuran", "Integritas"],
    contoh: "Menghargai teman yang beribadah dengan cara berbeda dan tidak memaksakan keyakinan kepada siapa pun.",
    ai: "Developer jujur mencatat tingkat error model dan keterbatasan datanya. Risiko tidak disembunyikan, hasil evaluasi tidak dimanipulasi demi memenuhi target.",
    tanya: "Sudahkah aku jujur soal batas kemampuan sistem ini?"
  },
  {
    no: 2, latar: "#C4161C", sym: "sym-rantai",
    nama: "Kemanusiaan yang Adil dan Beradab",
    bunyi: "Sila kedua, simbol: rantai",
    makna: "Setiap manusia dihargai martabatnya, diperlakukan adil, dan dihadapi dengan sikap beradab tanpa membeda-bedakan.",
    nilai: ["Martabat manusia", "Empati", "Non-diskriminasi", "Perlindungan yang rentan"],
    contoh: "Membantu korban bencana, tidak merundung teman, dan menyediakan akses yang ramah untuk penyandang disabilitas.",
    ai: "Orang yang dirugikan sistem bukan sekadar angka false positive di tabel evaluasi. Developer menguji dampak ke berbagai kelompok pengguna, membuat desain aksesibel, melindungi data, dan menyediakan jalur keberatan.",
    tanya: "Siapa yang paling mungkin dirugikan oleh sistem ini?"
  },
  {
    no: 3, latar: "#FFFFFF", sym: "sym-beringin",
    nama: "Persatuan Indonesia",
    bunyi: "Sila ketiga, simbol: pohon beringin",
    makna: "Mencintai tanah air dan menjaga persatuan di tengah keberagaman suku, bahasa, agama, dan budaya.",
    nilai: ["Cinta tanah air", "Gotong royong", "Menghargai perbedaan", "Inklusif"],
    contoh: "Ikut kerja bakti di lingkungan, bangga memakai produk dalam negeri, dan tidak mengejek logat daerah teman.",
    ai: "Algoritma rekomendasi yang hanya mengejar engagement bisa memperkuat polarisasi. Dataset sebaiknya beragam, dan aplikasi seperti penerjemah bahasa dapat membantu orang dari berbagai daerah saling memahami.",
    tanya: "Apakah sistem ini mempersatukan atau justru memecah belah?"
  },
  {
    no: 4, latar: "#C4161C", sym: "sym-banteng",
    nama: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan",
    bunyi: "Sila keempat, simbol: kepala banteng",
    makna: "Keputusan bersama diambil lewat musyawarah dengan pikiran jernih, bukan paksaan dari satu pihak.",
    nilai: ["Musyawarah", "Menghargai pendapat", "Tanggung jawab", "Kebijaksanaan"],
    contoh: "Memilih ketua kelas lewat diskusi dan pemungutan suara, lalu menerima hasilnya dengan lapang dada.",
    ai: "Developer tidak menentukan semua kebutuhan sistem sendirian. Pengguna dan kelompok terdampak dilibatkan, keputusan algoritma bisa dijelaskan alasannya, dan tersedia jalur untuk meminta peninjauan ulang.",
    tanya: "Bisakah orang yang terdampak bertanya dan mengajukan keberatan?"
  },
  {
    no: 5, latar: "#FFFFFF", sym: "sym-padi",
    nama: "Keadilan Sosial bagi Seluruh Rakyat Indonesia",
    bunyi: "Sila kelima, simbol: padi dan kapas",
    makna: "Manfaat, hak, dan kewajiban dibagi secara adil kepada seluruh rakyat, tanpa ada yang tertinggal.",
    nilai: ["Keadilan", "Kerja keras", "Kepedulian", "Pemerataan"],
    contoh: "Berbagi dengan yang membutuhkan, tidak boros, dan menghargai hasil kerja orang lain.",
    ai: "Manfaat teknologi tidak boleh menumpuk di satu kelompok sementara risikonya dibebankan ke kelompok lain. Developer mengevaluasi performa tiap subkelompok, menguji aksesibilitas, dan memperhatikan biaya penggunaan.",
    tanya: "Siapa yang menikmati manfaatnya, dan siapa yang menanggung risikonya?"
  }
];

/* Bagian tubuh Garuda. bagian = nama kelompok di gambar, angka = ditampilkan besar */
export const GARUDA = [
  { bagian: "garis", judul: "Garis hitam tebal", teks: "Garis tebal yang melintang di perisai melambangkan garis khatulistiwa yang membelah wilayah Indonesia." },
  { bagian: "sayap", angka: "17", judul: "Bulu sayap", teks: "Setiap sayap Garuda memiliki 17 helai bulu. Angka 17 menunjuk tanggal proklamasi kemerdekaan." },
  { bagian: "ekor", angka: "8", judul: "Bulu ekor", teks: "Ekor memiliki 8 helai bulu untuk bulan Agustus, dan 19 helai bulu di pangkal ekor. Bersama angka 45 di leher, terbaca 17-8-1945." },
  { bagian: "leher", angka: "45", judul: "Bulu leher", teks: "Leher Garuda dihiasi 45 helai bulu. Angka ini melengkapi tahun proklamasi, 1945." }
];

/* Lima simbol di perisai. Urutan sama dengan SILA (sila 1 sampai 5) */
export const SIMBOL = [
  { judul: "Bintang (sila 1)", teks: "Bintang emas bersudut lima di atas latar hitam, tepat di tengah perisai. Ia melambangkan Ketuhanan Yang Maha Esa sebagai cahaya kerohanian." },
  { judul: "Rantai (sila 2)", teks: "Mata rantai yang saling berkait melambangkan Kemanusiaan yang Adil dan Beradab: manusia saling terhubung dan saling membutuhkan." },
  { judul: "Pohon beringin (sila 3)", teks: "Beringin yang rindang dengan akar kuat melambangkan Persatuan Indonesia. Ia mengayomi siapa pun yang berteduh di bawahnya." },
  { judul: "Kepala banteng (sila 4)", teks: "Banteng adalah hewan yang suka berkumpul. Ia melambangkan Kerakyatan, yaitu semangat bermusyawarah dan mengambil keputusan bersama." },
  { judul: "Padi dan kapas (sila 5)", teks: "Padi mewakili pangan dan kapas mewakili sandang, dua kebutuhan dasar yang harus dapat dinikmati seluruh rakyat. Ini lambang Keadilan Sosial." }
];

/* Pita semboyan */
export const PITA = { judul: "Bhinneka Tunggal Ika", teks: "Pita yang dicengkeram Garuda bertuliskan Bhinneka Tunggal Ika, yang berarti berbeda-beda tetapi tetap satu. Semboyan ini diambil dari kitab Sutasoma karya Mpu Tantular." };

export const TIMELINE = [
  {
    tgl: "29 Mei - 1 Juni 1945", singkat: "Sidang BPUPKI",
    judul: "Para tokoh bangsa mencari dasar negara",
    teks: "Dalam sidang pertama BPUPKI, beberapa tokoh mengajukan gagasan tentang dasar negara. Pada 1 Juni 1945, Soekarno berpidato dan mengusulkan lima dasar yang kemudian ia namakan Pancasila."
  },
  {
    tgl: "22 Juni 1945", singkat: "Piagam Jakarta",
    judul: "Panitia Sembilan menyusun rumusan",
    teks: "Panitia Sembilan menyepakati rumusan yang dikenal sebagai Piagam Jakarta. Rumusan ini memuat lima dasar negara, dengan bunyi sila pertama yang kemudian disempurnakan."
  },
  {
    tgl: "17 Agustus 1945", singkat: "Proklamasi",
    judul: "Indonesia menyatakan kemerdekaannya",
    teks: "Soekarno dan Mohammad Hatta memproklamasikan kemerdekaan Indonesia di Jakarta. Negara baru ini membutuhkan dasar yang kuat untuk berdiri."
  },
  {
    tgl: "18 Agustus 1945", singkat: "Pengesahan PPKI",
    judul: "Pancasila disahkan sebagai dasar negara",
    teks: "PPKI mengesahkan UUD 1945 yang memuat Pancasila dalam Pembukaannya. Sila pertama dirumuskan sebagai Ketuhanan Yang Maha Esa, sebagaimana kita kenal sekarang."
  },
  {
    tgl: "1 Juni 2016", singkat: "Hari Lahir Pancasila",
    judul: "Tanggal 1 Juni ditetapkan sebagai hari libur nasional",
    teks: "Pemerintah menetapkan 1 Juni sebagai Hari Lahir Pancasila lewat Keputusan Presiden Nomor 24 Tahun 2016, sekaligus menjadikannya hari libur nasional."
  }
];

/* a = nomor jawaban benar (mulai dari 0) */
export const QUIZ = [
  { t: "Bagaimana bunyi sila ketiga Pancasila?", o: ["Kemanusiaan yang Adil dan Beradab", "Persatuan Indonesia", "Ketuhanan Yang Maha Esa"], a: 1, e: "Sila ketiga adalah Persatuan Indonesia, berlambang pohon beringin." },
  { t: "Apa lambang sila kedua pada perisai Garuda?", o: ["Padi dan kapas", "Bintang", "Rantai"], a: 2, e: "Rantai yang saling berkait melambangkan kemanusiaan yang adil dan beradab." },
  { t: "Kapan Hari Lahir Pancasila diperingati?", o: ["1 Juni", "17 Agustus", "1 Oktober"], a: 0, e: "Pada 1 Juni 1945 Soekarno berpidato tentang dasar negara, dan tanggal itu kini diperingati sebagai Hari Lahir Pancasila." },
  { t: "Hewan apa yang melambangkan sila keempat?", o: ["Banteng", "Garuda", "Harimau"], a: 0, e: "Kepala banteng melambangkan kerakyatan dan semangat bermusyawarah." },
  { t: "Berapa helai bulu pada masing-masing sayap Garuda Pancasila?", o: ["8", "17", "45"], a: 1, e: "Ada 17 helai di setiap sayap, mengacu pada tanggal 17 Agustus." },
  { t: "Developer jujur mencatat tingkat error model dan keterbatasan datanya. Itu paling dekat dengan nilai sila ke berapa?", o: ["Sila pertama", "Sila ketiga", "Sila kelima"], a: 0, e: "Menurut makalah, sila pertama menuntut integritas: tidak menyembunyikan risiko dan tidak memanipulasi hasil evaluasi." },
  { t: "Aplikasi rekomendasi yang hanya mengejar engagement bisa memperkuat polarisasi. Sila mana yang paling relevan untuk mengujinya?", o: ["Sila kedua", "Sila ketiga", "Sila keempat"], a: 1, e: "Sila ketiga dipakai untuk menilai dampak AI terhadap kohesi sosial dan keberagaman." },
  { t: "Pengguna berhak meminta peninjauan atas keputusan algoritma. Prinsip ini paling dekat dengan sila ke berapa?", o: ["Sila keempat", "Sila pertama", "Sila kelima"], a: 0, e: "Sila keempat diterjemahkan menjadi partisipasi pemangku kepentingan, penjelasan keputusan, dan jalur keberatan." }
];
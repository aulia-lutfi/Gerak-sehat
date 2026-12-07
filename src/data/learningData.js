import kebugaranKonsepSvg from '../assets/kebugaran-konsep.svg';
import kebugaranNutrisiSvg from '../assets/kebugaran-nutrisi.svg';
import latihanPemanasanSvg from '../assets/latihan-pemanasan.svg';
import latihanIntiSvg from '../assets/latihan-inti.svg';
import penjasFittSvg from '../assets/penjas-fitt.svg';
import penjasRiceSvg from '../assets/penjas-rice.svg';

export const PASSING_SCORE = 75;

export const PILLARS_SUMMARY = [
  {
    id: 'kebugaran',
    step: '01',
    title: 'Kebugaran',
    description: 'Pahami komponen dasar kebugaran jasmani, gizi seimbang, dan kebiasaan hidup aktif bagi pelajar.',
    badge: 'Tahap 1',
    type: 'learning',
  },
  {
    id: 'latihan-10-menit',
    step: '02',
    title: 'Latihan 10 Menit',
    description: 'Praktik langsung rangkaian gerakan pemanasan, kardio ringan, kekuatan inti, dan pendinginan dengan timer.',
    badge: 'Tahap 2',
    type: 'learning',
  },
  {
    id: 'materi-penjas',
    step: '03',
    title: 'Materi Penjas',
    description: 'Kuasai prinsip latihan FITT, zona denyut nadi aman, serta pencegahan & penanganan cedera R.I.C.E.',
    badge: 'Tahap 3',
    type: 'learning',
  },
  {
    id: 'progres',
    step: '04',
    title: 'Progres',
    description: 'Pantau grafik pencapaian materi, status kelulusan tiap tahap, dan riwayat lengkap skor kuis.',
    badge: 'Evaluasi',
    type: 'progress',
  },
];

export const LEARNING_CATEGORIES = [
  {
    id: 'kebugaran',
    order: 1,
    title: 'Kebugaran',
    subtitle: 'Konsep Dasar Kebugaran Jasmani & Pola Hidup Sehat',
    description:
      'Memahami fondasi tubuh yang bugar, komponen kebugaran jasmani, serta asupan gizi dan hidrasi harian yang mendukung fokus belajar pelajar.',
    estimatedMinutes: 10,
    hasTimer: false,
    quizTitle: 'Kuis Kategori 1: Kebugaran',
    materials: [
      {
        id: 'kebugaran-dasar',
        title: 'Mengenal Kebugaran Jasmani & Komponennya',
        duration: '5 menit baca',
        summary:
          'Kebugaran jasmani adalah kemampuan tubuh melakukan aktivitas harian dan belajar tanpa kelelahan berlebih, serta masih memiliki cadangan energi.',
        illustration: kebugaranKonsepSvg,
        illustrationCaption:
          'Tiga komponen utama kebugaran pelajar: daya tahan jantung-paru, kekuatan otot, dan kelenturan sendi.',
        explanation:
          'Bagi pelajar, kebugaran jasmani bukan hanya soal kuat berlari, tetapi juga menjaga aliran oksigen ke otak tetap lancar sehingga daya ingat dan konsentrasi di kelas meningkat. Tubuh yang bugar membantu kamu tetap bersemangat dari jam pelajaran pertama hingga pulang sekolah.\n\nSecara garis besar, terdapat empat komponen utama kebugaran terkait kesehatan: (1) Daya tahan kardiorespirasi (kerja jantung dan paru-paru), (2) Kekuatan dan daya tahan otot, (3) Kelenturan (fleksibilitas sendi), dan (4) Komposisi tubuh yang seimbang antara massa otot dan lemak.',
        keyPoints: [
          'Daya tahan jantung-paru dilatih lewat aktivitas ritmis seperti jalan cepat, lari santai, atau bersepeda.',
          'Kekuatan otot menjaga postur tubuh tetap tegak saat duduk belajar dan mencegah nyeri punggung.',
          'Kelenturan sendi memudahkan ruang gerak tubuh dan mengurangi risiko otot tertarik.',
          'Pelajar yang rutin bergerak aktif cenderung memiliki kualitas tidur lebih nyenyak dan fokus belajar lebih baik.',
        ],
        example: {
          title: 'Contoh Penerapan di Sekolah & Rumah',
          content:
            'Alih-alih langsung duduk diam sepanjang istirahat, lakukan jalan santai 5 menit di halaman sekolah atau naik-turun tangga dengan langkah stabil. Di sore hari, luangkan 15–20 menit bersepeda atau lompat tali agar jantung dan paru-paru terlatih.',
        },
        questions: [
          {
            id: 'k1-m1-q1',
            question: 'Apa pengertian paling tepat dari kebugaran jasmani bagi seorang pelajar?',
            options: [
              'Kemampuan berolahraga berat sepanjang hari tanpa pernah beristirahat',
              'Kemampuan tubuh melakukan aktivitas harian tanpa kelelahan berlebih dan masih punya cadangan energi',
              'Memiliki berat badan sekecil mungkin tanpa perlu melatih otot tubuh',
              'Hanya mengikuti pertandingan olahraga kompetitif di tingkat sekolah',
            ],
            correctIndex: 1,
            explanation:
              'Kebugaran jasmani berarti tubuh mampu menuntaskan aktivitas belajar dan harian secara optimal tanpa kelelahan berarti serta masih menyimpan cadangan energi.',
          },
          {
            id: 'k1-m1-q2',
            question: 'Komponen kebugaran yang berperan memompa darah dan menyalurkan oksigen ke seluruh tubuh saat berlari adalah...',
            options: [
              'Daya tahan kardiorespirasi',
              'Kelincahan refleks jari',
              'Keseimbangan statis',
              'Kecepatan reaksi suara',
            ],
            correctIndex: 0,
            explanation:
              'Daya tahan kardiorespirasi melibatkan kerja jantung, pembuluh darah, dan paru-paru untuk menyuplai oksigen ke otot serta otak.',
          },
          {
            id: 'k1-m1-q3',
            question: 'Manakah contoh aktivitas yang paling efektif untuk melatih kelenturan sendi?',
            options: [
              'Sprint 100 meter sekuat tenaga',
              'Peregangan otot paha dan bahu secara perlahan dan terkontrol',
              'Mengangkat beban maksimal satu kali',
              'Duduk membungkuk menatap layar ponsel selama dua jam',
            ],
            correctIndex: 1,
            explanation:
              'Peregangan statis maupun dinamis secara perlahan melatih ruang gerak sendi dan elastisitas otot agar tidak kaku.',
          },
          {
            id: 'k1-m1-q4',
            question: 'Mengapa kekuatan otot inti dan punggung penting bagi pelajar di kelas?',
            options: [
              'Agar bisa tidur nyenyak di atas meja kelas',
              'Supaya tidak perlu lagi melakukan pemanasan saat Penjas',
              'Menjaga postur duduk tetap tegak dan mencegah pegal atau nyeri punggung',
              'Menggantikan kebutuhan minum air putih harian',
            ],
            correctIndex: 2,
            explanation:
              'Otot inti dan punggung yang kuat menopang tulang belakang saat duduk belajar dalam waktu lama sehingga postur tetap baik.',
          },
          {
            id: 'k1-m1-q5',
            question: 'Berikut ini yang BUKAN termasuk empat komponen utama kebugaran jasmani terkait kesehatan adalah...',
            options: [
              'Kekuatan otot',
              'Kelenturan tubuh',
              'Komposisi tubuh seimbang',
              'Hafalan peraturan pertandingan',
            ],
            correctIndex: 3,
            explanation:
              'Empat komponen kebugaran terkait kesehatan meliputi daya tahan kardiorespirasi, kekuatan/daya tahan otot, kelenturan, dan komposisi tubuh.',
          },
        ],
      },
      {
        id: 'kebugaran-nutrisi-istirahat',
        title: 'Gizi Seimbang, Hidrasi & Istirahat Pelajar',
        duration: '5 menit baca',
        summary:
          'Energi belajar dan olahraga berasal dari makanan bergizi seimbang (Isi Piringku), kecukupan air putih, serta tidur berkualitas 8–9 jam setiap malam.',
        illustration: kebugaranNutrisiSvg,
        illustrationCaption:
          'Pedoman porsi Isi Piringku, minum 8 gelas air putih per hari, dan tidur malam 8–9 jam.',
        explanation:
          'Latihan fisik tidak akan memberikan hasil maksimal jika tidak diimbangi asupan nutrisi yang tepat. Panduan "Isi Piringku" menganjurkan setengah piring berisi sayur dan buah-buahan, sedangkan setengah piring lainnya terdiri dari makanan pokok sumber karbohidrat dan lauk berprotein.\n\nSelain makanan, pelajar membutuhkan sekitar 8 gelas (± 2 liter) air putih setiap hari untuk mencegah dehidrasi ringan yang sering menyebabkan sakit kepala dan sulit berkonsentrasi. Pada malam hari, tidur selama 8–9 jam menjadi waktu krusial bagi tubuh untuk memperbaiki jaringan otot dan menyegarkan otak.',
        keyPoints: [
          'Karbohidrat kompleks (nasi, ubi, roti gandum) memberi energi tahan lama sebelum beraktivitas.',
          'Protein (telur, ikan, tempe, tahu) membantu pertumbuhan dan pemulihan otot pelajar.',
          'Minum air putih secara bertahap sebelum, saat istirahat, dan sesudah berolahraga.',
          'Kurangi minuman tinggi gula kemasan dan tidur larut malam karena mengganggu pemulihan tubuh.',
        ],
        example: {
          title: 'Contoh Penerapan Menu Harian Pelajar',
          content:
            'Sebelum berangkat sekolah, sarapan dengan nasi hangat, telur dadar, dan tumis bayam plus segelas air putih. Bawa botol minum isi ulang 600 ml ke sekolah dan targetkan habis terisi ulang minimal 2–3 kali hingga malam hari, lalu tidur paling lambat pukul 21.30 WIB.',
        },
        questions: [
          {
            id: 'k1-m2-q1',
            question: 'Menurut pedoman "Isi Piringku", setengah bagian piring makan sebaiknya diisi oleh...',
            options: [
              'Karbohidrat dan gorengan sepenuhnya',
              'Sayur-sayuran dan buah-buahan',
              'Minuman manis dan makanan ringan',
              'Hanya daging berlemak tanpa sayur',
            ],
            correctIndex: 1,
            explanation:
              'Dalam panduan Isi Piringku, 50% piring diisi sayuran dan buah kaya serat serta vitamin, sedangkan 50% lainnya makanan pokok dan lauk pauk.',
          },
          {
            id: 'k1-m2-q2',
            question: 'Zat gizi utama yang berperan memperbaiki jaringan otot setelah berolahraga dan mendukung masa pertumbuhan pelajar adalah...',
            options: [
              'Protein',
              'Pemanis buatan',
              'Garam berlebih',
              'Pewarna makanan',
            ],
            correctIndex: 0,
            explanation:
              'Protein dari ikan, telur, daging tanpa lemak, tahu, dan tempe berfungsi sebagai zat pembangun dan pemulih sel otot.',
          },
          {
            id: 'k1-m2-q3',
            question: 'Berapa anjuran umum konsumsi air putih harian untuk menjaga hidrasi pelajar?',
            options: [
              '1 sampai 2 gelas per hari',
              'Sekitar 8 gelas atau kurang lebih 2 liter per hari',
              'Hanya minum saat merasa sangat haus saja',
              'Diganti sepenuhnya dengan minuman bersoda',
            ],
            correctIndex: 1,
            explanation:
              'Minum sekitar 8 gelas (± 2 liter) air putih per hari menjaga cairan tubuh tetap seimbang dan mencegah lemas saat belajar maupun berolahraga.',
          },
          {
            id: 'k1-m2-q4',
            question: 'Durasi tidur malam ideal yang direkomendasikan bagi pelajar usia sekolah agar tubuh pulih optimal adalah...',
            options: [
              '3–4 jam per malam',
              '5 jam disambung begadang',
              '8–9 jam setiap malam',
              '14 jam setiap hari tanpa aktivitas',
            ],
            correctIndex: 2,
            explanation:
              'Pelajar membutuhkan sekitar 8–9 jam tidur malam berkualitas untuk regenerasi sel, pemulihan otot, dan konsolidasi memori belajar.',
          },
          {
            id: 'k1-m2-q5',
            question: 'Dampak langsung dari dehidrasi ringan saat jam pelajaran atau olahraga adalah...',
            options: [
              'Konsentrasi menurun, cepat lelah, dan pusing ringan',
              'Kecepatan lari meningkat dua kali lipat',
              'Otot menjadi lebih lentur secara instan',
              'Kebutuhan oksigen tubuh menjadi nol',
            ],
            correctIndex: 0,
            explanation:
              'Kekurangan cairan membuat volume darah sedikit menurun sehingga pasokan oksigen ke otak melambat, memicu pusing dan hilangnya fokus.',
          },
        ],
      },
    ],
  },
  {
    id: 'latihan-10-menit',
    order: 2,
    title: 'Latihan 10 Menit',
    subtitle: 'Panduan Gerakan Praktis Harian dengan Timer Interaktif',
    description:
      'Rangkaian olahraga singkat 10 menit yang bisa dilakukan di rumah atau halaman sekolah tanpa alat khusus, lengkap dengan timer panduan.',
    estimatedMinutes: 10,
    hasTimer: true,
    quizTitle: 'Kuis Kategori 2: Latihan 10 Menit',
    materials: [
      {
        id: 'latihan-pemanasan-kardio',
        title: 'Pemanasan Dinamis & Kardio Ringan (Menit 0–5)',
        duration: '5 menit praktik',
        summary:
          'Lima menit pertama difokuskan untuk menaikkan suhu otot secara bertahap lewat pemanasan dinamis dan latihan kardio ringan seperti Jumping Jacks dan High Knees.',
        illustration: latihanPemanasanSvg,
        illustrationCaption:
          'Urutan 5 menit pertama: putar bahu & leher (0–2 mnt), Jumping Jacks (2–4 mnt), dan High Knees (4–5 mnt).',
        explanation:
          'Sebelum masuk ke gerakan inti, tubuh wajib beradaptasi dari kondisi diam menuju aktif. Pemanasan dinamis selama 2 menit pertama (memutar leher perlahan, memutar bahu ke depan-belakang, dan mengayun lengan) membantu melumasi sendi dan meningkatkan aliran darah ke otot.\n\nPada menit ke-2 hingga ke-5, lakukan kardio ringan: Jumping Jacks (lompat buka-tutup kaki sambil tepuk tangan di atas kepala) selama 40 detik dan istirahat 20 detik, lalu lanjutkan dengan High Knees (lari di tempat sambil mengangkat lutut setinggi pinggul) dengan napas teratur.',
        keyPoints: [
          'Jangan langsung melompat keras saat tubuh masih dingin; awali dengan gerakan sendi ringan.',
          'Lakukan Jumping Jacks dengan mendarat menggunakan ujung kaki (bukan tumit keras) untuk menjaga lutut.',
          'Jaga punggung tetap tegak dan pandangan ke depan saat melakukan High Knees.',
          'Gunakan Stopwatch/Timer 10 Menit di bawah ini untuk memandu transisi menit ke-0 sampai ke-5.',
        ],
        example: {
          title: 'Contoh Penerapan Sebelum Belajar Pagi',
          content:
            'Nyalakan Timer 10 Menit di halaman ini pada pukul 06.15 sebelum mandi pagi. Pada menit 0:00–2:00 putar bahu dan pergelangan kaki; menit 2:00–4:00 lakukan 2 set Jumping Jacks; menit 4:00–5:00 lakukan High Knees santai sesuai irama napas.',
        },
        questions: [
          {
            id: 'k2-m1-q1',
            question: 'Apa tujuan utama melakukan pemanasan dinamis pada 2 menit pertama latihan?',
            options: [
              'Membuat otot langsung kelelahan sebelum latihan inti',
              'Menaikkan suhu tubuh, melumasi sendi, dan menyiapkan aliran darah ke otot',
              'Menurunkan detak jantung serendah mungkin',
              'Menggantikan fase pendinginan di akhir latihan',
            ],
            correctIndex: 1,
            explanation:
              'Pemanasan dinamis menaikkan suhu otot secara aman, melancarkan cairan pelumas sendi, dan menyiapkan sistem jantung-paru.',
          },
          {
            id: 'k2-m1-q2',
            question: 'Bagaimana teknik mendarat yang aman bagi lutut saat melakukan gerakan Jumping Jacks?',
            options: [
              'Mendarat kaku menggunakan tumit dengan lutut terkunci lurus',
              'Mendarat lembut menggunakan bagian depan telapak kaki (ujung kaki) dengan lutut sedikit menekuk',
              'Mendarat dengan satu kaki secara miring',
              'Melompat setinggi-tingginya lalu menjatuhkan badan',
            ],
            correctIndex: 1,
            explanation:
              'Mendarat dengan ujung kaki dan lutut sedikit menekuk berfungsi sebagai peredam benturan alami agar sendi lutut terlindungi.',
          },
          {
            id: 'k2-m1-q3',
            question: 'Pada gerakan High Knees yang benar, posisi lutut saat diangkat idealnya mencapai...',
            options: [
              'Hanya 2 sentimeter dari lantai',
              'Kira-kira setinggi pinggul secara bergantian kanan dan kiri',
              'Menyentuh bahu dengan membungkukkan punggung',
              'Ke arah belakang menyentuh punggung',
            ],
            correctIndex: 1,
            explanation:
              'High Knees dilakukan dengan mengangkat lutut bergantian setinggi pinggul sambil menjaga tubuh tetap tegak.',
          },
          {
            id: 'k2-m1-q4',
            question: 'Jika dalam 40 detik melakukan Jumping Jacks napas terasa terengah-engah berlebihan, tindakan terbaik pelajar adalah...',
            options: [
              'Menahan napas sampai timer selesai',
              'Menurunkan tempo gerakan atau mengganti lompatan dengan langkah kaki ke samping',
              'Langsung berbaring dan meminum es batu sekaligus banyak',
              'Menambah kecepatan lompatan agar cepat habis',
            ],
            correctIndex: 1,
            explanation:
              'Menyesuaikan intensitas (modifikasi langkah tanpa lompatan) menjaga latihan tetap aman di zona kemampuan tubuh.',
          },
          {
            id: 'k2-m1-q5',
            question: 'Dalam panduan Latihan 10 Menit ini, fase kardio ringan (Jumping Jacks & High Knees) berlangsung pada rentang waktu...',
            options: [
              'Menit ke-0 hingga menit ke-1',
              'Menit ke-2 hingga menit ke-5',
              'Menit ke-9 hingga menit ke-10',
              'Setelah seluruh latihan berakhir',
            ],
            correctIndex: 1,
            explanation:
              'Menit 0–2 digunakan untuk peregangan dinamis sendi, kemudian menit 2–5 diisi kardio ringan (Jumping Jacks & High Knees).',
          },
        ],
      },
      {
        id: 'latihan-kekuatan-pendinginan',
        title: 'Latihan Kekuatan Inti & Pendinginan (Menit 5–10)',
        duration: '5 menit praktik',
        summary:
          'Lima menit terakhir melatih otot kaki dan inti tubuh lewat Squat dan Plank, lalu ditutup dengan pendinginan agar detak jantung kembali normal.',
        illustration: latihanIntiSvg,
        illustrationCaption:
          'Rangkaian menit 5–10: Bodyweight Squat (5–7 mnt), Plank statis (7–9 mnt), dan Pendinginan Napas (9–10 mnt).',
        explanation:
          'Setelah jantung dan otot siap, menit ke-5 hingga ke-9 diisi latihan kekuatan menggunakan berat badan sendiri. Mulailah dengan Bodyweight Squat sebanyak 12–15 repetisi (2 set): buka kaki selebar bahu, dorong pinggul ke belakang seolah hendak duduk di kursi, dan jaga lutut tidak melewati ujung jari kaki secara berlebihan.\n\nSelanjutnya, lakukan Plank selama 20–30 detik (2 set) untuk menguatkan otot perut dan punggung. Pada menit terakhir (9–10), lakukan pendinginan: tarik napas dalam lewat hidung sambil mengangkat kedua lengan, hembuskan perlahan lewat mulut, serta regangkan otot betis dan paha agar otot tidak kaku keesokan harinya.',
        keyPoints: [
          'Saat Squat, tumpukan berat badan pada tumit dan tengah telapak kaki serta jaga dada tetap tegak.',
          'Saat Plank, pastikan garis tubuh dari kepala hingga tumit lurus — hindari pinggul turun atau terlalu menungging.',
          'Jangan berhenti mendadak setelah berolahraga; pendinginan 1 menit membantu menurunkan detak jantung secara bertahap.',
          'Jika Plank penuh terasa terlalu berat, pelajar dapat memodifikasinya dengan menumpukan lutut di matras.',
        ],
        example: {
          title: 'Contoh Penerapan di Kamar atau Ruang Tengah',
          content:
            'Gunakan matras tipis atau karpet bersih. Jalankan Timer 10 Menit hingga menit ke-5, lakukan 12 kali Squat perlahan, jeda 20 detik, ulangi sekali lagi. Lanjutkan Plank 30 detik (2 kali), lalu tutup dengan peregangan lengan ke atas dan pernapasan dalam pada menit ke-9–10.',
        },
        questions: [
          {
            id: 'k2-m2-q1',
            question: 'Otot utama yang dilatih saat melakukan gerakan Bodyweight Squat dengan benar adalah...',
            options: [
              'Otot paha depan, paha belakang, dan pinggul (glutes)',
              'Hanya otot jari tangan dan pergelangan tangan',
              'Otot leher bagian atas saja',
              'Otot rahang dan telinga',
            ],
            correctIndex: 0,
            explanation:
              'Squat merupakan latihan fungsional tubuh bagian bawah yang menguatkan otot paha, pinggul, sekaligus melibatkan otot inti.',
          },
          {
            id: 'k2-m2-q2',
            question: 'Kesalahan postur yang harus dihindari saat melakukan posisi Plank adalah...',
            options: [
              'Menjaga perut tetap kencang dan pandangan ke arah lantai',
              'Membiarkan pinggul melengkung turun ke bawah hingga punggung bawah terasa nyeri',
              'Bernapas secara teratur selama menahan posisi',
              'Menggunakan tumpuan siku tepat di bawah bahu',
            ],
            correctIndex: 1,
            explanation:
              'Pinggul yang turun saat Plank memberi tekanan berlebih pada punggung bawah. Tubuh harus membentuk garis lurus.',
          },
          {
            id: 'k2-m2-q3',
            question: 'Jika pelajar pemula belum kuat menahan posisi Plank penuh, modifikasi yang paling aman adalah...',
            options: [
              'Menumpukan lutut di atas matras sambil tetap menjaga punggung lurus',
              'Menahan napas selama satu menit penuh',
              'Menggoyang-goyangkan pinggul ke kiri dan kanan dengan cepat',
              'Melakukannya di atas permukaan licin tanpa alas',
            ],
            correctIndex: 0,
            explanation:
              'Knee plank (bertumpu pada lutut) mengurangi beban tuas tubuh sehingga pemula tetap bisa melatih otot inti dengan teknik benar.',
          },
          {
            id: 'k2-m2-q4',
            question: 'Mengapa fase pendinginan (menit 9–10) sangat dianjurkan setelah latihan kekuatan dan kardio?',
            options: [
              'Agar detak jantung langsung melonjak tinggi sebelum mandi',
              'Membantu detak jantung dan pernapasan kembali normal bertahap serta mengurangi rasa kaku otot',
              'Supaya keringat langsung membeku di kulit',
              'Karena pendinginan membakar kalori lebih banyak daripada sprint',
            ],
            correctIndex: 1,
            explanation:
              'Pendinginan mencegah pusing akibat darah menumpuk di kaki dan merilekskan otot yang baru bekerja keras.',
          },
          {
            id: 'k2-m2-q5',
            question: 'Posisi awal kaki yang ideal sebelum menurunkan pinggul saat melakukan Squat adalah...',
            options: [
              'Kedua kaki rapat menempel sempurna',
              'Kaki dibuka kurang lebih selebar bahu dengan jari kaki sedikit mengarah keluar alami',
              'Satu kaki di depan dan satu kaki di belakang sejauh satu meter',
              'Berdiri di atas satu kaki saja',
            ],
            correctIndex: 1,
            explanation:
              'Membuka kaki selebar bahu memberikan landasan seimbang dan ruang gerak pinggul yang nyaman saat turun ke posisi Squat.',
          },
        ],
      },
    ],
  },
  {
    id: 'materi-penjas',
    order: 3,
    title: 'Materi Penjas',
    subtitle: 'Teori Pendidikan Jasmani Inti untuk Pelajar',
    description:
      'Memahami prinsip penyusunan latihan FITT, cara menghitung zona denyut nadi aman, serta penanganan cedera olahraga metode R.I.C.E.',
    estimatedMinutes: 12,
    hasTimer: false,
    quizTitle: 'Kuis Kategori 3: Materi Penjas',
    materials: [
      {
        id: 'penjas-fitt-nadi',
        title: 'Prinsip Latihan FITT & Zona Denyut Nadi',
        duration: '6 menit baca',
        summary:
          'Agar olahraga efektif dan terukur, pelajar menerapkan prinsip FITT (Frequency, Intensity, Time, Type) serta memantau Denyut Nadi Maksimal (220 - usia).',
        illustration: penjasFittSvg,
        illustrationCaption:
          'Empat pilar prinsip FITT untuk merencanakan jadwal olahraga mingguan yang aman dan terukur.',
        explanation:
          'Dalam mata pelajaran Pendidikan Jasmani (Penjas), program latihan yang baik disusun memakai rumus FITT: Frequency (seberapa sering berlatih, idealnya 3–5 kali seminggu), Intensity (berat-ringannya latihan), Time (durasi 30–60 menit atau minimal 10 menit bagi pemula), dan Type (jenis olahraga seperti lari, renang, senam, atau permainan bola).\n\nUntuk mengukur Intensitas secara ilmiah, kita menghitung Denyut Nadi Maksimal (DNM) dengan rumus sederhana `220 - usia`. Bagi pelajar usia 15 tahun, DNM-nya adalah 205 denyut/menit. Zona latihan kebugaran yang aman dan efektif berada di kisaran 60%–80% dari DNM.',
        keyPoints: [
          'Frequency (Frekuensi): 3–5 hari per minggu dengan hari jeda untuk pemulihan tubuh.',
          'Intensity (Intensitas): Diukur lewat denyut nadi per menit (nadi pergelangan tangan atau leher selama 15 detik dikali 4).',
          'Time (Waktu) & Type (Jenis): Sesuaikan durasi dan pilih olahraga yang kamu sukai agar konsisten.',
          'Rumus DNM = 220 - Usia; Zona latihan sehat pelajar umumnya 60%–80% x DNM.',
        ],
        example: {
          title: 'Contoh Perhitungan Zona Latihan Pelajar (Usia 15 Tahun)',
          content:
            'DNM = 220 - 15 = 205 denyut/menit. Batas bawah zona latihan (60%) = 0,60 × 205 = 123 denyut/menit. Batas atas (80%) = 0,80 × 205 = 164 denyut/menit. Jadi saat jogging, usahakan denyut nadimu berada di antara 123 hingga 164 kali per menit.',
        },
        questions: [
          {
            id: 'k3-m1-q1',
            question: 'Kepanjangan dari prinsip latihan FITT dalam Pendidikan Jasmani adalah...',
            options: [
              'Fast, Interval, Tempo, Target',
              'Frequency, Intensity, Time, Type',
              'Fitness, Injury, Training, Test',
              'Flexibility, Impact, Track, Team',
            ],
            correctIndex: 1,
            explanation:
              'FITT adalah singkatan dari Frequency (frekuensi), Intensity (intensitas), Time (durasi), dan Type (jenis latihan).',
          },
          {
            id: 'k3-m1-q2',
            question: 'Rumus standar yang digunakan di sekolah untuk memperkirakan Denyut Nadi Maksimal (DNM) adalah...',
            options: [
              '180 + usia',
              '200 × usia',
              '220 - usia',
              '100 + berat badan',
            ],
            correctIndex: 2,
            explanation:
              'Denyut Nadi Maksimal diperkirakan dengan rumus 220 dikurangi usia dalam tahun.',
          },
          {
            id: 'k3-m1-q3',
            question: 'Jika seorang pelajar berusia 16 tahun, berapakah perkiraan Denyut Nadi Maksimal (DNM)-nya?',
            options: [
              '204 denyut per menit',
              '236 denyut per menit',
              '184 denyut per menit',
              '160 denyut per menit',
            ],
            correctIndex: 0,
            explanation:
              'Menggunakan rumus 220 - usia: 220 - 16 = 204 denyut per menit.',
          },
          {
            id: 'k3-m1-q4',
            question: 'Dalam prinsip FITT, memilih apakah akan melakukan renang, bersepeda, atau senam termasuk ke dalam komponen...',
            options: [
              'Frequency',
              'Intensity',
              'Time',
              'Type',
            ],
            correctIndex: 3,
            explanation:
              'Type mengacu pada jenis atau bentuk aktivitas olahraga yang dipilih sesuai tujuan kebugaran.',
          },
          {
            id: 'k3-m1-q5',
            question: 'Cara praktis menghitung denyut nadi per menit setelah selesai berolahraga adalah menghitung jumlah denyutan selama 15 detik lalu...',
            options: [
              'Mengalikannya dengan angka 4',
              'Membaginya dengan angka 2',
              'Menambahkannya dengan usia pelajar',
              'Mengalikannya dengan angka 10',
            ],
            correctIndex: 0,
            explanation:
              'Karena 1 menit = 60 detik (4 × 15 detik), jumlah denyutan dalam 15 detik dikalikan 4 untuk mendapatkan denyut per menit.',
          },
        ],
      },
      {
        id: 'penjas-cedera-rice',
        title: 'Pencegahan Cedera & Pertolongan Pertama R.I.C.E.',
        duration: '6 menit baca',
        summary:
          'Cedera ringan saat olahraga dapat dicegah dengan pemanasan dan perlengkapan yang tepat, serta ditangani segera menggunakan metode R.I.C.E.',
        illustration: penjasRiceSvg,
        illustrationCaption:
          'Empat langkah metode R.I.C.E.: Rest, Ice, Compression, dan Elevation untuk cedera otot/sendi ringan.',
        explanation:
          'Cedera yang sering dialami pelajar saat jam Penjas antara lain keseleo pergelangan kaki (sprain), kram otot, dan memar. Penyebab utamanya ialah melewatkan pemanasan, mengenakan sepatu yang tidak pas atau solnya licin, serta memaksakan gerakan dengan teknik yang keliru.\n\nApabila terjadi cedera jaringan lunak ringan (seperti terkilir tanpa luka terbuka atau patah tulang), lakukan pertolongan pertama dengan metode R.I.C.E. selama 24–48 jam pertama: Rest (istirahatkan), Ice (kompres dingin terbungkus kain), Compression (balut perban elastis secukupnya), dan Elevation (tinggikan bagian cedera). Jika nyeri hebat atau curiga patah tulang, segera lapor guru/tenaga medis.',
        keyPoints: [
          'Rest: Hentikan aktivitas olahraga segera agar cedera tidak bertambah parah.',
          'Ice: Kompres es yang dibungkus handuk/kain (jangan tempel es langsung ke kulit) selama 15–20 menit.',
          'Compression: Balut dengan perban elastis tidak terlalu kencang agar aliran darah tetap lancar.',
          'Elevation: Posisikan bagian yang cedera lebih tinggi dari jantung saat berbaring untuk mengurangi bengkak.',
        ],
        example: {
          title: 'Contoh Penerapan Saat Teman Terkilir di Lapangan',
          content:
            'Saat bermain futsal di sekolah, pergelangan kaki temanmu terkilir ringan. Segera bantu ia duduk di pinggir lapangan (Rest), kompres pergelangan kaki memakai es berbalut handuk selama 15 menit (Ice), pasang perban elastis (Compression), dan sangga kakinya di atas bangku atau tas agar lebih tinggi dari dada saat bersandar (Elevation).',
        },
        questions: [
          {
            id: 'k3-m2-q1',
            question: 'Huruf "R" dalam metode pertolongan pertama cedera olahraga R.I.C.E. berarti...',
            options: [
              'Run (tetap berlari pelan)',
              'Rest (mengistirahatkan bagian yang cedera dan menghentikan aktivitas)',
              'Repeat (mengulangi gerakan yang menyebabkan nyeri)',
              'Rotate (memutar sendi yang terkilir sekuat tenaga)',
            ],
            correctIndex: 1,
            explanation:
              'Rest berarti segera menghentikan olahraga dan mengistirahatkan area tubuh yang cedera agar kerusakan jaringan tidak meluas.',
          },
          {
            id: 'k3-m2-q2',
            question: 'Mengapa kompres es (Ice) tidak boleh ditempelkan secara langsung tanpa alas kain ke kulit?',
            options: [
              'Karena es akan mencair lebih lambat',
              'Untuk mencegah iritasi atau radang dingin (frostbite ringan) pada kulit',
              'Agar pergelangan kaki tetap terasa panas',
              'Supaya bengkak menjadi lebih besar',
            ],
            correctIndex: 1,
            explanation:
              'Membungkus es dengan handuk atau kain tipis melindungi kulit dari suhu dingin ekstrem sekaligus tetap efektif meredakan bengkak.',
          },
          {
            id: 'k3-m2-q3',
            question: 'Tujuan utama langkah Elevation (meninggikan bagian tubuh yang cedera di atas posisi jantung) adalah...',
            options: [
              'Membantu mengurangi pembengkakan dan penumpukan cairan di area cedera',
              'Melatih kekuatan otot perut penderita',
              'Mempercepat denyut nadi maksimal',
              'Menggantikan fungsi sepatu olahraga',
            ],
            correctIndex: 0,
            explanation:
              'Dengan bantuan gravitasi, posisi lebih tinggi dari jantung membantu aliran balik cairan sehingga pembengkakan berkurang.',
          },
          {
            id: 'k3-m2-q4',
            question: 'Hal yang perlu diperhatikan saat memasang balutan Compression dengan perban elastis adalah...',
            options: [
              'Ikat seketat mungkin sampai jari kaki membiru dan mati rasa',
              'Balut dengan tekanan pas — cukup menopang namun tidak menghambat sirkulasi darah',
              'Gunakan tali rafia yang keras',
              'Balut di bagian leher bukan di area cedera',
            ],
            correctIndex: 1,
            explanation:
              'Balutan elastis harus memberi tekanan stabil untuk menekan bengkak tanpa membuat kesemutan, pucat, atau mati rasa.',
          },
          {
            id: 'k3-m2-q5',
            question: 'Langkah pencegahan paling mendasar agar pelajar terhindar dari keseleo dan kram otot sebelum bertanding adalah...',
            options: [
              'Langsung bermain tanpa pemanasan supaya hemat tenaga',
              'Menggunakan sepatu ukuran jauh lebih besar dari kaki',
              'Melakukan pemanasan dinamis yang cukup dan memakai sepatu olahraga yang sesuai',
              'Tidak minum air putih sama sekali sejak pagi',
            ],
            correctIndex: 2,
            explanation:
              'Pemanasan menyiapkan otot dan sendi, sedangkan sepatu yang pas dan tidak licin menjaga kestabilan pijakan di lapangan.',
          },
        ],
      },
    ],
  },
];

export function getAllMaterialsFlat() {
  return LEARNING_CATEGORIES.flatMap((category) =>
    category.materials.map((material, idx) => ({
      ...material,
      categoryId: category.id,
      categoryTitle: category.title,
      categoryOrder: category.order,
      materialIndex: idx,
    }))
  );
}

export function getCategoryById(categoryId) {
  return LEARNING_CATEGORIES.find((cat) => cat.id === categoryId) || null;
}

export function getMaterialById(categoryId, materialId) {
  const category = getCategoryById(categoryId);
  if (!category) return null;
  const index = category.materials.findIndex((mat) => mat.id === materialId);
  if (index === -1) return null;
  return {
    category,
    material: category.materials[index],
    index,
  };
}

/**
 * Menggabungkan 5 soal dari setiap materi dalam kategori secara berurutan (tidak diacak).
 */
export function getCategoryQuizQuestions(categoryId) {
  const category = getCategoryById(categoryId);
  if (!category) return [];
  return category.materials.flatMap((material) =>
    material.questions.map((q) => ({
      ...q,
      materialId: material.id,
      materialTitle: material.title,
    }))
  );
}

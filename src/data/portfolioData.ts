export interface ProjectRoleMatrix {
  role: string;
  responsibilities: string;
  accessScope: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'sistem-bisnis' | 'edukasi';
  categoryLabel: string;
  role: string;
  techStack: string[];
  period: string;
  liveUrl?: string;
  summary: string;
  highlights: string[];
  businessAnalystPerspective: {
    problemStatement: string;
    systemObjectives: string[];
    architectureFlow: string[];
    roleMatrix?: ProjectRoleMatrix[];
  };
}

export interface EducationItem {
  institution: string;
  city: string;
  degree: string;
  period: string;
  gpa?: string;
}

export interface ExperienceItem {
  type: 'PKL' | 'Akademik' | 'Organisasi';
  role: string;
  organization: string;
  location: string;
  period?: string;
  techStack?: string[];
  details: string[];
}

export interface SkillItem {
  name: string;
  group: 'bahasa' | 'web' | 'database';
  groupLabel: string;
  baApplication: string;
  projectEvidence: string;
}

export const CV_PDF_URL = '/assets/aistudio/CV_Krista_Andhika_Permana_72ea3d7d.pdf';
export const CV_DOWNLOAD_FILENAME = 'CV_Krista_Andhika_Permana.pdf';

export const PROFILE = {
  fullName: 'Krista Andhika Permana',
  shortBrand: 'Krista Andhika',
  targetRole: 'Magang IT — Business Analyst',
  location: 'Kulon Progo, DI Yogyakarta',
  phone: '089647123671',
  whatsappHref: 'https://wa.me/6289647123671',
  email: 'kristaandhika1@gmail.com',
  summary:
    'Mahasiswa Sistem Informasi Universitas Kristen Satya Wacana angkatan 2024 dengan IPK 3,89/4,00 yang berminat di bidang Business Analyst. Berpengalaman sebagai full stack developer dalam membangun tiga sistem (apotek, persewaan sepeda, serta media pembelajaran matematika), dan pernah menjadi asisten dosen Arsitektur Enterprise. Mencari kesempatan magang di bidang IT sebagai Business Analyst.',
  heroSummary:
    'Mahasiswa Sistem Informasi Universitas Kristen Satya Wacana angkatan 2024 yang berminat di bidang Business Analyst. Berpengalaman sebagai full stack developer dalam membangun tiga sistem (apotek, persewaan sepeda, serta media pembelajaran matematika), dan pernah menjadi asisten dosen Arsitektur Enterprise. Mencari kesempatan magang di bidang IT sebagai Business Analyst.',
};

export const KEY_METRICS = [
  {
    value: '3,89 / 4,00',
    label: 'IPK S1 Sistem Informasi',
    context: 'Universitas Kristen Satya Wacana (2024 – sekarang)',
  },
  {
    value: '3 Sistem',
    label: 'Pengembangan Full Stack',
    context: 'Apotek, Persewaan Sepeda & Media Matematika',
  },
  {
    value: 'Asisten Dosen',
    label: 'Arsitektur Enterprise',
    context: 'Penyelarasan Proses Bisnis, Data & Aplikasi (UKSW)',
  },
  {
    value: 'Agustus – Nov 2021',
    label: 'Pengalaman PKL',
    context: 'Full Stack Developer Sistem Apotek · Bandung',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kravent-bike',
    title: 'Kravent Bike',
    subtitle: 'Sistem Persewaan Sepeda Berbasis Web',
    category: 'sistem-bisnis',
    categoryLabel: 'Sistem Bisnis & Keuangan',
    role: 'Full Stack Developer',
    techStack: ['React', 'Python', 'TiDB'],
    period: 'Proyek Pengembangan Web',
    liveUrl: 'https://kravent-bike-nine.vercel.app/#sewa',
    summary:
      'Mengembangkan sistem persewaan sepeda berbasis web secara menyeluruh dari frontend hingga backend, dilengkapi tiga peran pengguna (user, kasir, owner), perhitungan otomatis biaya sewa, dan rekap laporan keuangan.',
    highlights: [
      'Mengembangkan sistem persewaan sepeda berbasis web sebagai full stack developer dan bertanggung jawab atas seluruh proses pengembangan, dari frontend hingga backend.',
      'Membangun frontend menggunakan React, backend menggunakan Python, dan database menggunakan TiDB.',
      'Merancang sistem dengan tiga peran pengguna (user, kasir, dan owner) beserta fitur keuangan.',
      'Mengimplementasikan perhitungan otomatis biaya sewa sepeda beserta rekap laporan.',
    ],
    businessAnalystPerspective: {
      problemStatement:
        'Operasional persewaan sepeda membutuhkan pemisahan tanggung jawab antar pelaku (penyewa, petugas kasir, dan pemilik) serta pencatatan biaya sewa yang bebas kesalahan hitung manual.',
      systemObjectives: [
        'Memisahkan alur kerja dan batasan akses antara User, Kasir, dan Owner.',
        'Menghitung biaya sewa secara otomatis berdasarkan durasi dan tarif transaksi.',
        'Menyajikan rekap laporan keuangan transaksi yang terstruktur bagi Owner.',
      ],
      architectureFlow: [
        'Antarmuka React menangani formulir sewa, ringkasan transaksi kasir, dan tampilan laporan owner.',
        'Layanan backend Python memvalidasi aturan bisnis, otorisasi peran, dan kalkulasi tarif otomatis.',
        'Basis data TiDB menyimpan catatan sepeda, transaksi sewa, status pembayaran, dan histori laporan.',
      ],
      roleMatrix: [
        {
          role: 'User',
          responsibilities: 'Melihat katalog sepeda tersedia dan melakukan pemesanan sewa.',
          accessScope: 'Katalog & Riwayat Sewa Pribadi',
        },
        {
          role: 'Kasir',
          responsibilities: 'Memproses transaksi harian, verifikasi pengembalian, dan kalkulasi biaya.',
          accessScope: 'Transaksi Aktif & Modul Keuangan Harian',
        },
        {
          role: 'Owner',
          responsibilities: 'Memantau performa bisnis, unit armada, serta rekap laporan pendapatan.',
          accessScope: 'Laporan Keuangan Lengkap & Kontrol Sistem',
        },
      ],
    },
  },
  {
    id: 'gemati',
    title: 'Gemati',
    subtitle: 'Web Media Pembelajaran Matematika',
    category: 'edukasi',
    categoryLabel: 'Media Pembelajaran',
    role: 'Full Stack Developer',
    techStack: ['Python', 'TiDB'],
    period: 'Proyek Pengembangan Web',
    liveUrl: 'https://gamegemati-pi.vercel.app',
    summary:
      'Mengembangkan web media pembelajaran matematika dasar (penjumlahan dan pengurangan bilangan bulat) sebagai full stack developer menggunakan Python pada frontend dan TiDB sebagai basis data.',
    highlights: [
      'Mengembangkan web media pembelajaran matematika dasar (penjumlahan dan pengurangan bilangan bulat) sebagai full stack developer dan bertanggung jawab atas seluruh pengembangan web.',
      'Membangun frontend menggunakan Python dan database menggunakan TiDB.',
    ],
    businessAnalystPerspective: {
      problemStatement:
        'Pembelajaran konsep bilangan bulat negatif dan positif sering membingungkan siswa apabila tidak disertai alur latihan terstruktur yang mencatat progres secara konsisten.',
      systemObjectives: [
        'Menyusun alur materi penjumlahan dan pengurangan bilangan bulat yang mudah diikuti.',
        'Menyediakan validasi jawaban langsung untuk membantu pemahaman konsep bilangan.',
        'Menyimpan data materi dan aktivitas latihan secara persisten di basis data TiDB.',
      ],
      architectureFlow: [
        'Frontend berbasis Python menyajikan antarmuka materi interaktif dan latihan soal bilangan bulat.',
        'Logika evaluasi memeriksa hasil penjumlahan maupun pengurangan bilangan positif dan negatif.',
        'Basis data TiDB mengelola bank soal serta penyimpanan data pembelajaran.',
      ],
    },
  },
  {
    id: 'sistem-apotek-pkl',
    title: 'Sistem Apotek',
    subtitle: 'Sistem Informasi Operasional Apotek (PKL)',
    category: 'sistem-bisnis',
    categoryLabel: 'Pengalaman PKL · Bandung',
    role: 'Full Stack Developer',
    techStack: ['Laravel', 'Python', 'MySQL'],
    period: 'Agustus 2021 – November 2021',
    summary:
      'Mengembangkan sistem apotek secara menyeluruh dari tahap awal hingga akhir selama Praktik Kerja Lapangan (PKL) di Lawang Berkah Kreasi, Bandung menggunakan Laravel, Python, dan basis data MySQL.',
    highlights: [
      'Mengembangkan sistem apotek sebagai full stack developer selama PKL di Lawang Berkah Kreasi, Bandung dan bertanggung jawab atas seluruh proses pengembangan, dari tahap awal hingga akhir.',
      'Membangun sistem menggunakan Laravel dan Python, dengan database MySQL.',
    ],
    businessAnalystPerspective: {
      problemStatement:
        'Pengelolaan operasional apotek memerlukan pencatatan data obat, alur transaksi yang tertib, serta struktur basis data relasional yang dapat diandalkan dari awal hingga akhir alur kerja.',
      systemObjectives: [
        'Membangun sistem apotek end-to-end sesuai kebutuhan operasional selama masa PKL.',
        'Menjaga integritas data persediaan dan transaksi dalam basis data MySQL.',
        'Mengintegrasikan alur aplikasi web dengan Laravel dan layanan Python.',
      ],
      architectureFlow: [
        'Framework Laravel menangani struktur aplikasi web, routing, dan antarmuka operasional apotek.',
        'Python mendukung pemrosesan logika sistem sesuai kebutuhan pengembangan.',
        'MySQL bertindak sebagai basis data relasional untuk menyimpan catatan data apotek.',
      ],
    },
  },
];

export const EDUCATIONS: EducationItem[] = [
  {
    institution: 'Universitas Kristen Satya Wacana',
    city: 'Salatiga, Indonesia',
    degree: 'S1 Sistem Informasi',
    period: '2024 – sekarang',
    gpa: '3,89 / 4,00',
  },
  {
    institution: 'SMK Angkasa Husein Sastranegara',
    city: 'Bandung, Indonesia',
    degree: 'Rekayasa Perangkat Lunak (RPL)',
    period: '2020 – 2023',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    type: 'PKL',
    role: 'Full Stack Developer | Sistem Apotek',
    organization: 'Lawang Berkah Kreasi',
    location: 'Bandung',
    period: 'Agustus 2021 – November 2021',
    techStack: ['Laravel', 'Python', 'MySQL'],
    details: [
      'Mengembangkan sistem apotek sebagai full stack developer selama PKL dan bertanggung jawab atas seluruh proses pengembangan, dari tahap awal hingga akhir.',
      'Membangun sistem menggunakan Laravel dan Python, dengan database MySQL.',
    ],
  },
  {
    type: 'Akademik',
    role: 'Asisten Dosen | Mata Kuliah Arsitektur Enterprise',
    organization: 'Universitas Kristen Satya Wacana',
    location: 'Salatiga',
    details: [
      'Arsitektur Enterprise adalah mata kuliah yang mempelajari cara menyelaraskan proses bisnis, data, aplikasi, dan infrastruktur teknologi informasi suatu organisasi dengan tujuan bisnisnya.',
      'Membantu dosen dalam kegiatan perkuliahan dan pendampingan mahasiswa.',
    ],
  },
  {
    type: 'Organisasi',
    role: 'Bendahara | Acara Tahunan Program Studi Sistem Informasi',
    organization: 'Universitas Kristen Satya Wacana',
    location: 'Salatiga',
    details: [
      'Mengelola dan mencatat keuangan pada acara tahunan program studi Sistem Informasi Universitas Kristen Satya Wacana.',
    ],
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'SQL',
    group: 'database',
    groupLabel: 'Basis Data & Analitik',
    baApplication: 'Menyusun kueri verifikasi data, audit konsistensi transaksi, dan penarikan laporan bisnis.',
    projectEvidence: 'Sistem Apotek, Kravent Bike & Gemati',
  },
  {
    name: 'MySQL',
    group: 'database',
    groupLabel: 'Basis Data & Analitik',
    baApplication: 'Merancang skema tabel relasional dan relasi entitas untuk sistem operasional apotek.',
    projectEvidence: 'Sistem Apotek (PKL Bandung)',
  },
  {
    name: 'TiDB',
    group: 'database',
    groupLabel: 'Basis Data & Analitik',
    baApplication: 'Mengelola struktur basis data terdistribusi untuk transaksi sewa dan media belajar.',
    projectEvidence: 'Kravent Bike & Gemati',
  },
  {
    name: 'Python',
    group: 'bahasa',
    groupLabel: 'Bahasa & Logika Bisnis',
    baApplication: 'Menerjemahkan aturan bisnis (perhitungan tarif otomatis & logika sistem) ke backend.',
    projectEvidence: 'Apotek, Kravent Bike & Gemati',
  },
  {
    name: 'Java',
    group: 'bahasa',
    groupLabel: 'Bahasa & Logika Bisnis',
    baApplication: 'Pemodelan entitas berorientasi objek (OOP) guna memetakan struktur domain sistem informasi.',
    projectEvidence: 'Rekayasa Perangkat Lunak & UKSW',
  },
  {
    name: 'JavaScript',
    group: 'bahasa',
    groupLabel: 'Bahasa & Logika Bisnis',
    baApplication: 'Validasi alur interaksi pengguna di sisi klien sebelum data dikirim ke proses transaksi.',
    projectEvidence: 'Kravent Bike',
  },
  {
    name: 'Laravel',
    group: 'web',
    groupLabel: 'Antarmuka & Framework Web',
    baApplication: 'Menerapkan arsitektur MVC dan alur kontrol bisnis pada sistem manajemen apotek.',
    projectEvidence: 'Sistem Apotek (PKL Bandung)',
  },
  {
    name: 'React',
    group: 'web',
    groupLabel: 'Antarmuka & Framework Web',
    baApplication: 'Membangun prototipe antarmuka berbasis peran (User, Kasir, Owner) yang jelas dan teruji.',
    projectEvidence: 'Kravent Bike',
  },
  {
    name: 'HTML/CSS',
    group: 'web',
    groupLabel: 'Antarmuka & Framework Web',
    baApplication: 'Menyusun struktur wireframe fungsional dan hierarki informasi agar mudah dipahami pengguna.',
    projectEvidence: 'Proyek Web & Antarmuka',
  },
];

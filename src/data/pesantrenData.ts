import type {
  BeritaItem,
  KeasramaanContent,
  KegiatanSectionItem,
  LatarBelakangContent,
  LbmContent,
  MadrasahJenjangContent,
  MurotilContent,
  PageHeaderContent,
  PkbmContent,
  PortalSettings,
  PrestasiItem,
  StrukturOrganisasiMember,
} from '../types/portal';

export const GENERATED_LOGO_PATH = '/src/assets/images/logo_al_maliki_1796700037085.jpg';
export const HERO_PESANTREN_PATH = '/src/assets/images/hero_pesantren_al_maliki_1796700037976.jpg';
export const KITAB_STUDY_PATH = '/src/assets/images/madrasah_kitab_study_1796700038089.jpg';
export const QURAN_MUROTIL_PATH = '/src/assets/images/santri_quran_murotil_1796756215497.jpg';
export const BAHTSUL_MASAIL_PATH = '/src/assets/images/santri_bahtsul_masail_1796756216295.jpg';
export const PRESTASI_AWARD_PATH = '/src/assets/images/santri_prestasi_award_1796756215963.jpg';
export const PKBM_CLASS_PATH = '/src/assets/images/pkbm_kejar_paket_class_1796756217296.jpg';
export const ASRAMA_MUHADATSAH_PATH = '/src/assets/images/asrama_muhadatsah_pagi_1796756217299.jpg';

export const OFFICIAL_NAVBAR_LOGO_URL =
  'https://cdn.phototourl.com/member/2026-12-08-4565afd6-dace-4ca4-b715-69c582246fbb.png';
export const OFFICIAL_PONPES_LOGO_URL =
  'https://cdn.phototourl.com/member/2026-12-08-32220b54-dca3-4d8d-a5cb-7bc2745f8c2f.webp';
export const OFFICIAL_BANOM_LOGO_URL =
  'https://cdn.phototourl.com/member/2026-12-08-db2a2358-f5b9-4294-b02c-1d10fc40aff4.png';
export const DEFAULT_PENGURUS_URL =
  'https://enterprise-securitythreat-intellige.vercel.app/';
export const DEFAULT_SIM_MADRASAH_URL =
  'https://absensi-database-dan-sistem-managem.vercel.app/';

export function isLegacyOrEmptyLogoUrl(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  return (
    trimmed === 'https://phototourl.com' ||
    trimmed.includes('2026-12-11-6c2c8ac4-242e-45e2-8306-ad3f92c970e0') ||
    trimmed.includes('3c457b71-8b13-41bc-8e98-d0ee4d81ab51') ||
    trimmed.includes('0f99dc5b-962a-4c14-bfe6-02c156eca3b2') ||
    trimmed.includes('logo_al_maliki_1796700037085')
  );
}

export const PESANTREN_INFO = {
  namaResmi: 'Pondok Pesantren Salaf Al Maliki Pekalongan',
  namaSingkat: 'Ponpes Salaf Al Maliki',
  pengasuh: 'Romo KH. M. Saifuddin Amirin',
  alamatLengkap:
    'Jl. Pelita 3 Gg. KH. Amirin No. 53, Jenggot, Kec. Pekalongan Selatan, Kota Pekalongan 51133',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Pelita+3+Gg.+KH.+Amirin+No.+53,+Jenggot,+Pekalongan+Selatan,+Kota+Pekalongan+51133',
  sambutanPengasuh:
    'Menuntut ilmu agama adalah cahaya yang menuntun akhlak dan pengabdian umat. Di Pondok Pesantren Salaf Al Maliki, santri ditempa melalui sanad keilmuan kitab kuning yang murni, adab kepada guru dan orang tua, serta kesiapan menatap zaman tanpa kehilangan jati diri salafiyah.',
  tahunAjaran: '1447–1448 H / 2026–2027 M',
};

export const HIGHLIGHT_CARDS = [
  {
    index: '01',
    title: 'Pendidikan Salaf Murni',
    subtitle: 'Sanad Keilmuan Ahlussunnah wal Jamaah',
    description:
      'Pengkajian kitab kuning muktabarah dengan metode sorogan, bandongan, dan musyawarah kubro yang membina kedalaman pemahaman serta adab santri.',
  },
  {
    index: '02',
    title: 'Madrasah Diniyah Terstruktur',
    subtitle: 'Kurikulum Berjenjang 1 Tsanawiyah – 3 Aliyah',
    description:
      'Sistem kelas klasikal enam tahun dengan penguasaan bertahap pada ilmu alat (Nahwu, Shorof), Fiqih Syafi’iyah, Tauhid, Tafsir, dan Hadits.',
  },
  {
    index: '03',
    title: 'Digitalisasi Terpadu',
    subtitle: 'Transparansi Akademik & Administrasi',
    description:
      'Sinergi tradisi kepesantrenan dengan portal digital kepengurusan, basis data Madrasah Diniyah, dan pendaftaran santri baru secara daring.',
  },
];

export const SEJARAH_PONDOK = {
  judul: 'Sejarah & Khidmah Keilmuan',
  paragraf: [
    'Pondok Pesantren Salaf Al Maliki berdiri di kawasan Jenggot, Pekalongan Selatan, sebagai wujud ikhtiar menjaga kesinambungan tradisi tafaqquh fid-din di tengah masyarakat kota santri Pekalongan.',
    'Di bawah asuhan Romo KH. M. Saifuddin Amirin, pesantren ini menumbuhkan iklim belajar yang berakar kuat pada sanad keilmuan ulama salafus shalih—menggabungkan kedisiplinan mengaji kitab kuning, pembiasaan ibadah berjamaah, serta kemandirian hidup di asrama.',
    'Hingga kini, Pondok Pesantren Salaf Al Maliki terus berkembang dengan sistem Madrasah Diniyah yang tertata dari tingkat Tsanawiyah hingga Aliyah serta layanan administrasi terpadu bagi santri putra, santri putri, dan wali santri.',
  ],
};

export const VISI_MISI = {
  visi: 'Mencetak generasi santri yang mutafaqqih fid-din, berakhlakul karimah, berpegang teguh pada ajaran Ahlussunnah wal Jamaah An-Nahdliyah, serta siap berkhidmah bagi umat dan bangsa.',
  misi: [
    'Menyelenggarakan pengajian kitab kuning secara intensif melalui metode sorogan, bandongan, dan bahtsul masail.',
    'Mengelola Madrasah Diniyah Salafiyah berjenjang dari tingkat 1 Tsanawiyah sampai 3 Aliyah secara tertib dan terukur.',
    'Membiasakan kehidupan santri yang disiplin dalam ibadah berjamaah, qiyamullail, dzikir, dan akhlak khidmah.',
    'Membangun tata kelola pesantren yang amanah dan terintegrasi melalui sistem informasi kepengurusan dan madrasah.',
  ],
};

export const JENJANG_PENDIDIKAN = [
  {
    kode: '1 TSW',
    nama: '1 Tsanawiyah',
    fokus: 'Dasar Ilmu Alat & Fiqih Ibadah',
    kitab: 'Jurumiyah, Amtsilatut Tashrifiyah, Safinatun Najah, Aqidatul Awam, Tuhfatul Athfal',
  },
  {
    kode: '2 TSW',
    nama: '2 Tsanawiyah',
    fokus: 'Pendalaman Qowaid & Akhlak',
    kitab: 'Imrithi, Kailani, Taqrib (Fathul Qorib), Ta’limul Muta’allim, Kifayatul Awam',
  },
  {
    kode: '3 TSW',
    nama: '3 Tsanawiyah',
    fokus: 'Penguatan Nahwu Lanjut & Hadits',
    kitab: 'Alfiyah Ibnu Malik Juz 1, Fathul Qorib Lanjut, Arbain Nawawi, Qowaidul I’lal',
  },
  {
    kode: '1 ALY',
    nama: '1 Aliyah',
    fokus: 'Fiqih Muamalah, Balaghah & Tafsir',
    kitab: 'Alfiyah Ibnu Malik Juz 2, Fathul Mu’in, Jauharul Maknun, Tafsir Jalalain',
  },
  {
    kode: '2 ALY',
    nama: '2 Aliyah',
    fokus: 'Ushul Fiqih & Musthalah Hadits',
    kitab: 'Lathaiful Isyarat, Fathul Mu’in Lanjut, Baiquniyah, Bulughul Maram, Kifayatul Akhyar',
  },
  {
    kode: '3 ALY',
    nama: '3 Aliyah',
    fokus: 'Bahtsul Masail & Pengabdian',
    kitab: 'Jam’ul Jawami’, Fathul Wahhab, Ihya Ulumuddin, Ilmu Faroidh & Praktik Mengajar',
  },
];

export const KEGIATAN_HARIAN = [
  { waktu: '03:30 – 04:30', kegiatan: 'Qiyamullail, Mujahadah & Persiapan Subuh', lokasi: 'Mushola Pondok' },
  { waktu: '04:30 – 06:00', kegiatan: 'Sholat Subuh Berjamaah & Pengajian Kitab Kuning Pagi', lokasi: 'Ndalam / Aula Utama' },
  { waktu: '06:00 – 07:30', kegiatan: 'Piket Kebersihan, Sarapan & Persiapan Aktivitas Pagi', lokasi: 'Asrama Santri' },
  { waktu: '08:00 – 11:30', kegiatan: 'Sorogan Kitab, Tahfidz / Sekolah Formal (Sesuai Program)', lokasi: 'Ruang Majelis' },
  { waktu: '12:00 – 13:30', kegiatan: 'Sholat Dzuhur Berjamaah & Istirahat Siang', lokasi: 'Mushola & Asrama' },
  { waktu: '14:30 – 17:00', kegiatan: 'Kegiatan Belajar Madrasah Diniyah (1 TSW – 3 ALY)', lokasi: 'Gedung Madrasah' },
  { waktu: '17:30 – 19:30', kegiatan: 'Jamaah Maghrib, Ngaji Al-Qur’an & Jamaah Isya', lokasi: 'Mushola Pondok' },
  { waktu: '20:00 – 22:00', kegiatan: 'Musyawarah Kitab, Takror Pelajaran & Pengajian Malam', lokasi: 'Majelis Kelas' },
];

export const PILIHAN_KELAS_OPTIONS = [
  'Kelas Persiapan / I’dad (Pemula)',
  '1 Tsanawiyah',
  '2 Tsanawiyah',
  '3 Tsanawiyah',
  '1 Aliyah',
  '2 Aliyah',
  '3 Aliyah',
];

export const SYARAT_PENDAFTARAN = [
  'Niat tulus menuntut ilmu agama dan siap mematuhi tata tertib Pondok Pesantren Salaf Al Maliki.',
  'Menyerahkan fotokopi Kartu Keluarga (KK) dan Akta Kelahiran masing-masing 2 lembar saat daftar ulang.',
  'Menyerahkan fotokopi KTP Orang Tua / Wali Santri serta pas foto terbaru ukuran 3×4 (4 lembar).',
  'Diantar langsung oleh Orang Tua / Wali Santri pada saat kedatangan dan ikrar penyerahan santri.',
  'Menyelesaikan pengisian formulir pendaftaran online dan konfirmasi kepada Panitia PSB.',
];

export const ALUR_SELEKSI = [
  {
    tahap: '01',
    judul: 'Pendaftaran Online',
    jadwal: 'Setiap Hari (07:00 – 21:00 WIB)',
    detail: 'Isi formulir biodata lengkap dan dapatkan Kartu Bukti Pendaftaran 3D secara langsung.',
  },
  {
    tahap: '02',
    judul: 'Konfirmasi Panitia WA',
    jadwal: 'Maks. 1×24 Jam setelah daftar',
    detail: 'Kirimkan bukti pendaftaran ke WhatsApp Panitia PSB untuk verifikasi jadwal kehadiran.',
  },
  {
    tahap: '03',
    judul: 'Ujian Penempatan Kelas',
    jadwal: 'Gelombang I: 10–30 Syawal · Gelombang II: 1–20 Dzulqa’dah',
    detail: 'Tes baca Al-Qur’an, dasar kitab, dan wawancara bersama tim penguji Madrasah Diniyah.',
  },
  {
    tahap: '04',
    judul: 'Daftar Ulang & Mukim',
    jadwal: 'Awal Tahun Ajaran Baru',
    detail: 'Penyerahan berkas fisik, penempatan kamar asrama, dan orientasi santri baru.',
  },
];

export const MATERI_UJIAN = [
  {
    kategori: 'Baca Al-Qur’an & Tajwid',
    deskripsi: 'Kelancaran membaca Al-Qur’an bin-nadzor, makharijul huruf, serta pemahaman hukum tajwid dasar.',
  },
  {
    kategori: 'Dasar Fiqih Ibadah',
    deskripsi: 'Pemahaman praktis tata cara thaharah (wudhu & mandi wajib), bacaan dan gerakan sholat fardhu.',
  },
  {
    kategori: 'Kemampuan Kitab & Bahasa Arab',
    deskripsi: 'Khusus pendaftar kelas lanjutan (2 TSW s/d 3 ALY): tes membaca teks gundul dan pemahaman Nahwu-Shorof.',
  },
  {
    kategori: 'Wawancara Adab & Kesiapan Mukim',
    deskripsi: 'Penilaian motivasi belajar, kesiapan tinggal di asrama, dan kesepakatan wali santri.',
  },
];

export const KONTAK_PANITIA = [
  {
    id: 'putra',
    peran: 'Panitia PSB Putra',
    penanggungJawab: 'Ust. Ahmad Fauzi',
    nomorDisplay: '+62 857-0000-5113',
    nomorWa: '6285700005113',
    jamLayanan: '08:00 – 20:00 WIB',
    keterangan: 'Konsultasi asrama putra, jadwal tes masuk santri putra, dan daftar ulang.',
  },
  {
    id: 'putri',
    peran: 'Panitia PSB Putri',
    penanggungJawab: 'Ustadzah Siti Aminah',
    nomorDisplay: '+62 858-0000-5114',
    nomorWa: '6285800005114',
    jamLayanan: '08:00 – 20:00 WIB',
    keterangan: 'Konsultasi asrama putri, perlengkapan mukim, dan jadwal kedatangan santri putri.',
  },
  {
    id: 'sekretariat',
    peran: 'Sekretariat Pondok',
    penanggungJawab: 'Kantor Pusat Al Maliki',
    nomorDisplay: '+62 823-0000-5115',
    nomorWa: '6282300005115',
    jamLayanan: '08:00 – 16:30 WIB',
    keterangan: 'Surat-menyurat resmi, informasi Madrasah Diniyah, dan keperluan tamu wali santri.',
  },
];

export const DEFAULT_LATAR_BELAKANG: LatarBelakangContent = {
  judul: 'Latar Belakang Berdirinya Pondok Pesantren Salaf Al Maliki',
  fotoUrl: HERO_PESANTREN_PATH,
  paragraf: [
    'Lahirnya Pondok Pesantren Salaf Al Maliki di Kelurahan Jenggot, Pekalongan Selatan, berangkat dari keprihatinan sekaligus harapan luhur untuk menyediakan wadah pendidikan tafaqquh fid-din yang tetap menjaga kemurnian tradisi salaf di tengah perubahan zaman.',
    'Masyarakat Pekalongan dikenal memiliki tradisi keislaman yang kuat, namun tantangan globalisasi dan kesibukan pendidikan modern menuntut hadirnya lembaga asrama yang mampu menyeimbangkan kedalaman kajian kitab kuning, pembinaan akhlak harian, serta akses pendidikan kesetaraan resmi.',
    'Berbekal doa para masyayikh dan dukungan masyarakat sekitar, Pondok Pesantren Salaf Al Maliki hadir menyatukan sistem Madrasah Diniyah berjenjang, Lajnah Bahtsul Masail, program tahsin Murotilil Qur’an, hingga PKBM Kejar Paket sehingga santri tumbuh berilmu amaliyah dan berakhlak mulia.',
  ].join('\n\n'),
};

export const DEFAULT_LBM_CONTENT: LbmContent = {
  judul: 'Lajnah Bahtsul Masail (LBM) Pondok Pesantren Salaf Al Maliki',
  fotoUrl: BAHTSUL_MASAIL_PATH,
  tujuan:
    'Melatih ketajaman nalar istinbath hukum syariat santri berdasarkan kitab-kitab fiqih dan ushul fiqih muktabarah Ahlussunnah wal Jamaah, sekaligus merespons persoalan keagamaan aktual di tengah masyarakat secara argumentatif dan beradab.',
  agenda: [
    'Musyawarah Sughro Mingguan per jenjang Madrasah Diniyah (setiap malam Jumat)',
    'Bahtsul Masail Kubro Antar-Kamar & Antar-Pondok Se-Kota Pekalongan (triwulanan)',
    'Kajian Taqrib, Fathul Mu’in, Fathul Wahhab, dan Jam’ul Jawami’ bersama Dewan Mushohih',
    'Penerbitan Buletin Keputusan Hukum Islam Santri Al Maliki setiap semester',
  ].join('\n'),
  galeriItems: [
    {
      url: BAHTSUL_MASAIL_PATH,
      caption: 'Forum Bahtsul Masail Kubro santri Aliyah membahas masalah fiqih kontemporer',
    },
    {
      url: KITAB_STUDY_PATH,
      caption: 'Telaah ibarot kitab kuning muktabarah bersama dewan perumus dan mushohih',
    },
  ],
};

export const DEFAULT_MADRASAH_TSANAWIYAH: MadrasahJenjangContent = {
  artikelProfil: [
    'Tingkat Madrasah Diniyah Tsanawiyah di Pondok Pesantren Salaf Al Maliki merupakan jenjang menengah awal selama tiga tahun (Kelas 1, 2, dan 3 Tsanawiyah) yang dirancang khusus untuk membangun fondasi ilmu alat (Nahwu dan Shorof) serta penguasaan fiqih ibadah praktis.',
    'Santri dibimbing secara bertahap mulai dari pengenalan kaidah dasar dalam Jurumiyah dan Amtsilatut Tashrifiyah hingga mampu membaca dan menganalisis teks kitab kuning tanpa harakat pada tingkat 3 Tsanawiyah melalui kitab Fathul Qorib dan Alfiyah Ibnu Malik Juz 1.',
  ].join('\n\n'),
  fokusPembelajaran: [
    'Penguasaan kosa kata Arab (mufrodat), tashrif lughawi dan isthilahi, serta i’rob kalimat dasar.',
    'Hafalan nadhom wajib: Aqidatul Awam, Tuhfatul Athfal, Imrithi, dan 500 bait pertama Alfiyah Ibnu Malik.',
    'Praktik langsung ibadah harian (thaharah, sholat, adzan, dan tata krama majelis ilmu).',
  ].join('\n'),
  fotoUrl: KITAB_STUDY_PATH,
  kurikulum: [
    { id: 'tsw-1-1', kelas: '1 Tsanawiyah', mataPelajaran: 'Nahwu Dasar', kitab: 'Al-Ajurumiyah', jamPerMinggu: '4 Jam' },
    { id: 'tsw-1-2', kelas: '1 Tsanawiyah', mataPelajaran: 'Shorof Dasar', kitab: 'Amtsilatut Tashrifiyah', jamPerMinggu: '4 Jam' },
    { id: 'tsw-1-3', kelas: '1 Tsanawiyah', mataPelajaran: 'Fiqih Ibadah', kitab: 'Safinatun Najah', jamPerMinggu: '3 Jam' },
    { id: 'tsw-1-4', kelas: '1 Tsanawiyah', mataPelajaran: 'Tauhid & Tajwid', kitab: 'Aqidatul Awam & Tuhfatul Athfal', jamPerMinggu: '3 Jam' },
    { id: 'tsw-2-1', kelas: '2 Tsanawiyah', mataPelajaran: 'Nahwu Menengah', kitab: 'Nadhom Al-Imrithi', jamPerMinggu: '4 Jam' },
    { id: 'tsw-2-2', kelas: '2 Tsanawiyah', mataPelajaran: 'Shorof Lanjutan', kitab: 'Syarah Kailani & Maqshud', jamPerMinggu: '3 Jam' },
    { id: 'tsw-2-3', kelas: '2 Tsanawiyah', mataPelajaran: 'Fiqih Syafi’iyah', kitab: 'Matan Taqrib (Fathul Qorib)', jamPerMinggu: '4 Jam' },
    { id: 'tsw-2-4', kelas: '2 Tsanawiyah', mataPelajaran: 'Akhlak & Tauhid', kitab: 'Ta’limul Muta’allim & Kifayatul Awam', jamPerMinggu: '3 Jam' },
    { id: 'tsw-3-1', kelas: '3 Tsanawiyah', mataPelajaran: 'Nahwu Lanjut', kitab: 'Alfiyah Ibnu Malik (Juz 1)', jamPerMinggu: '5 Jam' },
    { id: 'tsw-3-2', kelas: '3 Tsanawiyah', mataPelajaran: 'Fiqih Muamalah Dasar', kitab: 'Fathul Qorib Lanjut', jamPerMinggu: '4 Jam' },
    { id: 'tsw-3-3', kelas: '3 Tsanawiyah', mataPelajaran: 'Hadits & Qowaid', kitab: 'Arbain Nawawi & Qowaidul I’lal', jamPerMinggu: '3 Jam' },
  ],
};

export const DEFAULT_MADRASAH_ALIYAH: MadrasahJenjangContent = {
  artikelProfil: [
    'Tingkat Madrasah Diniyah Aliyah (Kelas 1, 2, dan 3 Aliyah) merupakan jenjang pendalaman keilmuan tingkat tinggi bagi santri Pondok Pesantren Salaf Al Maliki. Pada jenjang ini, santri tidak hanya mempelajari isi kitab kuning, tetapi juga mendalami kaidah Ushul Fiqih, Ilmu Balaghah, Musthalah Hadits, serta Tafsir Al-Qur’an.',
    'Lulusan tingkat Aliyah dipersiapkan menjadi kader ulama, ustadz madrasah, dan penggerak Bahtsul Masail yang mampu menelaah referensi kitab klasik lintas bab secara mandiri.',
  ].join('\n\n'),
  fokusPembelajaran: [
    'Penyempurnaan 1002 bait Alfiyah Ibnu Malik dan penerapan ilmu Balaghah (Ma’ani, Bayan, Badi’).',
    'Kajian mendalam fiqih perbandingan dan istinbath hukum melalui Fathul Mu’in, Fathul Wahhab, dan Jam’ul Jawami’.',
    'Penguatan mental dakwah, praktik mengajar (Amaliyah Tadris), serta pengabdian masyarakat.',
  ].join('\n'),
  fotoUrl: BAHTSUL_MASAIL_PATH,
  kurikulum: [
    { id: 'aly-1-1', kelas: '1 Aliyah', mataPelajaran: 'Nahwu Penyempurnaan', kitab: 'Alfiyah Ibnu Malik (Juz 2)', jamPerMinggu: '4 Jam' },
    { id: 'aly-1-2', kelas: '1 Aliyah', mataPelajaran: 'Fiqih Lanjutan', kitab: 'Fathul Mu’in (Juz 1)', jamPerMinggu: '4 Jam' },
    { id: 'aly-1-3', kelas: '1 Aliyah', mataPelajaran: 'Balaghah & Tafsir', kitab: 'Jauharul Maknun & Tafsir Jalalain', jamPerMinggu: '4 Jam' },
    { id: 'aly-2-1', kelas: '2 Aliyah', mataPelajaran: 'Ushul Fiqih', kitab: 'Lathaiful Isyarat & Waraqat', jamPerMinggu: '4 Jam' },
    { id: 'aly-2-2', kelas: '2 Aliyah', mataPelajaran: 'Fiqih Muqaran', kitab: 'Fathul Mu’in (Juz 2) & Kifayatul Akhyar', jamPerMinggu: '4 Jam' },
    { id: 'aly-2-3', kelas: '2 Aliyah', mataPelajaran: 'Hadits & Musthalah', kitab: 'Bulughul Maram & Al-Baiquniyah', jamPerMinggu: '4 Jam' },
    { id: 'aly-3-1', kelas: '3 Aliyah', mataPelajaran: 'Ushul Fiqih Tinggi', kitab: 'Jam’ul Jawami’', jamPerMinggu: '4 Jam' },
    { id: 'aly-3-2', kelas: '3 Aliyah', mataPelajaran: 'Fiqih Tinggi', kitab: 'Fathul Wahhab', jamPerMinggu: '4 Jam' },
    { id: 'aly-3-3', kelas: '3 Aliyah', mataPelajaran: 'Tasawuf, Faroidh & Khidmah', kitab: 'Ihya Ulumuddin & Rahbiyah (Faroidh)', jamPerMinggu: '4 Jam' },
  ],
};

export const DEFAULT_PKBM_CONTENT: PkbmContent = {
  tujuan:
    'Menyelenggarakan pendidikan kesetaraan resmi berijazah negara (Paket A setara SD, Paket B setara SMP, dan Paket C setara SMA) bagi santri mukim sehingga santri dapat fokus mengaji ilmu salafiyah tanpa tertinggal hak pendidikan formalnya.',
  jadwalBelajar: [
    'Senin – Kamis (08:00 – 11:30 WIB): Pembelajaran Tatap Muka Kelas Paket B & Paket C',
    'Jumat (08:00 – 10:30 WIB): Praktikum Literasi Digital, Kewirausahaan & Pembinaan Karya Tulis',
    'Sabtu (08:30 – 11:00 WIB): Evaluasi Modul Mandiri, Latihan Soal & Pendampingan Tutor',
  ].join('\n'),
  daftarPelajaran: [
    'Pendidikan Agama Islam & Budi Pekerti',
    'Pendidikan Pancasila & Kewarganegaraan (PPKn)',
    'Bahasa Indonesia & Literasi Akademik',
    'Matematika Terapan & Logika',
    'Bahasa Inggris',
    'Ilmu Pengetahuan Alam (IPA) & Ilmu Pengetahuan Sosial (IPS)',
    'Teknologi Informasi, Desain Grafis & Keterampilan Kemandirian',
  ].join('\n'),
  galeriItems: [
    {
      url: PKBM_CLASS_PATH,
      caption: 'Kegiatan belajar tatap muka santri PKBM Kejar Paket B & C bersama tutor pembimbing',
    },
    {
      url: KITAB_STUDY_PATH,
      caption: 'Integrasi literasi akademik PKBM dengan pembelajaran klasikal di gedung madrasah',
    },
    {
      url: HERO_PESANTREN_PATH,
      caption: 'Suasana lingkungan asri kompleks belajar santri Pondok Pesantren Salaf Al Maliki',
    },
  ],
};

export const DEFAULT_MUROTIL_CONTENT: MurotilContent = {
  tujuan:
    'Membentuk generasi santri yang mampu membaca Al-Qur’an secara tartil, fasih makharijul huruf, tepat kaidah tajwid, berirama murottal yang tenang, serta menjaga adab sebagai Ahlul Qur’an.',
  metodeProgram: [
    'Talaqqi & Musyafahah langsung di hadapan ustadz bersanad setiap bakda Maghrib dan Subuh.',
    'Pemetaan tingkat bacaan mulai dari Yanbu’a / Jilid Tahsin dasar, Gharib Al-Qur’an, hingga Khataman Bin-Nadzor 30 Juz.',
    'Ujian Tasmi’ berkala setiap akhir semester untuk mengukur kelancaran, kefashihan, dan ketahanan bacaan santri.',
  ].join('\n'),
  galeriItems: [
    {
      url: QURAN_MUROTIL_PATH,
      caption: 'Halaqoh tahsin dan setoran Murotilil Qur’an santri bersama pembimbing di serambi masjid',
    },
    {
      url: HERO_PESANTREN_PATH,
      caption: 'Suasana khusyuk lantunan ayat suci Al-Qur’an sebelum jamaah sholat fardhu',
    },
    {
      url: PRESTASI_AWARD_PATH,
      caption: 'Apresiasi santri berprestasi dalam Musabaqah Tilawatil & Murotilil Qur’an',
    },
  ],
};

export const DEFAULT_KEASRAMAAN_CONTENT: KeasramaanContent = {
  tujuanOrganisasi:
    'Mewujudkan tata kehidupan asrama yang tertib, bersih, aman, dan berjiwa ukhuwah Islamiyah sehingga setiap kamar santri menjadi lingkungan terbaik untuk pembiasaan ibadah, disiplin belajar, dan kemandirian hidup.',
  kegiatanHarian: [
    '03:30 WIB: Bangun pagi, Qiyamullail, dan persiapan sholat Subuh berjamaah',
    '05:30 WIB: Mufrodat Pagi & setoran kosa kata bahasa Arab per kamar',
    '06:30 WIB: Ro’an (kebersihan kamar & lingkungan asrama) serta persiapan mengaji/PKBM',
    '14:30 WIB: Mengikuti kegiatan Madrasah Diniyah sesuai kelas masing-masing',
    '17:30 WIB: Sholat Maghrib berjamaah, Murotilil Qur’an, dan sholat Isya berjamaah',
    '20:30 WIB: Takror malam, Muhadatsah, dan pengawasan jam istirahat oleh pengurus asrama',
  ].join('\n'),
  programUnggulan: [
    {
      id: 'prog-muhadatsah',
      judul: 'Muhadatsah Bahasa Arab',
      waktu: 'Setiap Selasa & Jumat Pagi',
      deskripsi:
        'Latihan percakapan aktif bahasa Arab berpasangan di halaman pesantren untuk melatih keberanian berbicara dan penguatan kaidah Nahwu terapan.',
    },
    {
      id: 'prog-mufrodat',
      judul: 'Mufrodat Pagi',
      waktu: 'Setiap Pagi Bakda Subuh',
      deskripsi:
        'Pemberian dan setoran hafalan kosa kata bahasa Arab pilihan beserta contoh penggunaannya sebelum santri memulai aktivitas harian.',
    },
    {
      id: 'prog-jamaah',
      judul: 'Sholat Berjamaah 5 Waktu',
      waktu: 'Subuh, Dzuhur, Ashar, Maghrib, Isya',
      deskripsi:
        'Pembiasaan disiplin hadir di masjid sebelum iqomah disertai wirid, doa bersama, dan absensi jamaah yang dipantau langsung oleh pengurus asrama.',
    },
  ],
  galeriItems: [
    {
      url: ASRAMA_MUHADATSAH_PATH,
      caption: 'Program unggulan Muhadatsah Bahasa Arab pagi hari di halaman asrama pesantren',
    },
    {
      url: QURAN_MUROTIL_PATH,
      caption: 'Pembiasaan sholat berjamaah lima waktu dan tadarus bersama di mushola pondok',
    },
    {
      url: HERO_PESANTREN_PATH,
      caption: 'Lingkungan asrama yang bersih, tertib, dan kondusif bagi kenyamanan santri mukim',
    },
  ],
};

export const DEFAULT_BERITA_ITEMS: BeritaItem[] = [
  {
    id: 'berita-1',
    judul: 'Haflah Akhirussanah & Khotmil Kitab Kuning Madrasah Diniyah Al Maliki',
    tanggal: '18 Mei 2026',
    kategori: 'Madrasah Diniyah',
    penulis: 'Redaksi Media Al Maliki',
    cuplikan:
      'Ratusan wali santri menghadiri prosesi khataman Alfiyah Ibnu Malik, Imrithi, dan Fathul Qorib di halaman utama pondok.',
    isiLengkap: [
      'Pondok Pesantren Salaf Al Maliki Pekalongan kembali menyelenggarakan Haflah Akhirussanah dan Khotmil Kitab Kuning sebagai puncak syukur atas selesainya tahun pelajaran Madrasah Diniyah dari tingkat 1 Tsanawiyah hingga 3 Aliyah.',
      'Acara diawali dengan pembacaan maulid dan lalaran nadhom Imrithi serta Alfiyah Ibnu Malik oleh para santri khatimin di hadapan Pengasuh Romo KH. M. Saifuddin Amirin, dewan asatidz, dan para wali santri yang hadir memadati serambi pondok.',
      'Dalam mauidhoh hasanahnya, Pengasuh berpesan agar ilmu kitab kuning yang telah dipelajari tidak berhenti di bangku madrasah, melainkan menjadi penerang akhlak dan khidmah santri ketika kembali ke tengah masyarakat.',
    ].join('\n\n'),
    fotoUrl: HERO_PESANTREN_PATH,
    tampilDiSlider: true,
  },
  {
    id: 'berita-2',
    judul: 'Delegasi Lajnah Bahtsul Masail Al Maliki Raih Peringkat Utama Zona Pantura',
    tanggal: '12 Mei 2026',
    kategori: 'Prestasi & LBM',
    penulis: 'Tim LBM Al Maliki',
    cuplikan:
      'Tim musyawirin Aliyah berhasil mempresentasikan rumusan hukum fiqih transaksi digital menggunakan referensi kitab kuning muktabarah.',
    isiLengkap: [
      'Delegasi Lajnah Bahtsul Masail (LBM) Pondok Pesantren Salaf Al Maliki Pekalongan menorehkan capaian membanggakan dalam forum Bahtsul Masail antar-pesantren se-Karesidenan Pekalongan.',
      'Membawakan kajian mengenai akad transaksi perdagangan elektronik modern, tim Al Maliki memaparkan ta’bir fiqih dari kitab Fathul Mu’in, I’anatuth Thalibin, dan Bujairimi alal Khatib secara runtut di hadapan dewan mushohih.',
      'Ketua LBM Al Maliki menyampaikan bahwa keberhasilan ini merupakan buah dari tradisi musyawarah malam Jumat yang rutin digelar bersama para pembina asrama.',
    ].join('\n\n'),
    fotoUrl: BAHTSUL_MASAIL_PATH,
    tampilDiSlider: true,
  },
  {
    id: 'berita-3',
    judul: 'Pendaftaran Santri Baru (PSB) Tahun Ajaran 1447–1448 H Resmi Dibuka',
    tanggal: '04 Mei 2026',
    kategori: 'Informasi PSB',
    penulis: 'Panitia PSB Al Maliki',
    cuplikan:
      'Calon santri putra dan putri kini dapat mendaftar secara daring melalui portal resmi lengkap dengan Kartu Bukti Pendaftaran 3D.',
    isiLengkap: [
      'Panitia Penerimaan Santri Baru (PSB) Pondok Pesantren Salaf Al Maliki Pekalongan resmi membuka pendaftaran santri baru untuk jenjang Madrasah Diniyah kelas Persiapan (I’dad), Tsanawiyah, hingga Aliyah.',
      'Wali santri dapat mengisi formulir pendaftaran langsung pada menu Pendaftaran Online di portal resmi ini serta mengunduh atau mencetak bukti registrasi otomatis untuk dikonfirmasikan kepada panitia.',
      'Gelombang pertama ujian penempatan kelas akan berfokus pada kelancaran membaca Al-Qur’an, dasar ibadah praktis, serta kesiapan mukim santri di lingkungan asrama.',
    ].join('\n\n'),
    fotoUrl: KITAB_STUDY_PATH,
    tampilDiSlider: true,
  },
  {
    id: 'berita-4',
    judul: 'Ujian Tasmi’ 30 Juz & Sertifikasi Murotilil Qur’an Semester Genap',
    tanggal: '26 April 2026',
    kategori: 'Murotilil Qur’an',
    penulis: 'Badan Otonom Murotil',
    cuplikan:
      'Sebanyak 42 santri mengikuti ujian tasmi’ dan tashih makharijul huruf bersama dewan penguji bersanad.',
    isiLengkap: [
      'Badan Otonom Murotilil Qur’an Pondok Pesantren Salaf Al Maliki menggelar ujian tasmi’ dan evaluasi tajwid bagi santri peserta program tahsin bakda Maghrib.',
      'Setiap peserta diuji ketepatan makhraj, sifat huruf, waqof ibtida’, serta konsistensi irama tartil di hadapan dewan asatidz pengampu.',
      'Program ini diharapkan terus melahirkan santri yang beradab bersama Al-Qur’an dan siap menjadi imam serta pengajar ngaji di daerah asalnya kelak.',
    ].join('\n\n'),
    fotoUrl: QURAN_MUROTIL_PATH,
    tampilDiSlider: true,
  },
  {
    id: 'berita-5',
    judul: 'Pelaksanaan Asesmen Akhir Santri PKBM Kejar Paket B dan Paket C',
    tanggal: '19 April 2026',
    kategori: 'PKBM Kejar Paket',
    penulis: 'Pengelola PKBM Al Maliki',
    cuplikan:
      'Santri mukim mengikuti ujian kesetaraan pendidikan formal dengan tertib tanpa mengganggu jadwal mengaji kitab kuning.',
    isiLengkap: [
      'Pusat Kegiatan Belajar Masyarakat (PKBM) Pondok Pesantren Salaf Al Maliki Pekalongan melaksanakan asesmen pendidikan kesetaraan Paket B (setara SMP) dan Paket C (setara SMA).',
      'Jadwal belajar PKBM yang disusun selaras di pagi hari memungkinkan seluruh santri mengikuti pembelajaran matematika, bahasa Indonesia, bahasa Inggris, dan IPA/IPS dengan fokus penuh.',
      'Keberadaan PKBM memastikan santri tetap memperoleh ijazah formal yang diakui negara untuk melanjutkan ke jenjang perguruan tinggi.',
    ].join('\n\n'),
    fotoUrl: PKBM_CLASS_PATH,
    tampilDiSlider: false,
  },
  {
    id: 'berita-6',
    judul: 'Pekan Muhadatsah & Mufrodat Bahasa Arab Pagi Tingkatkan Kepercayaan Diri Santri',
    tanggal: '11 April 2026',
    kategori: 'Keasramaan',
    penulis: 'Bidang Keasramaan',
    cuplikan:
      'Setiap Selasa dan Jumat pagi, halaman asrama diramaikan praktik percakapan bahasa Arab aktif antarkamar.',
    isiLengkap: [
      'Bidang Keasramaan Pondok Pesantren Salaf Al Maliki terus menguatkan program unggulan Muhadatsah Bahasa Arab dan setoran Mufrodat Pagi.',
      'Kegiatan yang dipandu langsung oleh pengurus asrama ini mengajak santri mempraktikkan kosa kata harian dalam dialog berpasangan sebelum memulai pelajaran pagi.',
      'Selain memperkaya perbendaharaan kata, pembiasaan ini sangat membantu santri saat membaca dan menerjemahkan kalimat dalam kitab kuning di kelas Madrasah Diniyah.',
    ].join('\n\n'),
    fotoUrl: ASRAMA_MUHADATSAH_PATH,
    tampilDiSlider: false,
  },
  {
    id: 'berita-7',
    judul: 'Santri Al Maliki Raih Juara I Musabaqah Qiraatil Kutub Tingkat Kota Pekalongan',
    tanggal: '03 April 2026',
    kategori: 'Prestasi Santri',
    penulis: 'Redaksi Media Al Maliki',
    cuplikan:
      'Ananda Muhammad Haikal dari kelas 2 Aliyah unggul pada cabang Fiqih Kitab Fathul Mu’in menyisihkan puluhan peserta.',
    isiLengkap: [
      'Prestasi gemilang kembali ditorehkan santri Pondok Pesantren Salaf Al Maliki dalam ajang Musabaqah Qiraatil Kutub (MQK) tingkat Kota Pekalongan.',
      'Muhammad Haikal, santri kelas 2 Aliyah, berhasil meraih Juara I cabang Fiqih setelah memukau dewan hakim dengan ketepatan membaca teks gundul, penjelasan i’rob, serta pemahaman makna kitab Fathul Mu’in.',
      'Prestasi ini menjadi motivasi besar bagi adik-adik kelas di tingkat Tsanawiyah untuk semakin tekun mengikuti sorogan dan takror kitab setiap malam.',
    ].join('\n\n'),
    fotoUrl: PRESTASI_AWARD_PATH,
    tampilDiSlider: false,
  },
  {
    id: 'berita-8',
    judul: 'Sosialisasi Sistem Informasi Madrasah & Portal Pengurus Terintegrasi',
    tanggal: '25 Maret 2026',
    kategori: 'Digitalisasi Pondok',
    penulis: 'Sekretariat Pondok',
    cuplikan:
      'Pengurus asrama dan wali kelas Madrasah Diniyah mengikuti pelatihan penggunaan portal akademik dan presensi berbasis web.',
    isiLengkap: [
      'Dalam rangka mewujudkan tata kelola kepesantrenan yang tertib dan transparan, Pondok Pesantren Salaf Al Maliki mengadakan sosialisasi pemanfaatan Sistem Informasi Madrasah dan Dashboard Pengurus Pondok.',
      'Melalui sistem terpadu ini, catatan kehadiran sholat berjamaah, perkembangan nilai kitab kuning per semester, hingga surat perizinan santri tercatat lebih rapi.',
      'Digitalisasi ini tetap berjalan seiring dengan nilai-nilai ketawadhu’an dan adab salafiyah yang menjadi ruh utama pesantren.',
    ].join('\n\n'),
    fotoUrl: KITAB_STUDY_PATH,
    tampilDiSlider: false,
  },
  {
    id: 'berita-9',
    judul: 'Ro’an Akbar & Penataan Taman Asrama Menyambut Tahun Ajaran Baru',
    tanggal: '15 Maret 2026',
    kategori: 'Keasramaan',
    penulis: 'Pengurus Asrama Putra & Putri',
    cuplikan:
      'Seluruh santri bergotong royong membersihkan kompleks mushola, kamar tidur, dan halaman asrama.',
    isiLengkap: [
      'Menyambut datangnya tahun ajaran baru dan kedatangan santri baru, seluruh santri Pondok Pesantren Salaf Al Maliki melaksanakan kegiatan Ro’an Akbar bersama jajaran pengurus asrama.',
      'Ruang-ruang kelas Madrasah Diniyah, serambi masjid, tempat wudhu, serta kamar asrama ditata ulang agar bersih, sehat, dan nyaman digunakan untuk belajar.',
      'Tradisi ro’an bukan sekadar kerja bakti kebersihan, melainkan latihan tanggung jawab, kebersamaan, dan kecintaan terhadap rumah ilmu.',
    ].join('\n\n'),
    fotoUrl: HERO_PESANTREN_PATH,
    tampilDiSlider: false,
  },
];

export const DEFAULT_PRESTASI_ITEMS: PrestasiItem[] = [
  {
    id: 'prestasi-1',
    namaSantri: 'Muhammad Haikal',
    kelasJenjang: '2 Aliyah',
    judulPrestasi: 'Juara I Musabaqah Qiraatil Kutub (MQK) Cabang Fiqih Tingkat Kota Pekalongan',
    tahun: '2026',
    fotoUrl: PRESTASI_AWARD_PATH,
  },
  {
    id: 'prestasi-2',
    namaSantri: 'Ahmad Zidni Ilman',
    kelasJenjang: '3 Tsanawiyah',
    judulPrestasi: 'Juara I Lomba Hafalan Nadhom Alfiyah Ibnu Malik 500 Bait Se-Eks Karesidenan',
    tahun: '2026',
    fotoUrl: KITAB_STUDY_PATH,
  },
  {
    id: 'prestasi-3',
    namaSantri: 'Siti Nur Aisyah',
    kelasJenjang: '1 Aliyah · Murotil',
    judulPrestasi: 'Juara II Musabaqah Tilawatil & Murotilil Qur’an Pelajar Putri Jawa Tengah',
    tahun: '2026',
    fotoUrl: QURAN_MUROTIL_PATH,
  },
  {
    id: 'prestasi-4',
    namaSantri: 'Tim LBM Al-Maliki',
    kelasJenjang: '3 Aliyah',
    judulPrestasi: 'Juara I Bahtsul Masail Kubro Antar-Pesantren Zona Pantura Tengah',
    tahun: '2026',
    fotoUrl: BAHTSUL_MASAIL_PATH,
  },
];

export const DEFAULT_KEGIATAN_SECTIONS: KegiatanSectionItem[] = [
  {
    id: 'kegiatan-kitab-madin',
    judul: '1. Pengajian Kitab Kuning & Madrasah Diniyah',
    deskripsi:
      'Kegiatan belajar mengajar Madrasah Diniyah Salafiyah berjenjang (1 Tsanawiyah – 3 Aliyah) dengan metode sorogan, bandongan, serta musyawarah kitab kuning.',
    fotoItems: [
      {
        id: 'foto-kitab-1',
        url: KITAB_STUDY_PATH,
        caption: 'Halaqah pengajian kitab kuning muktabarah bersama asatidz Madrasah Diniyah.',
      },
      {
        id: 'foto-kitab-2',
        url: HERO_PESANTREN_PATH,
        caption: 'Suasana pendopo pengajian utama dan majelis taklim santri Pondok Salaf Al Maliki.',
      },
      {
        id: 'foto-kitab-3',
        url: BAHTSUL_MASAIL_PATH,
        caption: 'Musyawarah dan takror pendalaman kitab Fathul Qorib serta Alfiyah Ibnu Malik.',
      },
    ],
  },
  {
    id: 'kegiatan-lbm',
    judul: '2. Lajnah Bahtsul Masail (LBM)',
    deskripsi:
      'Forum ilmiah santri dalam mengkaji permasalahan fiqih dan ushul fiqih kontemporer merujuk langsung pada khazanah kitab kuning Ahlussunnah wal Jamaah.',
    fotoItems: [
      {
        id: 'foto-lbm-1',
        url: BAHTSUL_MASAIL_PATH,
        caption: 'Musyawarah Bahtsul Masail Kubro delegasi kamar dan jenjang Aliyah.',
      },
      {
        id: 'foto-lbm-2',
        url: PRESTASI_AWARD_PATH,
        caption: 'Apresiasi tim delegasi LBM Pondok Pesantren Salaf Al Maliki Pekalongan.',
      },
      {
        id: 'foto-lbm-3',
        url: KITAB_STUDY_PATH,
        caption: 'Telaah ibarot referensi kitab kuning muktabarah bersama dewan perumus.',
      },
    ],
  },
  {
    id: 'kegiatan-murotil',
    judul: "3. Murotilil Qur'an",
    deskripsi:
      'Pembinaan bacaan Al-Qur’an bin-nadzor, tahsin tajwid, makharijul huruf, serta setoran hafalan santri secara bertalaqqi dan bersanad.',
    fotoItems: [
      {
        id: 'foto-murotil-1',
        url: QURAN_MUROTIL_PATH,
        caption: 'Majelis simaan dan bimbingan tahsin Murotilil Qur’an santri Al Maliki.',
      },
      {
        id: 'foto-murotil-2',
        url: HERO_PESANTREN_PATH,
        caption: 'Pelaksanaan khataman dan istighotsah rutin santri putra dan putri.',
      },
      {
        id: 'foto-murotil-3',
        url: PRESTASI_AWARD_PATH,
        caption: 'Santri berprestasi program Murotilil Qur’an dalam ajang musabaqah tilawah.',
      },
    ],
  },
  {
    id: 'kegiatan-asrama',
    judul: '4. Kegiatan Keasramaan & Muhadatsah',
    deskripsi:
      'Pembiasaan harian kehidupan asrama mencakup sholat berjamaah, muhadatsah bahasa Arab pagi, ro’an kebersihan, dan pembinaan kedisiplinan santri.',
    fotoItems: [
      {
        id: 'foto-asrama-1',
        url: ASRAMA_MUHADATSAH_PATH,
        caption: 'Latihan muhadatsah bahasa Arab pagi dan penguatan adab santri di asrama.',
      },
      {
        id: 'foto-asrama-2',
        url: PKBM_CLASS_PATH,
        caption: 'Kegiatan belajar pendidikan kesetaraan PKBM Kejar Paket bagi santri mukim.',
      },
      {
        id: 'foto-asrama-3',
        url: QURAN_MUROTIL_PATH,
        caption: 'Pembiasaan sholat berjamaah lima waktu dan tadarus bersama di mushola pondok.',
      },
    ],
  },
];

export function isLegacyTwoPhotoKegiatanSections(
  sections?: KegiatanSectionItem[] | null
): boolean {
  if (!Array.isArray(sections) || sections.length !== 4) return false;
  const legacyPairs: Record<string, [string, string]> = {
    'kegiatan-kitab-madin': ['foto-kitab-1', 'foto-kitab-2'],
    'kegiatan-lbm': ['foto-lbm-1', 'foto-lbm-2'],
    'kegiatan-murotil': ['foto-murotil-1', 'foto-murotil-2'],
    'kegiatan-asrama': ['foto-asrama-1', 'foto-asrama-2'],
  };
  return sections.every((sec) => {
    const pair = legacyPairs[sec.id];
    return (
      Boolean(pair) &&
      Array.isArray(sec.fotoItems) &&
      sec.fotoItems.length === 2 &&
      sec.fotoItems[0]?.id === pair[0] &&
      sec.fotoItems[1]?.id === pair[1]
    );
  });
}

export const DEFAULT_STRUKTUR_ORGANISASI: StrukturOrganisasiMember[] = [
  {
    id: 'org-pengasuh-1',
    tier: 'pengasuh',
    peranKelompok: 'Pimpinan Tertinggi',
    nama: 'Romo KH. M. Saifuddin Amirin',
    jabatan: 'Pengasuh Pondok Pesantren Salaf Al-Maliki',
    fotoUrl: OFFICIAL_PONPES_LOGO_URL,
  },
  {
    id: 'org-yayasan-1',
    tier: 'yayasan',
    peranKelompok: 'Pengawas Yayasan',
    nama: 'KH. Ahmad Masykur, M.Ag.',
    jabatan: 'Ketua Pengawas Yayasan Al-Maliki',
    fotoUrl: OFFICIAL_PONPES_LOGO_URL,
  },
  {
    id: 'org-yayasan-2',
    tier: 'yayasan',
    peranKelompok: 'Pengawas Yayasan',
    nama: 'H. Abdul Aziz, S.H.',
    jabatan: 'Anggota Dewan Pengawas Yayasan',
    fotoUrl: OFFICIAL_BANOM_LOGO_URL,
  },
  {
    id: 'org-pimpinan-1',
    tier: 'pimpinan',
    peranKelompok: 'Pemimpin Harian',
    nama: 'Ust. Muhammad Faizun',
    jabatan: 'Ketua Pondok / Lurah Pondok',
    fotoUrl: KITAB_STUDY_PATH,
  },
  {
    id: 'org-pimpinan-2',
    tier: 'pimpinan',
    peranKelompok: 'Pemimpin Harian',
    nama: 'Ust. Ahmad Fauzan',
    jabatan: 'Wakil Ketua Pondok',
    fotoUrl: BAHTSUL_MASAIL_PATH,
  },
  {
    id: 'org-sekretaris-1',
    tier: 'sekretaris_bendahara',
    peranKelompok: 'Sekretaris',
    nama: 'Ust. Bagus Danial',
    jabatan: 'Sekretaris 1',
    fotoUrl: OFFICIAL_PONPES_LOGO_URL,
  },
  {
    id: 'org-sekretaris-2',
    tier: 'sekretaris_bendahara',
    peranKelompok: 'Sekretaris',
    nama: 'Ust. Wildan Hakim',
    jabatan: 'Sekretaris 2',
    fotoUrl: PKBM_CLASS_PATH,
  },
  {
    id: 'org-bendahara-1',
    tier: 'sekretaris_bendahara',
    peranKelompok: 'Bendahara',
    nama: 'Ust. Lukmanul Hakim',
    jabatan: 'Bendahara 1',
    fotoUrl: HERO_PESANTREN_PATH,
  },
  {
    id: 'org-bendahara-2',
    tier: 'sekretaris_bendahara',
    peranKelompok: 'Bendahara',
    nama: 'Ust. Nurul Huda',
    jabatan: 'Bendahara 2',
    fotoUrl: QURAN_MUROTIL_PATH,
  },
  {
    id: 'org-pendidikan-1',
    tier: 'dewan_pendidikan',
    peranKelompok: 'Dewan Pendidikan',
    nama: 'Ust. M. Sholihuddin',
    jabatan: 'Ketua Dewan Pendidikan (Madin)',
    fotoUrl: KITAB_STUDY_PATH,
  },
  {
    id: 'org-pendidikan-2',
    tier: 'dewan_pendidikan',
    peranKelompok: 'Dewan Pendidikan',
    nama: 'Ust. Syahrul Munir',
    jabatan: 'Staf Dewan Pendidikan (Tsanawiyah)',
    fotoUrl: BAHTSUL_MASAIL_PATH,
  },
  {
    id: 'org-pendidikan-3',
    tier: 'dewan_pendidikan',
    peranKelompok: 'Dewan Pendidikan',
    nama: 'Ust. Zainal Abidin',
    jabatan: 'Staf Dewan Pendidikan (Aliyah)',
    fotoUrl: QURAN_MUROTIL_PATH,
  },
  {
    id: 'org-keamanan-1',
    tier: 'dewan_keamanan',
    peranKelompok: 'Dewan Keamanan',
    nama: 'Ust. Ahmad Rifai',
    jabatan: 'Ketua Dewan Keamanan & Ketertiban',
    fotoUrl: ASRAMA_MUHADATSAH_PATH,
  },
  {
    id: 'org-keamanan-2',
    tier: 'dewan_keamanan',
    peranKelompok: 'Dewan Keamanan',
    nama: 'Ust. Khoirul Anam',
    jabatan: 'Staf Dewan Keamanan & Perizinan',
    fotoUrl: HERO_PESANTREN_PATH,
  },
  {
    id: 'org-keamanan-3',
    tier: 'dewan_keamanan',
    peranKelompok: 'Dewan Keamanan',
    nama: 'Ust. Maulana Yusuf',
    jabatan: 'Staf Dewan Keamanan & Keasramaan',
    fotoUrl: PRESTASI_AWARD_PATH,
  },
  {
    id: 'org-perlengkapan-1',
    tier: 'dewan_perlengkapan',
    peranKelompok: 'Dewan Perlengkapan',
    nama: 'Ust. Fajar Shodiq',
    jabatan: 'Ketua Dewan Perlengkapan & Sarpras',
    fotoUrl: HERO_PESANTREN_PATH,
  },
  {
    id: 'org-perlengkapan-2',
    tier: 'dewan_perlengkapan',
    peranKelompok: 'Dewan Perlengkapan',
    nama: 'Ust. Wahyu Hidayat',
    jabatan: 'Staf Dewan Perlengkapan',
    fotoUrl: PKBM_CLASS_PATH,
  },
  {
    id: 'org-perlengkapan-3',
    tier: 'dewan_perlengkapan',
    peranKelompok: 'Dewan Perlengkapan',
    nama: 'Ust. Hasan Basri',
    jabatan: 'Staf Dewan Perlengkapan & Kebersihan',
    fotoUrl: ASRAMA_MUHADATSAH_PATH,
  },
];

export const DEFAULT_FOTO_KEGIATAN_HEADER: PageHeaderContent = {
  badge: 'DOKUMENTASI & GALERI SANTRI',
  judul: 'Foto Kegiatan Pondok Pesantren Salaf Al-Maliki',
  deskripsi:
    'Arsip visual setiap unit kegiatan santri—mulai dari pengajian kitab kuning Madrasah Diniyah, Lajnah Bahtsul Masail, majelis Murotilil Qur’an, hingga pembinaan keasramaan dan muhadatsah.',
};

export const DEFAULT_STRUKTUR_ORGANISASI_HEADER: PageHeaderContent = {
  badge: 'KEPENGURUSAN & KHIDMAH',
  judul: 'Struktur Organisasi Pondok Pesantren Salaf Al-Maliki',
  deskripsi:
    'Bagan hierarki resmi kepengurusan Pondok Pesantren Salaf Al-Maliki Pekalongan mulai dari Pengasuh sebagai pemimpin utama, Pengawas Yayasan, Ketua Pondok sebagai pemimpin harian, Sekretaris & Bendahara, hingga Dewan Pendidikan, Keamanan, dan Perlengkapan.',
};

export const DEFAULT_PORTAL_SETTINGS: PortalSettings = {
  navbar_logo_url: OFFICIAL_NAVBAR_LOGO_URL,
  logo_ponpes_url: OFFICIAL_PONPES_LOGO_URL,
  logo_banom_url: OFFICIAL_BANOM_LOGO_URL,
  heroBannerUrl: HERO_PESANTREN_PATH,
  fotoPengasuhUrl: OFFICIAL_PONPES_LOGO_URL,
  fotoProfilUrl: KITAB_STUDY_PATH,
  galeriItems: [
    {
      url: HERO_PESANTREN_PATH,
      caption: 'Kompleks Masjid & Pendopo Pengajian Utama Pondok Pesantren Salaf Al Maliki',
    },
    {
      url: KITAB_STUDY_PATH,
      caption: 'Kajian Kitab Kuning Muktabarah dengan Metode Sorogan & Bandongan',
    },
    {
      url: GENERATED_LOGO_PATH,
      caption: 'Lambang Resmi & Sanad Keilmuan Ahlussunnah wal Jamaah',
    },
  ],
  judulUtama: 'PONDOK PESANTREN SALAF AL MALIKI PEKALONGAN',
  namaPengasuh: PESANTREN_INFO.pengasuh,
  sambutanPengasuh: PESANTREN_INFO.sambutanPengasuh,
  sejarahParagraf: SEJARAH_PONDOK.paragraf.join('\n\n'),
  visiPondok: VISI_MISI.visi,
  misiPondok: VISI_MISI.misi.join('\n'),
  alamatLengkap: PESANTREN_INFO.alamatLengkap,
  googleMapsUrl: PESANTREN_INFO.googleMapsUrl,
  waPanitiaPutra: '6285700005113',
  waPanitiaPutri: '6285800005114',
  waSekretariat: '6282300005115',
  psbDibuka: true,
  psbTutupPesan:
    'Pendaftaran Santri Baru (PSB) gelombang berjalan sedang ditutup sementara. Silakan hubungi Panitia PSB melalui menu Contact Person untuk informasi gelombang berikutnya.',
  syaratBerkasText: SYARAT_PENDAFTARAN.join('\n'),
  jadwalTesText: ALUR_SELEKSI.map((a) => `${a.judul} | ${a.jadwal} | ${a.detail}`).join('\n'),
  materiUjianText: MATERI_UJIAN.map((m) => `${m.kategori} | ${m.deskripsi}`).join('\n'),
  pengurusUrl: DEFAULT_PENGURUS_URL,
  simMadrasahUrl: DEFAULT_SIM_MADRASAH_URL,
  latarBelakang: DEFAULT_LATAR_BELAKANG,
  lbmContent: DEFAULT_LBM_CONTENT,
  madrasahTsanawiyah: DEFAULT_MADRASAH_TSANAWIYAH,
  madrasahAliyah: DEFAULT_MADRASAH_ALIYAH,
  pkbmContent: DEFAULT_PKBM_CONTENT,
  murotilContent: DEFAULT_MUROTIL_CONTENT,
  keasramaanContent: DEFAULT_KEASRAMAAN_CONTENT,
  beritaItems: DEFAULT_BERITA_ITEMS,
  prestasiItems: DEFAULT_PRESTASI_ITEMS,
  kegiatanSections: DEFAULT_KEGIATAN_SECTIONS,
  strukturOrganisasi: DEFAULT_STRUKTUR_ORGANISASI,
  fotoKegiatanHeader: DEFAULT_FOTO_KEGIATAN_HEADER,
  strukturOrganisasiHeader: DEFAULT_STRUKTUR_ORGANISASI_HEADER,
};

export function mergePortalSettings(
  base: PortalSettings,
  incoming?: (Partial<PortalSettings> & { logoUrl?: string; logoMadrasahUrl?: string }) | null
): PortalSettings {
  if (!incoming || typeof incoming !== 'object') return base;
  const rawIncoming = { ...incoming };
  const candidateNavbar = rawIncoming.navbar_logo_url;
  const candidatePonpes = rawIncoming.logo_ponpes_url || rawIncoming.logoUrl;
  const candidateBanom = rawIncoming.logo_banom_url || rawIncoming.logoMadrasahUrl;

  delete rawIncoming.logoUrl;
  delete rawIncoming.logoMadrasahUrl;

  const resolvedNavbarLogo = isLegacyOrEmptyLogoUrl(candidateNavbar)
    ? OFFICIAL_NAVBAR_LOGO_URL
    : String(candidateNavbar).trim();
  const resolvedPonpesLogo = isLegacyOrEmptyLogoUrl(candidatePonpes)
    ? OFFICIAL_PONPES_LOGO_URL
    : String(candidatePonpes).trim();
  const resolvedBanomLogo = isLegacyOrEmptyLogoUrl(candidateBanom)
    ? OFFICIAL_BANOM_LOGO_URL
    : String(candidateBanom).trim();

  const resolvedPengurusUrl =
    !rawIncoming.pengurusUrl ||
    rawIncoming.pengurusUrl === 'https://pengurus.almaliki-pekalongan.id'
      ? DEFAULT_PENGURUS_URL
      : String(rawIncoming.pengurusUrl).trim();
  const resolvedSimUrl =
    !rawIncoming.simMadrasahUrl ||
    rawIncoming.simMadrasahUrl === 'https://simad.almaliki-pekalongan.id'
      ? DEFAULT_SIM_MADRASAH_URL
      : String(rawIncoming.simMadrasahUrl).trim();

  return {
    ...base,
    ...rawIncoming,
    navbar_logo_url: resolvedNavbarLogo,
    logo_ponpes_url: resolvedPonpesLogo,
    logo_banom_url: resolvedBanomLogo,
    pengurusUrl: resolvedPengurusUrl,
    simMadrasahUrl: resolvedSimUrl,
    galeriItems: Array.isArray(incoming.galeriItems) ? incoming.galeriItems : base.galeriItems,
    latarBelakang: incoming.latarBelakang
      ? { ...base.latarBelakang, ...incoming.latarBelakang }
      : base.latarBelakang,
    lbmContent: incoming.lbmContent
      ? {
          ...base.lbmContent,
          ...incoming.lbmContent,
          galeriItems: Array.isArray(incoming.lbmContent.galeriItems)
            ? incoming.lbmContent.galeriItems
            : base.lbmContent.galeriItems,
        }
      : base.lbmContent,
    madrasahTsanawiyah: incoming.madrasahTsanawiyah
      ? {
          ...base.madrasahTsanawiyah,
          ...incoming.madrasahTsanawiyah,
          kurikulum: Array.isArray(incoming.madrasahTsanawiyah.kurikulum)
            ? incoming.madrasahTsanawiyah.kurikulum
            : base.madrasahTsanawiyah.kurikulum,
        }
      : base.madrasahTsanawiyah,
    madrasahAliyah: incoming.madrasahAliyah
      ? {
          ...base.madrasahAliyah,
          ...incoming.madrasahAliyah,
          kurikulum: Array.isArray(incoming.madrasahAliyah.kurikulum)
            ? incoming.madrasahAliyah.kurikulum
            : base.madrasahAliyah.kurikulum,
        }
      : base.madrasahAliyah,
    pkbmContent: incoming.pkbmContent
      ? {
          ...base.pkbmContent,
          ...incoming.pkbmContent,
          galeriItems: Array.isArray(incoming.pkbmContent.galeriItems)
            ? incoming.pkbmContent.galeriItems
            : base.pkbmContent.galeriItems,
        }
      : base.pkbmContent,
    murotilContent: incoming.murotilContent
      ? {
          ...base.murotilContent,
          ...incoming.murotilContent,
          galeriItems: Array.isArray(incoming.murotilContent.galeriItems)
            ? incoming.murotilContent.galeriItems
            : base.murotilContent.galeriItems,
        }
      : base.murotilContent,
    keasramaanContent: incoming.keasramaanContent
      ? {
          ...base.keasramaanContent,
          ...incoming.keasramaanContent,
          programUnggulan: Array.isArray(incoming.keasramaanContent.programUnggulan)
            ? incoming.keasramaanContent.programUnggulan
            : base.keasramaanContent.programUnggulan,
          galeriItems: Array.isArray(incoming.keasramaanContent.galeriItems)
            ? incoming.keasramaanContent.galeriItems
            : base.keasramaanContent.galeriItems,
        }
      : base.keasramaanContent,
    beritaItems: Array.isArray(incoming.beritaItems) ? incoming.beritaItems : base.beritaItems,
    prestasiItems: Array.isArray(incoming.prestasiItems)
      ? incoming.prestasiItems
      : base.prestasiItems,
    kegiatanSections:
      Array.isArray(incoming.kegiatanSections) &&
      !isLegacyTwoPhotoKegiatanSections(incoming.kegiatanSections)
        ? incoming.kegiatanSections
        : base.kegiatanSections,
    strukturOrganisasi: Array.isArray(incoming.strukturOrganisasi)
      ? incoming.strukturOrganisasi
      : base.strukturOrganisasi,
    fotoKegiatanHeader: incoming.fotoKegiatanHeader
      ? { ...base.fotoKegiatanHeader, ...incoming.fotoKegiatanHeader }
      : base.fotoKegiatanHeader,
    strukturOrganisasiHeader: incoming.strukturOrganisasiHeader
      ? { ...base.strukturOrganisasiHeader, ...incoming.strukturOrganisasiHeader }
      : base.strukturOrganisasiHeader,
  };
}

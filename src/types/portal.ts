export type MainTab =
  | 'beranda'
  | 'profil'
  | 'profil-sejarah'
  | 'profil-latar-belakang'
  | 'profil-visi-misi'
  | 'banom-murotil'
  | 'banom-lbm'
  | 'banom-pkbm'
  | 'pendidikan-tsanawiyah'
  | 'pendidikan-aliyah'
  | 'pendidikan-pkbm'
  | 'pendidikan-murotil'
  | 'pendidikan-keasramaan'
  | 'berita'
  | 'foto-kegiatan'
  | 'struktur-organisasi'
  | 'pendaftaran'
  | 'kontak'
  | 'login';

export type UserRole = 'guest' | 'admin';

export interface GaleriItem {
  url: string;
  caption: string;
}

export interface FotoKegiatanItem {
  id: string;
  url: string;
  caption: string;
}

export interface KegiatanSectionItem {
  id: string;
  judul: string;
  deskripsi: string;
  fotoItems: FotoKegiatanItem[];
}

export type StrukturTier =
  | 'pengasuh'
  | 'yayasan'
  | 'pimpinan'
  | 'sekretaris_bendahara'
  | 'dewan_pendidikan'
  | 'dewan_keamanan'
  | 'dewan_perlengkapan';

export interface StrukturOrganisasiMember {
  id: string;
  tier: StrukturTier;
  peranKelompok: string;
  nama: string;
  jabatan: string;
  fotoUrl: string;
}

export interface BeritaItem {
  id: string;
  judul: string;
  tanggal: string;
  kategori: string;
  penulis: string;
  cuplikan: string;
  isiLengkap: string;
  fotoUrl: string;
  tampilDiSlider: boolean;
}

export interface PrestasiItem {
  id: string;
  namaSantri: string;
  kelasJenjang: string;
  judulPrestasi: string;
  tahun: string;
  fotoUrl: string;
}

export interface KurikulumPelajaran {
  id: string;
  kelas: string;
  mataPelajaran: string;
  kitab: string;
  jamPerMinggu: string;
}

export interface MadrasahJenjangContent {
  artikelProfil: string;
  fokusPembelajaran: string;
  fotoUrl: string;
  kurikulum: KurikulumPelajaran[];
}

export interface PkbmContent {
  tujuan: string;
  jadwalBelajar: string;
  daftarPelajaran: string;
  galeriItems: GaleriItem[];
}

export interface MurotilContent {
  tujuan: string;
  metodeProgram: string;
  galeriItems: GaleriItem[];
}

export interface ProgramUnggulanAsrama {
  id: string;
  judul: string;
  waktu: string;
  deskripsi: string;
}

export interface KeasramaanContent {
  tujuanOrganisasi: string;
  kegiatanHarian: string;
  programUnggulan: ProgramUnggulanAsrama[];
  galeriItems: GaleriItem[];
}

export interface LatarBelakangContent {
  judul: string;
  paragraf: string;
  fotoUrl: string;
}

export interface LbmContent {
  judul: string;
  tujuan: string;
  agenda: string;
  fotoUrl: string;
  galeriItems: GaleriItem[];
}

export interface PageHeaderContent {
  badge: string;
  judul: string;
  deskripsi: string;
}

export interface PortalSettings {
  // Foto & Visual (3 Properti Logo Terpisah Permanen)
  navbar_logo_url: string;
  logo_ponpes_url: string;
  logo_banom_url: string;
  heroBannerUrl: string;
  fotoPengasuhUrl: string;
  fotoProfilUrl: string;
  galeriItems: GaleriItem[];

  // Teks Beranda, Profil & Contact Person
  judulUtama: string;
  namaPengasuh: string;
  sambutanPengasuh: string;
  sejarahParagraf: string;
  visiPondok: string;
  misiPondok: string;
  alamatLengkap: string;
  googleMapsUrl: string;
  waPanitiaPutra: string;
  waPanitiaPutri: string;
  waSekretariat: string;

  // Pengaturan PSB & Materi Ujian
  psbDibuka: boolean;
  psbTutupPesan: string;
  syaratBerkasText: string;
  jadwalTesText: string;
  materiUjianText: string;

  // Tautan 2 Aplikasi Utama
  pengurusUrl: string;
  simMadrasahUrl: string;

  // Konten Dinamis Terintegrasi Supabase Real-Time
  latarBelakang: LatarBelakangContent;
  lbmContent: LbmContent;
  madrasahTsanawiyah: MadrasahJenjangContent;
  madrasahAliyah: MadrasahJenjangContent;
  pkbmContent: PkbmContent;
  murotilContent: MurotilContent;
  keasramaanContent: KeasramaanContent;
  beritaItems: BeritaItem[];
  prestasiItems: PrestasiItem[];
  kegiatanSections: KegiatanSectionItem[];
  strukturOrganisasi: StrukturOrganisasiMember[];
  fotoKegiatanHeader: PageHeaderContent;
  strukturOrganisasiHeader: PageHeaderContent;
}

export interface AdminStatus {
  pinConfigured: boolean;
  pinSource: 'env' | 'claimed' | 'unclaimed';
  passwordConfigured: boolean;
  passwordSource: 'env' | 'claimed' | 'unclaimed';
}

export interface PendaftarPayload {
  nama_lengkap: string;
  nik: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  asal_sekolah: string;
  pilihan_kelas: string;
  alamat_lengkap: string;
  nama_wali: string;
  no_wa_wali: string;
}

export interface PendaftarRecord extends PendaftarPayload {
  id: string;
  no_pendaftaran: string;
  created_at: string;
  synced_to_supabase: boolean;
}

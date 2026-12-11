import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

interface GaleriItem {
  url: string;
  caption: string;
}

interface StoredPortalSettings {
  navbar_logo_url: string;
  logo_ponpes_url: string;
  logo_banom_url: string;
  heroBannerUrl: string;
  fotoPengasuhUrl: string;
  fotoProfilUrl: string;
  galeriItems: GaleriItem[];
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
  psbDibuka: boolean;
  psbTutupPesan: string;
  syaratBerkasText: string;
  jadwalTesText: string;
  materiUjianText: string;
  pengurusUrl: string;
  simMadrasahUrl: string;
  latarBelakang?: Record<string, unknown>;
  lbmContent?: Record<string, unknown>;
  madrasahTsanawiyah?: Record<string, unknown>;
  madrasahAliyah?: Record<string, unknown>;
  pkbmContent?: Record<string, unknown>;
  murotilContent?: Record<string, unknown>;
  keasramaanContent?: Record<string, unknown>;
  beritaItems?: unknown[];
  prestasiItems?: unknown[];
  kegiatanSections?: unknown[];
  strukturOrganisasi?: unknown[];
  fotoKegiatanHeader?: Record<string, unknown>;
  strukturOrganisasiHeader?: Record<string, unknown>;
}

interface StoredPendaftar {
  id: string;
  no_pendaftaran: string;
  nama_lengkap: string;
  nik: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  asal_sekolah: string;
  pilihan_kelas: string;
  alamat_lengkap: string;
  nama_wali: string;
  no_wa_wali: string;
  created_at: string;
  synced_to_supabase: boolean;
}

interface StoreShape {
  settings: StoredPortalSettings;
  adminPinHash?: string;
  adminPinSalt?: string;
  adminUsername?: string;
  adminPasswordHash?: string;
  adminPasswordSalt?: string;
  pendaftar: StoredPendaftar[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'portal-store.json');

if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid store path resolution');
}

const OFFICIAL_NAVBAR_LOGO_URL =
  'https://cdn.phototourl.com/member/2026-12-08-4565afd6-dace-4ca4-b715-69c582246fbb.png';
const OFFICIAL_PONPES_LOGO_URL =
  'https://cdn.phototourl.com/member/2026-12-08-32220b54-dca3-4d8d-a5cb-7bc2745f8c2f.webp';
const OFFICIAL_BANOM_LOGO_URL =
  'https://cdn.phototourl.com/member/2026-12-08-db2a2358-f5b9-4294-b02c-1d10fc40aff4.png';

function isLegacyOrEmptyLogo(url: unknown): boolean {
  if (typeof url !== 'string') return true;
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

const DEFAULT_SETTINGS: StoredPortalSettings = {
  navbar_logo_url: OFFICIAL_NAVBAR_LOGO_URL,
  logo_ponpes_url: OFFICIAL_PONPES_LOGO_URL,
  logo_banom_url: OFFICIAL_BANOM_LOGO_URL,
  heroBannerUrl: '/src/assets/images/hero_pesantren_al_maliki_1796700037976.jpg',
  fotoPengasuhUrl: OFFICIAL_PONPES_LOGO_URL,
  fotoProfilUrl: '/src/assets/images/madrasah_kitab_study_1796700038089.jpg',
  galeriItems: [
    {
      url: '/src/assets/images/hero_pesantren_al_maliki_1796700037976.jpg',
      caption: 'Kompleks Masjid & Pendopo Pengajian Utama Pondok Pesantren Salaf Al Maliki',
    },
    {
      url: '/src/assets/images/madrasah_kitab_study_1796700038089.jpg',
      caption: 'Kajian Kitab Kuning Muktabarah dengan Metode Sorogan & Bandongan',
    },
    {
      url: OFFICIAL_PONPES_LOGO_URL,
      caption: 'Lambang Resmi & Sanad Keilmuan Ahlussunnah wal Jamaah',
    },
  ],
  judulUtama: 'PONDOK PESANTREN SALAF AL MALIKI PEKALONGAN',
  namaPengasuh: 'Romo KH. M. Saifuddin Amirin',
  sambutanPengasuh:
    'Menuntut ilmu agama adalah cahaya yang menuntun akhlak dan pengabdian umat. Di Pondok Pesantren Salaf Al Maliki, santri ditempa melalui sanad keilmuan kitab kuning yang murni, adab kepada guru dan orang tua, serta kesiapan menatap zaman tanpa kehilangan jati diri salafiyah.',
  sejarahParagraf: [
    'Pondok Pesantren Salaf Al Maliki berdiri di kawasan Jenggot, Pekalongan Selatan, sebagai wujud ikhtiar menjaga kesinambungan tradisi tafaqquh fid-din di tengah masyarakat kota santri Pekalongan.',
    'Di bawah asuhan Romo KH. M. Saifuddin Amirin, pesantren ini menumbuhkan iklim belajar yang berakar kuat pada sanad keilmuan ulama salafus shalih—menggabungkan kedisiplinan mengaji kitab kuning, pembiasaan ibadah berjamaah, serta kemandirian hidup di asrama.',
    'Hingga kini, Pondok Pesantren Salaf Al Maliki terus berkembang dengan sistem Madrasah Diniyah yang tertata dari tingkat Tsanawiyah hingga Aliyah serta layanan administrasi terpadu bagi santri putra, santri putri, dan wali santri.',
  ].join('\n\n'),
  visiPondok:
    'Mencetak generasi santri yang mutafaqqih fid-din, berakhlakul karimah, berpegang teguh pada ajaran Ahlussunnah wal Jamaah An-Nahdliyah, serta siap berkhidmah bagi umat dan bangsa.',
  misiPondok: [
    'Menyelenggarakan pengajian kitab kuning secara intensif melalui metode sorogan, bandongan, dan bahtsul masail.',
    'Mengelola Madrasah Diniyah Salafiyah berjenjang dari tingkat 1 Tsanawiyah sampai 3 Aliyah secara tertib dan terukur.',
    'Membiasakan kehidupan santri yang disiplin dalam ibadah berjamaah, qiyamullail, dzikir, dan akhlak khidmah.',
    'Membangun tata kelola pesantren yang amanah dan terintegrasi melalui sistem informasi kepengurusan dan madrasah.',
  ].join('\n'),
  alamatLengkap:
    'Jl. Pelita 3 Gg. KH. Amirin No. 53, Jenggot, Kec. Pekalongan Selatan, Kota Pekalongan 51133',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Pelita+3+Gg.+KH.+Amirin+No.+53,+Jenggot,+Pekalongan+Selatan,+Kota+Pekalongan+51133',
  waPanitiaPutra: '6285700005113',
  waPanitiaPutri: '6285800005114',
  waSekretariat: '6282300005115',
  psbDibuka: true,
  psbTutupPesan:
    'Pendaftaran Santri Baru (PSB) gelombang berjalan sedang ditutup sementara. Silakan hubungi Panitia PSB melalui menu Contact Person untuk informasi gelombang berikutnya.',
  syaratBerkasText: [
    'Niat tulus menuntut ilmu agama dan siap mematuhi tata tertib Pondok Pesantren Salaf Al Maliki.',
    'Menyerahkan fotokopi Kartu Keluarga (KK) dan Akta Kelahiran masing-masing 2 lembar saat daftar ulang.',
    'Menyerahkan fotokopi KTP Orang Tua / Wali Santri serta pas foto terbaru ukuran 3×4 (4 lembar).',
    'Diantar langsung oleh Orang Tua / Wali Santri pada saat kedatangan dan ikrar penyerahan santri.',
    'Menyelesaikan pengisian formulir pendaftaran online dan konfirmasi kepada Panitia PSB.',
  ].join('\n'),
  jadwalTesText: [
    'Pendaftaran Online | Setiap Hari (07:00 – 21:00 WIB) | Isi formulir biodata lengkap dan dapatkan Kartu Bukti Pendaftaran 3D secara langsung.',
    'Konfirmasi Panitia WA | Maks. 1×24 Jam setelah daftar | Kirimkan bukti pendaftaran ke WhatsApp Panitia PSB untuk verifikasi jadwal kehadiran.',
    'Ujian Penempatan Kelas | Gelombang I: 10–30 Syawal · Gelombang II: 1–20 Dzulqa’dah | Tes baca Al-Qur’an, dasar kitab, dan wawancara bersama tim penguji Madrasah Diniyah.',
    'Daftar Ulang & Mukim | Awal Tahun Ajaran Baru | Penyerahan berkas fisik, penempatan kamar asrama, dan orientasi santri baru.',
  ].join('\n'),
  materiUjianText: [
    'Baca Al-Qur’an & Tajwid | Kelancaran membaca Al-Qur’an bin-nadzor, makharijul huruf, serta pemahaman hukum tajwid dasar.',
    'Dasar Fiqih Ibadah | Pemahaman praktis tata cara thaharah (wudhu & mandi wajib), bacaan dan gerakan sholat fardhu.',
    'Kemampuan Kitab & Bahasa Arab | Khusus pendaftar kelas lanjutan (2 TSW s/d 3 ALY): tes membaca teks gundul dan pemahaman Nahwu-Shorof.',
    'Wawancara Adab & Kesiapan Mukim | Penilaian motivasi belajar, kesiapan tinggal di asrama, dan kesepakatan wali santri.',
  ].join('\n'),
  pengurusUrl: 'https://enterprise-securitythreat-intellige.vercel.app/',
  simMadrasahUrl: 'https://absensi-database-dan-sistem-managem.vercel.app/',
};

const DEFAULT_STORE: StoreShape = {
  settings: structuredClone(DEFAULT_SETTINGS),
  pendaftar: [],
};

function ensureStoreLoaded(): StoreShape {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2), 'utf-8');
      return structuredClone(DEFAULT_STORE);
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreShape> & { config?: Partial<StoredPortalSettings> };
    // Migrate legacy config if settings wasn't present yet
    const rawSettings = {
      ...(parsed.config || {}),
      ...(parsed.settings || {}),
    } as Record<string, unknown>;

    const candidateNavbar = rawSettings.navbar_logo_url;
    const candidatePonpes = rawSettings.logo_ponpes_url || rawSettings.logoUrl;
    const candidateBanom = rawSettings.logo_banom_url || rawSettings.logoMadrasahUrl;

    const isLegacyPengurusUrl =
      !rawSettings.pengurusUrl ||
      rawSettings.pengurusUrl === 'https://pengurus.almaliki-pekalongan.id';
    const isLegacySimUrl =
      !rawSettings.simMadrasahUrl ||
      rawSettings.simMadrasahUrl === 'https://simad.almaliki-pekalongan.id';

    const needsUpgrade =
      'logoUrl' in rawSettings ||
      'logoMadrasahUrl' in rawSettings ||
      isLegacyOrEmptyLogo(candidateNavbar) ||
      isLegacyOrEmptyLogo(candidatePonpes) ||
      isLegacyOrEmptyLogo(candidateBanom) ||
      isLegacyPengurusUrl ||
      isLegacySimUrl;

    delete rawSettings.logoUrl;
    delete rawSettings.logoMadrasahUrl;

    const mergedSettings: StoredPortalSettings = {
      ...DEFAULT_SETTINGS,
      ...(rawSettings as Partial<StoredPortalSettings>),
      navbar_logo_url: isLegacyOrEmptyLogo(candidateNavbar)
        ? OFFICIAL_NAVBAR_LOGO_URL
        : String(candidateNavbar).trim(),
      logo_ponpes_url: isLegacyOrEmptyLogo(candidatePonpes)
        ? OFFICIAL_PONPES_LOGO_URL
        : String(candidatePonpes).trim(),
      logo_banom_url: isLegacyOrEmptyLogo(candidateBanom)
        ? OFFICIAL_BANOM_LOGO_URL
        : String(candidateBanom).trim(),
      pengurusUrl: isLegacyPengurusUrl
        ? DEFAULT_SETTINGS.pengurusUrl
        : String(rawSettings.pengurusUrl).trim(),
      simMadrasahUrl: isLegacySimUrl
        ? DEFAULT_SETTINGS.simMadrasahUrl
        : String(rawSettings.simMadrasahUrl).trim(),
    };

    const hydratedStore: StoreShape = {
      settings: mergedSettings,
      adminPinHash: parsed.adminPinHash,
      adminPinSalt: parsed.adminPinSalt,
      adminUsername: parsed.adminUsername,
      adminPasswordHash: parsed.adminPasswordHash,
      adminPasswordSalt: parsed.adminPasswordSalt,
      pendaftar: Array.isArray(parsed.pendaftar) ? parsed.pendaftar : [],
    };

    if (needsUpgrade) {
      persistStore(hydratedStore);
    }

    return hydratedStore;
  } catch (err) {
    console.error('Failed to read portal store, using defaults:', err);
    return structuredClone(DEFAULT_STORE);
  }
}

function persistStore(store: StoreShape): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = path.resolve(DATA_DIR, 'portal-store.tmp.json');
  if (!tmpPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp store path');
  }
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function isValidHttpUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 800) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isValidImageOrAssetUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 800) return false;
  if (
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/uploads/')
  ) {
    return !trimmed.includes('..');
  }
  return isValidHttpUrl(trimmed);
}

function sanitizeGaleriArray(raw: unknown, fallback: GaleriItem[]): GaleriItem[] {
  if (!Array.isArray(raw)) return fallback;
  const out: GaleriItem[] = [];
  for (const item of raw.slice(0, 24)) {
    if (item && typeof item === 'object' && isValidImageOrAssetUrl((item as GaleriItem).url)) {
      out.push({
        url: String((item as GaleriItem).url).trim(),
        caption: sanitizeText((item as GaleriItem).caption, 240, 'Dokumentasi Kegiatan Santri'),
      });
    }
  }
  return out;
}

function sanitizePhoneNumber(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    digits = '62' + digits.slice(1);
  }
  return digits;
}

function sanitizeText(raw: unknown, maxLen: number, fallback: string): string {
  if (typeof raw !== 'string') return fallback;
  return raw.trim().slice(0, maxLen);
}

function hashSecret(secret: string, saltHex?: string): { hash: string; salt: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(secret, salt, 64).toString('hex');
  return { hash: derived, salt };
}

function safeEqualStrings(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

// In-memory short-lived admin session tokens (2 hours TTL)
const activeAdminTokens = new Map<string, number>();

function issueAdminToken(): string {
  const now = Date.now();
  for (const [tok, exp] of activeAdminTokens.entries()) {
    if (exp <= now) activeAdminTokens.delete(tok);
  }
  const token = crypto.randomBytes(32).toString('hex');
  activeAdminTokens.set(token, now + 2 * 60 * 60 * 1000);
  return token;
}

function verifyAdminBearer(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Sesi admin diperlukan.' });
  }
  const token = header.slice('Bearer '.length).trim();
  const expiresAt = activeAdminTokens.get(token);
  if (!expiresAt || expiresAt <= Date.now()) {
    activeAdminTokens.delete(token);
    return res.status(401).json({ error: 'Sesi admin telah berakhir. Silakan login kembali.' });
  }
  next();
}

// Per-IP rate limiter for auth attempts
const authAttempts = new Map<string, { count: number; resetAt: number }>();

function checkAuthRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = authAttempts.get(ip);
  if (!record || record.resetAt <= now) {
    authAttempts.set(ip, { count: 1, resetAt: now + 5 * 60 * 1000 });
    return true;
  }
  if (record.count >= 12) {
    return false;
  }
  record.count += 1;
  return true;
}

// Connected SSE listeners for real-time settings push across all devices
const sseClients = new Set<Response>();

function broadcastSettingsUpdate(settings: StoredPortalSettings) {
  const payload = `data: ${JSON.stringify(settings)}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(payload);
    } catch {
      sseClients.delete(client);
    }
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;
  const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');

  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }

  app.use(express.json({ limit: '5mb' }));
  app.use(
    '/uploads',
    express.static(UPLOADS_DIR, {
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    })
  );

  // Admin-only secure image upload (PNG/JPG/WEBP up to 3MB)
  app.post('/api/upload-image', verifyAdminBearer, (req, res) => {
    const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType.toLowerCase() : '';
    const base64Data = typeof req.body?.base64Data === 'string' ? req.body.base64Data : '';

    const extMap: Record<string, string> = {
      'image/jpeg': 'jpg',
      'image/jpg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
    };
    const ext = extMap[mimeType];
    if (!ext) {
      return res.status(400).json({
        error: 'Format gambar harus JPG, PNG, atau WEBP.',
      });
    }

    const cleanedBase64 = base64Data.replace(/^data:[^;]+;base64,/, '').trim();
    if (!cleanedBase64) {
      return res.status(400).json({ error: 'Data gambar tidak boleh kosong.' });
    }

    const buffer = Buffer.from(cleanedBase64, 'base64');
    if (buffer.length === 0 || buffer.length > 3 * 1024 * 1024) {
      return res.status(400).json({ error: 'Ukuran file foto maksimal 3 MB.' });
    }

    // Verify magic bytes for JPEG/PNG/WEBP
    const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isPng =
      buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
    const isWebp =
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP';

    if ((ext === 'jpg' && !isJpeg) || (ext === 'png' && !isPng) || (ext === 'webp' && !isWebp)) {
      return res.status(400).json({ error: 'Isi file tidak sesuai format gambar yang dipilih.' });
    }

    const filename = `${crypto.randomUUID()}.${ext}`;
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      return res.status(400).json({ error: 'Path penyimpanan tidak valid.' });
    }

    fs.writeFileSync(targetPath, buffer);
    res.json({ url: `/uploads/${filename}` });
  });

  // Public Settings Endpoints
  app.get('/api/portal-settings', (_req, res) => {
    const store = ensureStoreLoaded();
    res.json(store.settings);
  });

  app.get('/api/portal-settings/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const store = ensureStoreLoaded();
    res.write(`data: ${JSON.stringify(store.settings)}\n\n`);

    sseClients.add(res);
    req.on('close', () => {
      sseClients.delete(res);
    });
  });

  // Legacy endpoint alias
  app.get('/api/portal-config', (_req, res) => {
    const store = ensureStoreLoaded();
    res.json({
      pengurusUrl: store.settings.pengurusUrl,
      simMadrasahUrl: store.settings.simMadrasahUrl,
      navbar_logo_url: store.settings.navbar_logo_url,
      logo_ponpes_url: store.settings.logo_ponpes_url,
      logo_banom_url: store.settings.logo_banom_url,
      waPanitiaPutra: store.settings.waPanitiaPutra,
      waPanitiaPutri: store.settings.waPanitiaPutri,
      waSekretariat: store.settings.waSekretariat,
    });
  });

  // Admin RBAC Auth Status
  app.get('/api/admin/status', (_req, res) => {
    const envPin = (process.env.ADMIN_PIN || '').trim();
    const envUser = (process.env.ADMIN_USERNAME || '').trim();
    const envPass = (process.env.ADMIN_PASSWORD || '').trim();
    const store = ensureStoreLoaded();

    const pinSource = envPin
      ? 'env'
      : store.adminPinHash && store.adminPinSalt
        ? 'claimed'
        : 'unclaimed';

    const passwordSource =
      envUser && envPass
        ? 'env'
        : store.adminUsername && store.adminPasswordHash && store.adminPasswordSalt
          ? 'claimed'
          : 'unclaimed';

    res.json({
      pinConfigured: pinSource !== 'unclaimed',
      pinSource,
      passwordConfigured: passwordSource !== 'unclaimed',
      passwordSource,
    });
  });

  // First-run PIN bootstrap (6-digit PIN)
  app.post('/api/admin/bootstrap-pin', (req, res) => {
    const envPin = (process.env.ADMIN_PIN || '').trim();
    if (envPin) {
      return res.status(403).json({ error: 'PIN Admin telah dikonfigurasi melalui server environment.' });
    }

    const store = ensureStoreLoaded();
    if (store.adminPinHash && store.adminPinSalt) {
      return res.status(409).json({ error: 'PIN Admin sudah pernah ditetapkan.' });
    }

    const rawPin = typeof req.body?.pin === 'string' ? req.body.pin.trim() : '';
    if (!/^\d{6}$/.test(rawPin)) {
      return res.status(400).json({ error: 'PIN Admin harus terdiri dari tepat 6 digit angka.' });
    }

    const { hash, salt } = hashSecret(rawPin);
    store.adminPinHash = hash;
    store.adminPinSalt = salt;
    persistStore(store);

    res.json({ token: issueAdminToken() });
  });

  // Verify 6-digit PIN
  app.post('/api/admin/verify-pin', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkAuthRateLimit(clientIp)) {
      return res.status(429).json({ error: 'Terlalu banyak percobaan login. Coba lagi dalam 5 menit.' });
    }

    const rawPin = typeof req.body?.pin === 'string' ? req.body.pin.trim() : '';
    if (!/^\d{6}$/.test(rawPin)) {
      return res.status(400).json({ error: 'Masukkan tepat 6 digit angka PIN Admin.' });
    }

    const envPin = (process.env.ADMIN_PIN || '').trim();
    if (envPin) {
      if (!safeEqualStrings(rawPin, envPin)) {
        return res.status(401).json({ error: 'PIN Admin tidak sesuai.' });
      }
      return res.json({ token: issueAdminToken() });
    }

    const store = ensureStoreLoaded();
    if (!store.adminPinHash || !store.adminPinSalt) {
      return res.status(400).json({ error: 'PIN Admin belum ditetapkan.' });
    }

    const { hash } = hashSecret(rawPin, store.adminPinSalt);
    if (!safeEqualStrings(hash, store.adminPinHash)) {
      return res.status(401).json({ error: 'PIN Admin tidak sesuai.' });
    }

    return res.json({ token: issueAdminToken() });
  });

  // First-run Username & Password bootstrap
  app.post('/api/admin/bootstrap-credentials', (req, res) => {
    const envUser = (process.env.ADMIN_USERNAME || '').trim();
    const envPass = (process.env.ADMIN_PASSWORD || '').trim();
    if (envUser && envPass) {
      return res.status(403).json({ error: 'Username & Password Admin diatur oleh server environment.' });
    }

    const store = ensureStoreLoaded();
    if (store.adminUsername && store.adminPasswordHash && store.adminPasswordSalt) {
      return res.status(409).json({ error: 'Akun Admin sudah pernah ditetapkan.' });
    }

    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (username.length < 3 || username.length > 40) {
      return res.status(400).json({ error: 'Username Admin minimal 3 karakter.' });
    }
    if (password.length < 6 || password.length > 100) {
      return res.status(400).json({ error: 'Password Admin minimal 6 karakter.' });
    }

    const { hash, salt } = hashSecret(password);
    store.adminUsername = username;
    store.adminPasswordHash = hash;
    store.adminPasswordSalt = salt;
    persistStore(store);

    res.json({ token: issueAdminToken() });
  });

  // Verify Username & Password
  app.post('/api/admin/verify-password', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkAuthRateLimit(clientIp)) {
      return res.status(429).json({ error: 'Terlalu banyak percobaan login. Coba lagi dalam 5 menit.' });
    }

    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!username || !password) {
      return res.status(400).json({ error: 'Username dan password wajib diisi.' });
    }

    const envUser = (process.env.ADMIN_USERNAME || '').trim();
    const envPass = (process.env.ADMIN_PASSWORD || '').trim();
    if (envUser && envPass) {
      if (!safeEqualStrings(username, envUser) || !safeEqualStrings(password, envPass)) {
        return res.status(401).json({ error: 'Username atau password Admin tidak sesuai.' });
      }
      return res.json({ token: issueAdminToken() });
    }

    const store = ensureStoreLoaded();
    if (!store.adminUsername || !store.adminPasswordHash || !store.adminPasswordSalt) {
      return res.status(400).json({ error: 'Akun Username & Password Admin belum ditetapkan.' });
    }

    const { hash } = hashSecret(password, store.adminPasswordSalt);
    if (!safeEqualStrings(username, store.adminUsername) || !safeEqualStrings(hash, store.adminPasswordHash)) {
      return res.status(401).json({ error: 'Username atau password Admin tidak sesuai.' });
    }

    return res.json({ token: issueAdminToken() });
  });

  // Change 6-digit Admin PIN (Admin Authenticated)
  app.put('/api/admin/change-pin', verifyAdminBearer, (req, res) => {
    const envPin = (process.env.ADMIN_PIN || '').trim();
    if (envPin) {
      return res.status(400).json({
        error:
          'PIN Admin saat ini dikelola melalui Secrets (ADMIN_PIN). Ubah variabel ADMIN_PIN di pengaturan Secrets untuk menggantinya.',
      });
    }

    const newPin = typeof req.body?.newPin === 'string' ? req.body.newPin.trim() : '';
    if (!/^\d{6}$/.test(newPin)) {
      return res.status(400).json({ error: 'PIN Admin baru harus terdiri dari tepat 6 digit angka.' });
    }

    const store = ensureStoreLoaded();
    const { hash, salt } = hashSecret(newPin);
    store.adminPinHash = hash;
    store.adminPinSalt = salt;
    persistStore(store);

    res.json({ success: true, message: 'PIN Admin 6 digit berhasil diperbarui.' });
  });

  // Update Complete CMS Settings (Admin Authenticated)
  app.put('/api/portal-settings', verifyAdminBearer, (req, res) => {
    const body = req.body || {};
    const store = ensureStoreLoaded();
    const prev = store.settings;

    if (body.pengurusUrl !== undefined && !isValidHttpUrl(body.pengurusUrl)) {
      return res.status(400).json({ error: 'URL Dashboard Pengurus harus diawali http:// atau https://' });
    }
    if (body.simMadrasahUrl !== undefined && !isValidHttpUrl(body.simMadrasahUrl)) {
      return res.status(400).json({ error: 'URL Sistem Informasi Madrasah harus diawali http:// atau https://' });
    }
    if (body.googleMapsUrl !== undefined && !isValidHttpUrl(body.googleMapsUrl)) {
      return res.status(400).json({ error: 'URL Google Maps harus diawali http:// atau https://' });
    }

    for (const imgField of [
      'navbar_logo_url',
      'logo_ponpes_url',
      'logo_banom_url',
      'heroBannerUrl',
      'fotoPengasuhUrl',
      'fotoProfilUrl',
    ] as const) {
      if (body[imgField] !== undefined && !isValidImageOrAssetUrl(body[imgField])) {
        return res.status(400).json({ error: `URL gambar (${imgField}) tidak valid.` });
      }
    }

    const nextGaleri = sanitizeGaleriArray(body.galeriItems, prev.galeriItems);

    const sanitizeNestedGaleri = (
      incomingObj: unknown,
      prevObj: Record<string, unknown> | undefined
    ): Record<string, unknown> | undefined => {
      if (!incomingObj || typeof incomingObj !== 'object') return prevObj;
      const record = { ...(prevObj || {}), ...(incomingObj as Record<string, unknown>) };
      if ('galeriItems' in record) {
        const prevG = Array.isArray(prevObj?.galeriItems) ? (prevObj?.galeriItems as GaleriItem[]) : [];
        record.galeriItems = sanitizeGaleriArray(record.galeriItems, prevG);
      }
      if ('fotoUrl' in record && !isValidImageOrAssetUrl(record.fotoUrl)) {
        record.fotoUrl =
          typeof prevObj?.fotoUrl === 'string'
            ? prevObj.fotoUrl
            : '/src/assets/images/hero_pesantren_al_maliki_1796700037976.jpg';
      }
      return record;
    };

    let nextBerita = prev.beritaItems;
    if (Array.isArray(body.beritaItems)) {
      nextBerita = body.beritaItems.slice(0, 30).map((item: Record<string, unknown>, idx: number) => ({
        id: sanitizeText(item?.id, 64, `berita-${Date.now()}-${idx}`),
        judul: sanitizeText(item?.judul, 220, 'Berita Pondok Pesantren'),
        tanggal: sanitizeText(item?.tanggal, 60, 'Hari ini'),
        kategori: sanitizeText(item?.kategori, 80, 'Kegiatan Pondok'),
        penulis: sanitizeText(item?.penulis, 100, 'Redaksi Al Maliki'),
        cuplikan: sanitizeText(item?.cuplikan, 400, ''),
        isiLengkap: sanitizeText(item?.isiLengkap, 8000, ''),
        fotoUrl: isValidImageOrAssetUrl(item?.fotoUrl)
          ? String(item.fotoUrl).trim()
          : '/src/assets/images/hero_pesantren_al_maliki_1796700037976.jpg',
        tampilDiSlider: Boolean(item?.tampilDiSlider),
      }));
    }

    let nextPrestasi = prev.prestasiItems;
    if (Array.isArray(body.prestasiItems)) {
      nextPrestasi = body.prestasiItems.slice(0, 30).map((item: Record<string, unknown>, idx: number) => ({
        id: sanitizeText(item?.id, 64, `prestasi-${Date.now()}-${idx}`),
        namaSantri: sanitizeText(item?.namaSantri, 140, 'Santri Al Maliki'),
        kelasJenjang: sanitizeText(item?.kelasJenjang, 80, 'Madrasah Diniyah'),
        judulPrestasi: sanitizeText(item?.judulPrestasi, 240, 'Prestasi Santri'),
        tahun: sanitizeText(item?.tahun, 16, '2026'),
        fotoUrl: isValidImageOrAssetUrl(item?.fotoUrl)
          ? String(item.fotoUrl).trim()
          : '/src/assets/images/santri_prestasi_award_1796756215963.jpg',
      }));
    }

    const updated: StoredPortalSettings = {
      navbar_logo_url: body.navbar_logo_url
        ? body.navbar_logo_url.trim()
        : prev.navbar_logo_url || OFFICIAL_NAVBAR_LOGO_URL,
      logo_ponpes_url: body.logo_ponpes_url
        ? body.logo_ponpes_url.trim()
        : prev.logo_ponpes_url || OFFICIAL_PONPES_LOGO_URL,
      logo_banom_url: body.logo_banom_url
        ? body.logo_banom_url.trim()
        : prev.logo_banom_url || OFFICIAL_BANOM_LOGO_URL,
      heroBannerUrl: body.heroBannerUrl ? body.heroBannerUrl.trim() : prev.heroBannerUrl,
      fotoPengasuhUrl: body.fotoPengasuhUrl ? body.fotoPengasuhUrl.trim() : prev.fotoPengasuhUrl,
      fotoProfilUrl: body.fotoProfilUrl ? body.fotoProfilUrl.trim() : prev.fotoProfilUrl,
      galeriItems: nextGaleri,
      judulUtama: sanitizeText(body.judulUtama, 160, prev.judulUtama) || prev.judulUtama,
      namaPengasuh: sanitizeText(body.namaPengasuh, 120, prev.namaPengasuh) || prev.namaPengasuh,
      sambutanPengasuh:
        sanitizeText(body.sambutanPengasuh, 1500, prev.sambutanPengasuh) || prev.sambutanPengasuh,
      sejarahParagraf:
        sanitizeText(body.sejarahParagraf, 4000, prev.sejarahParagraf) || prev.sejarahParagraf,
      visiPondok: sanitizeText(body.visiPondok, 1000, prev.visiPondok) || prev.visiPondok,
      misiPondok: sanitizeText(body.misiPondok, 2500, prev.misiPondok) || prev.misiPondok,
      alamatLengkap: sanitizeText(body.alamatLengkap, 400, prev.alamatLengkap) || prev.alamatLengkap,
      googleMapsUrl: body.googleMapsUrl ? body.googleMapsUrl.trim() : prev.googleMapsUrl,
      waPanitiaPutra: sanitizePhoneNumber(body.waPanitiaPutra) || prev.waPanitiaPutra,
      waPanitiaPutri: sanitizePhoneNumber(body.waPanitiaPutri) || prev.waPanitiaPutri,
      waSekretariat: sanitizePhoneNumber(body.waSekretariat) || prev.waSekretariat,
      psbDibuka: typeof body.psbDibuka === 'boolean' ? body.psbDibuka : prev.psbDibuka,
      psbTutupPesan: sanitizeText(body.psbTutupPesan, 600, prev.psbTutupPesan) || prev.psbTutupPesan,
      syaratBerkasText:
        sanitizeText(body.syaratBerkasText, 3000, prev.syaratBerkasText) || prev.syaratBerkasText,
      jadwalTesText: sanitizeText(body.jadwalTesText, 3000, prev.jadwalTesText) || prev.jadwalTesText,
      materiUjianText:
        sanitizeText(body.materiUjianText, 3000, prev.materiUjianText) || prev.materiUjianText,
      pengurusUrl: body.pengurusUrl ? body.pengurusUrl.trim() : prev.pengurusUrl,
      simMadrasahUrl: body.simMadrasahUrl ? body.simMadrasahUrl.trim() : prev.simMadrasahUrl,
      latarBelakang: sanitizeNestedGaleri(body.latarBelakang, prev.latarBelakang),
      lbmContent: sanitizeNestedGaleri(body.lbmContent, prev.lbmContent),
      madrasahTsanawiyah: sanitizeNestedGaleri(body.madrasahTsanawiyah, prev.madrasahTsanawiyah),
      madrasahAliyah: sanitizeNestedGaleri(body.madrasahAliyah, prev.madrasahAliyah),
      pkbmContent: sanitizeNestedGaleri(body.pkbmContent, prev.pkbmContent),
      murotilContent: sanitizeNestedGaleri(body.murotilContent, prev.murotilContent),
      keasramaanContent: sanitizeNestedGaleri(body.keasramaanContent, prev.keasramaanContent),
      beritaItems: nextBerita,
      prestasiItems: nextPrestasi,
      kegiatanSections: Array.isArray(body.kegiatanSections)
        ? body.kegiatanSections.slice(0, 24)
        : prev.kegiatanSections,
      strukturOrganisasi: Array.isArray(body.strukturOrganisasi)
        ? body.strukturOrganisasi.slice(0, 60)
        : prev.strukturOrganisasi,
      fotoKegiatanHeader:
        body.fotoKegiatanHeader && typeof body.fotoKegiatanHeader === 'object'
          ? {
              badge: sanitizeText(body.fotoKegiatanHeader.badge, 80, 'DOKUMENTASI & GALERI SANTRI'),
              judul: sanitizeText(
                body.fotoKegiatanHeader.judul,
                160,
                'Foto Kegiatan Pondok Pesantren Salaf Al-Maliki'
              ),
              deskripsi: sanitizeText(body.fotoKegiatanHeader.deskripsi, 600, ''),
            }
          : prev.fotoKegiatanHeader,
      strukturOrganisasiHeader:
        body.strukturOrganisasiHeader && typeof body.strukturOrganisasiHeader === 'object'
          ? {
              badge: sanitizeText(
                body.strukturOrganisasiHeader.badge,
                80,
                'KEPENGURUSAN & KHIDMAH'
              ),
              judul: sanitizeText(
                body.strukturOrganisasiHeader.judul,
                160,
                'Struktur Organisasi Pondok Pesantren Salaf Al-Maliki'
              ),
              deskripsi: sanitizeText(body.strukturOrganisasiHeader.deskripsi, 600, ''),
            }
          : prev.strukturOrganisasiHeader,
    };

    store.settings = updated;
    persistStore(store);
    broadcastSettingsUpdate(updated);

    res.json({ settings: updated });
  });

  // PSB Stats (Public aggregate count only)
  app.get('/api/pendaftar/stats', (_req, res) => {
    const store = ensureStoreLoaded();
    res.json({ totalPendaftar: store.pendaftar.length });
  });

  // Admin-only full PSB pendaftar list
  app.get('/api/pendaftar', verifyAdminBearer, (_req, res) => {
    const store = ensureStoreLoaded();
    const sorted = [...store.pendaftar].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    res.json({ data: sorted });
  });

  // Public PSB registration endpoint
  app.post('/api/pendaftar', (req, res) => {
    const store = ensureStoreLoaded();
    if (!store.settings.psbDibuka) {
      return res.status(403).json({
        error: store.settings.psbTutupPesan || 'Pendaftaran Santri Baru sedang ditutup.',
      });
    }

    const body = req.body || {};
    const nama_lengkap = typeof body.nama_lengkap === 'string' ? body.nama_lengkap.trim() : '';
    const nik = typeof body.nik === 'string' ? body.nik.replace(/\D/g, '') : '';
    const tempat_lahir = typeof body.tempat_lahir === 'string' ? body.tempat_lahir.trim() : '';
    const tanggal_lahir = typeof body.tanggal_lahir === 'string' ? body.tanggal_lahir.trim() : '';
    const asal_sekolah = typeof body.asal_sekolah === 'string' ? body.asal_sekolah.trim() : '';
    const pilihan_kelas = typeof body.pilihan_kelas === 'string' ? body.pilihan_kelas.trim() : '';
    const alamat_lengkap = typeof body.alamat_lengkap === 'string' ? body.alamat_lengkap.trim() : '';
    const nama_wali = typeof body.nama_wali === 'string' ? body.nama_wali.trim() : '';
    const no_wa_wali = sanitizePhoneNumber(body.no_wa_wali);
    const synced_to_supabase = Boolean(body.synced_to_supabase);

    if (nama_lengkap.length < 3 || nama_lengkap.length > 120) {
      return res.status(400).json({ error: 'Nama lengkap minimal 3 karakter.' });
    }
    if (nik.length !== 16) {
      return res.status(400).json({ error: 'NIK harus terdiri dari tepat 16 digit angka.' });
    }
    if (!tempat_lahir || !tanggal_lahir) {
      return res.status(400).json({ error: 'Tempat dan tanggal lahir wajib diisi.' });
    }
    if (!asal_sekolah) {
      return res.status(400).json({ error: 'Asal sekolah wajib diisi.' });
    }
    if (!pilihan_kelas) {
      return res.status(400).json({ error: 'Pilihan kelas/jenjang wajib dipilih.' });
    }
    if (alamat_lengkap.length < 6) {
      return res.status(400).json({ error: 'Alamat lengkap wajib diisi dengan jelas.' });
    }
    if (!nama_wali) {
      return res.status(400).json({ error: 'Nama orang tua/wali wajib diisi.' });
    }
    if (no_wa_wali.length < 10 || no_wa_wali.length > 16) {
      return res.status(400).json({ error: 'Nomor WhatsApp wali tidak valid.' });
    }

    const sequence = String(store.pendaftar.length + 1).padStart(4, '0');
    const record: StoredPendaftar = {
      id: crypto.randomUUID(),
      no_pendaftaran: `PSB-AM-2026-${sequence}`,
      nama_lengkap,
      nik,
      tempat_lahir,
      tanggal_lahir,
      asal_sekolah,
      pilihan_kelas,
      alamat_lengkap,
      nama_wali,
      no_wa_wali,
      created_at: new Date().toISOString(),
      synced_to_supabase,
    };

    store.pendaftar.push(record);
    persistStore(store);

    res.status(201).json({ data: record, totalPendaftar: store.pendaftar.length });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

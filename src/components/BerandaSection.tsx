import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  ClipboardCheck,
  Database,
  ExternalLink,
  KeyRound,
  Layers,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Shield,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  HERO_PESANTREN_PATH,
  HIGHLIGHT_CARDS,
  OFFICIAL_BANOM_LOGO_URL,
  OFFICIAL_PONPES_LOGO_URL,
  PESANTREN_INFO,
  PRESTASI_AWARD_PATH,
} from '../data/pesantrenData';
import type { MainTab, PortalSettings, PrestasiItem } from '../types/portal';
import { motion } from 'motion/react';
import { NewsCarouselBanner } from './BeritaSection';
import { DEFAULT_SPLINE_HERO_URL, HeroSplineScene } from './HeroSplineScene';
import { InlineEditButton, InlinePhotoBadge } from './InlineEditorControls';
import { LogoCrest } from './LogoCrest';
import {
  AmbientFloat,
  AnimatedCounter,
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  LivePulseBadge,
  MagneticTiltCard,
  ParallaxLayer,
  SplitText,
} from './SlowMoCascade';

interface BerandaSectionProps {
  settings: PortalSettings;
  totalPendaftar: number;
  adminToken: string | null;
  onNavigateTab: (tab: MainTab) => void;
  onOpenArticle: (articleId: string) => void;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}

const HIGHLIGHT_ICONS = [BookOpen, Layers, Database];

export function BerandaSection({
  settings,
  totalPendaftar,
  adminToken,
  onNavigateTab,
  onOpenArticle,
  onSaveSettings,
}: BerandaSectionProps) {
  const [pengasuhImgFailed, setPengasuhImgFailed] = useState(false);

  // Inline editors
  const [editingHeroTitle, setEditingHeroTitle] = useState(false);
  const [draftJudul, setDraftJudul] = useState(settings.judulUtama);

  const [editingQuote, setEditingQuote] = useState(false);
  const [draftSambutan, setDraftSambutan] = useState(settings.sambutanPengasuh);
  const [draftPengasuh, setDraftPengasuh] = useState(settings.namaPengasuh);

  const [editingPortals, setEditingPortals] = useState(false);
  const [draftPengurusUrl, setDraftPengurusUrl] = useState(settings.pengurusUrl);
  const [draftSimUrl, setDraftSimUrl] = useState(settings.simMadrasahUrl);
  const [newPin, setNewPin] = useState('');
  const [pinMsg, setPinMsg] = useState<string | null>(null);

  // Prestasi Santri inline editor
  const [editingPrestasiId, setEditingPrestasiId] = useState<string | 'new' | null>(null);
  const [draftNamaSantri, setDraftNamaSantri] = useState('');
  const [draftKelasJenjang, setDraftKelasJenjang] = useState('');
  const [draftJudulPrestasi, setDraftJudulPrestasi] = useState('');
  const [draftTahunPrestasi, setDraftTahunPrestasi] = useState('2026');
  const [draftFotoPrestasi, setDraftFotoPrestasi] = useState(PRESTASI_AWARD_PATH);

  const [savingBlock, setSavingBlock] = useState(false);

  useEffect(() => {
    setPengasuhImgFailed(false);
  }, [settings.fotoPengasuhUrl]);

  const scrollToExplorePortal = () => {
    const el = document.getElementById('jelajahi-portal-konten');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSaveHeroTitle = async (e: FormEvent) => {
    e.preventDefault();
    setSavingBlock(true);
    try {
      await onSaveSettings({ judulUtama: draftJudul });
      setEditingHeroTitle(false);
    } finally {
      setSavingBlock(false);
    }
  };

  const handleSaveQuote = async (e: FormEvent) => {
    e.preventDefault();
    setSavingBlock(true);
    try {
      await onSaveSettings({
        sambutanPengasuh: draftSambutan,
        namaPengasuh: draftPengasuh,
      });
      setEditingQuote(false);
    } finally {
      setSavingBlock(false);
    }
  };

  const handleSavePortals = async (e: FormEvent) => {
    e.preventDefault();
    setSavingBlock(true);
    setPinMsg(null);
    try {
      await onSaveSettings({
        pengurusUrl: draftPengurusUrl,
        simMadrasahUrl: draftSimUrl,
      });

      if (newPin.trim() && adminToken) {
        if (!/^\d{6}$/.test(newPin.trim())) {
          setPinMsg('PIN Admin baru harus tepat 6 digit angka.');
          setSavingBlock(false);
          return;
        }
        try {
          const pinRes = await fetch('/api/admin/change-pin', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${adminToken}`,
            },
            body: JSON.stringify({ newPin: newPin.trim() }),
          });
          const contentType = pinRes.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            const pinData = await pinRes.json();
            if (!pinRes.ok) {
              setPinMsg(pinData?.error || 'Gagal memperbarui PIN Admin.');
              setSavingBlock(false);
              return;
            }
          } else if (!pinRes.ok) {
            setPinMsg(
              'Pada hosting statis Vercel, ubah PIN melalui variabel lingkungan VITE_ADMIN_PIN.'
            );
            setSavingBlock(false);
            return;
          }
        } catch {
          setPinMsg(
            'Pada hosting statis Vercel, ubah PIN melalui variabel lingkungan VITE_ADMIN_PIN.'
          );
          setSavingBlock(false);
          return;
        }
        setNewPin('');
      }
      setEditingPortals(false);
    } finally {
      setSavingBlock(false);
    }
  };

  const openNewPrestasi = () => {
    setEditingPrestasiId('new');
    setDraftNamaSantri('');
    setDraftKelasJenjang('2 Aliyah');
    setDraftJudulPrestasi('');
    setDraftTahunPrestasi('2026');
    setDraftFotoPrestasi(PRESTASI_AWARD_PATH);
  };

  const openEditPrestasi = (item: PrestasiItem) => {
    setEditingPrestasiId(item.id);
    setDraftNamaSantri(item.namaSantri);
    setDraftKelasJenjang(item.kelasJenjang);
    setDraftJudulPrestasi(item.judulPrestasi);
    setDraftTahunPrestasi(item.tahun);
    setDraftFotoPrestasi(item.fotoUrl);
  };

  const handleSavePrestasi = async (e: FormEvent) => {
    e.preventDefault();
    setSavingBlock(true);
    try {
      const payload: PrestasiItem = {
        id: editingPrestasiId === 'new' ? `prestasi-${Date.now()}` : String(editingPrestasiId),
        namaSantri: draftNamaSantri.trim(),
        kelasJenjang: draftKelasJenjang.trim(),
        judulPrestasi: draftJudulPrestasi.trim(),
        tahun: draftTahunPrestasi.trim() || '2026',
        fotoUrl: draftFotoPrestasi.trim() || PRESTASI_AWARD_PATH,
      };
      const nextList =
        editingPrestasiId === 'new'
          ? [payload, ...settings.prestasiItems]
          : settings.prestasiItems.map((p) => (p.id === editingPrestasiId ? payload : p));
      await onSaveSettings({ prestasiItems: nextList });
      setEditingPrestasiId(null);
    } finally {
      setSavingBlock(false);
    }
  };

  const handleDeletePrestasi = async (id: string) => {
    const nextList = settings.prestasiItems.filter((p) => p.id !== id);
    await onSaveSettings({ prestasiItems: nextList });
  };

  const handleUpdatePrestasiPhoto = async (id: string, newUrl: string) => {
    const nextList = settings.prestasiItems.map((p) =>
      p.id === id ? { ...p, fotoUrl: newUrl } : p
    );
    await onSaveSettings({ prestasiItems: nextList });
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Panggung Latar Hijau Emerald 3D Berlapis + Bento Magazine Card */}
      <EmeraldSectionPanel
        step={0}
        aria-label="Beranda Portal Resmi Pondok Pesantren Salaf Al Maliki"
      >
        <CascadeCard step={0}>
          <MagneticTiltCard
            radiusClass="rounded-[1.5rem]"
            maxAngle={2}
            scale={1.005}
            glareMaxOpacity={0.24}
            disabled={editingHeroTitle || editingQuote}
            showGoldBeam={false}
          >
            <div className="neu-card relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#F4F8F5] via-[#E8EFEA] to-[#DCE7E0] p-5 sm:p-8 lg:p-10">
          {/* Grid Bento Magazine 3-Bagian: Sisi Kiri Editorial | Sisi Tengah Panggung Visual | Sisi Kanan Teks Vertikal Garis Tepi */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)_88px] lg:gap-7 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_98px]">
            {/* 1. SISI KIRI: Lencana Kecil + 2 Logo Terkunci + Tipografi Besar Kontras Tinggi + Subjudul + Pil Aksi */}
            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-4">
                {/* Lencana Kecil Atas dengan Indikator Live Berdenyut */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  {settings.psbDibuka ? (
                    <LivePulseBadge label="Pendaftaran Santri Baru Dibuka" />
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-[#064E3B] px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase text-white shadow-sm">
                      Portal Resmi Pesantren Salafiyah
                    </span>
                  )}
                  <span className="text-xs font-medium text-slate-600">
                    Jenggot, Pekalongan Selatan <span aria-hidden="true">·</span>{' '}
                    <span className="font-mono font-semibold text-[#064E3B] tabular-nums">
                      {PESANTREN_INFO.tahunAjaran}
                    </span>
                  </span>
                </div>

                {/* 2 Div Logo Resmi Terkunci Berdampingan Simetris (Ambient Floating + Tilt Kilau Emas 60 FPS) */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Div Logo 1: Pondok Pesantren Salaf Al-Maliki */}
                  <AmbientFloat delay={0} duration={4.5} className="h-full">
                    <MagneticTiltCard
                      className="h-full"
                      radiusClass="rounded-2xl"
                      maxAngle={5}
                      scale={1.02}
                      glareMaxOpacity={0.28}
                    >
                      <div className="neu-surface-raised relative flex h-full items-center gap-3 rounded-2xl px-3.5 py-2.5">
                        <LogoCrest
                          logoUrl={settings.logo_ponpes_url}
                          fallbackUrl={OFFICIAL_PONPES_LOGO_URL}
                          sizeClass="h-9 sm:h-10 w-auto object-contain"
                        />
                        <div className="min-w-0">
                          <p className="font-serif truncate text-xs font-bold tracking-tight text-[#063A29]">
                            Ponpes Salaf Al-Maliki
                          </p>
                          <p className="truncate text-[11px] text-slate-600">
                            Lembaga Induk Pesantren
                          </p>
                        </div>
                        <InlinePhotoBadge
                          currentUrl={settings.logo_ponpes_url}
                          label="Logo Pondok Pesantren"
                          buttonLabel="📷 Ganti"
                          adminToken={adminToken}
                          positionClass="-top-2.5 right-2"
                          popoverPlacement="left-down"
                          onSaveUrl={(url) => onSaveSettings({ logo_ponpes_url: url })}
                        />
                      </div>
                    </MagneticTiltCard>
                  </AmbientFloat>

                  {/* Div Logo 2: Madrasah Diniyah & Badan Otonom */}
                  <AmbientFloat delay={0.9} duration={4.8} className="h-full">
                    <MagneticTiltCard
                      className="h-full"
                      radiusClass="rounded-2xl"
                      maxAngle={5}
                      scale={1.02}
                      glareMaxOpacity={0.28}
                    >
                      <div className="neu-surface-raised relative flex h-full items-center gap-3 rounded-2xl px-3.5 py-2.5">
                        <LogoCrest
                          logoUrl={settings.logo_banom_url}
                          fallbackUrl={OFFICIAL_BANOM_LOGO_URL}
                          sizeClass="h-9 sm:h-10 w-auto object-contain"
                        />
                        <div className="min-w-0">
                          <p className="font-serif truncate text-xs font-bold tracking-tight text-[#063A29]">
                            Madrasah &amp; Banom
                          </p>
                          <p className="truncate text-[11px] text-slate-600">
                            Tsanawiyah · Aliyah · Banom
                          </p>
                        </div>
                        <InlinePhotoBadge
                          currentUrl={settings.logo_banom_url}
                          label="Logo Madrasah / Banom"
                          buttonLabel="📷 Ganti"
                          adminToken={adminToken}
                          positionClass="-top-2.5 right-2"
                          popoverPlacement="left-down"
                          onSaveUrl={(url) => onSaveSettings({ logo_banom_url: url })}
                        />
                      </div>
                    </MagneticTiltCard>
                  </AmbientFloat>
                </div>

                {/* Judul Tipografi Besar Kontras Tinggi + SplitText Anti-Transparan + Inline Edit */}
                <div className="relative space-y-2.5">
                  {!editingHeroTitle ? (
                    <div className="flex items-start justify-between gap-3">
                      <h1
                        className="font-serif text-balance font-bold tracking-tight"
                        style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.08 }}
                      >
                        <SplitText text={settings.judulUtama} variant="dark" />
                      </h1>
                      {adminToken && (
                        <InlineEditButton
                          onClick={() => {
                            setDraftJudul(settings.judulUtama);
                            setEditingHeroTitle(true);
                          }}
                        />
                      )}
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSaveHeroTitle}
                      className="neu-surface-inset space-y-3 rounded-2xl p-4"
                    >
                      <label className="block text-xs font-semibold text-[#063A29]">
                        Edit Judul Utama Hero
                      </label>
                      <input
                        type="text"
                        required
                        value={draftJudul}
                        onChange={(e) => setDraftJudul(e.target.value)}
                        className="neu-input w-full px-3.5 py-2.5 text-sm font-bold text-slate-800"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingHeroTitle(false)}
                          className="btn-neu-3d inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs"
                        >
                          <X className="h-3.5 w-3.5" />
                          <span>Batal</span>
                        </button>
                        <button
                          type="submit"
                          disabled={savingBlock}
                          className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold"
                        >
                          {savingBlock ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Check className="h-3.5 w-3.5" />
                          )}
                          <span>Simpan</span>
                        </button>
                      </div>
                    </form>
                  )}

                  <p className="max-w-xl text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                    Sinergi pendidikan kitab kuning bersanad salafiyah, Madrasah Diniyah enam jenjang, serta layanan akademik dan pendaftaran santri secara digital.
                  </p>
                </div>
              </div>

              {/* Tombol Aksi Pil Rounded (Figma Motion Spring whileHover / whileTap) */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <motion.button
                  type="button"
                  data-motion-btn="true"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={FIGMA_SPRING}
                  onClick={() => onNavigateTab('pendaftaran')}
                  className="btn-emerald-3d group inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
                >
                  <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Daftar Santri Baru</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.button
                  type="button"
                  data-motion-btn="true"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={FIGMA_SPRING}
                  onClick={scrollToExplorePortal}
                  className="btn-neu-3d inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
                >
                  <Database className="h-4 w-4 shrink-0 text-[#0B5D43]" aria-hidden="true" />
                  <span>Jelajahi Portal</span>
                </motion.button>
              </div>
            </div>

            {/* 2. SISI TENGAH: Panggung Visual Utama (ParallaxLayer + Scene 3D Spline + Fallback Foto Pesantren) */}
            <ParallaxLayer offsetRange={[15, -15]} className="flex flex-col">
              <div className="neu-surface-raised group relative flex min-h-[300px] flex-1 flex-col justify-end overflow-hidden rounded-[1.75rem] sm:min-h-[380px] lg:min-h-full">
                <HeroSplineScene
                  sceneUrl={DEFAULT_SPLINE_HERO_URL}
                  fallbackPhotoUrl={settings.heroBannerUrl || HERO_PESANTREN_PATH}
                  adminToken={adminToken}
                  onSaveFallbackPhotoUrl={(url) => onSaveSettings({ heroBannerUrl: url })}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#03261B]/90 via-[#063A29]/25 to-transparent"
                />

                <div className="pointer-events-none relative z-10 space-y-2 p-5 text-white sm:p-6">
                  {settings.psbDibuka ? (
                    <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase text-emerald-200">
                      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                      </span>
                      <span>Pendaftaran Santri Baru Dibuka</span>
                    </div>
                  ) : (
                    <p className="text-[11px] font-semibold tracking-wider uppercase text-emerald-200">
                      Informasi Penerimaan Santri
                    </p>
                  )}
                  <p className="font-serif text-lg font-bold tracking-tight text-white sm:text-xl">
                    Pendidikan Tafaqquh fid-Din Putra &amp; Putri
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/20 pt-2.5 text-xs text-emerald-100">
                    <span>
                      <AnimatedCounter value={6} className="font-mono font-bold text-white" />{' '}
                      Jenjang Madrasah (1 TSW – 3 ALY)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      <AnimatedCounter value={totalPendaftar} className="font-bold text-white" />{' '}
                      Pendaftar Terdata
                    </span>
                  </div>
                </div>
              </div>
            </ParallaxLayer>

            {/* 3. SISI KANAN: Teks Vertikal Bergaris Tepi / Outlined Kinetic Text (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden items-center justify-center overflow-hidden rounded-[1.5rem] border border-[#064E3B]/10 bg-[#E3EBE6]/70 py-4 lg:flex"
            >
              <span className="outlined-kinetic-text font-display select-none whitespace-nowrap text-[1.75rem] font-black tracking-[0.12em] uppercase xl:text-[2.1rem] [writing-mode:vertical-rl] rotate-180">
                AL-MALIKI PEKALONGAN
              </span>
            </div>
          </div>

          {/* Teks Garis Tepi Responsif untuk Layar HP/Tablet (< lg) */}
          <div aria-hidden="true" className="mt-5 overflow-hidden text-center lg:hidden">
            <span className="outlined-kinetic-text font-display inline-block select-none text-xl font-black tracking-[0.14em] uppercase sm:text-2xl">
              AL-MALIKI PEKALONGAN
            </span>
          </div>

          </div>
          </MagneticTiltCard>
        </CascadeCard>
      </EmeraldSectionPanel>

      {/* BENTO GRID: Kotak Dawuh Pengasuh (lg:col-span-7) & Tab-Tab Kecil Akses Cepat (lg:col-span-5) */}
      <section
        aria-label="Dawuh Pengasuh dan Akses Cepat Portal"
        className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12"
      >
        {/* Kotak Kiri (lg:col-span-7): Kartu Dawuh / Kata-Kata Pengasuh dengan Slot Foto Besar */}
        <CascadeCard step={0} className="lg:col-span-7">
          <div className="flex h-full flex-col items-center gap-5 rounded-[2rem] border border-white/80 bg-[#E8EFEA] p-5 shadow-[10px_10px_22px_#becac3,-10px_-10px_22px_#ffffff] sm:flex-row sm:items-stretch sm:gap-6 sm:p-7">
            {/* Slot Foto Pengasuh Ukuran Besar */}
            <div className="relative h-64 w-full shrink-0 sm:h-72 sm:w-56 md:w-64">
              <div className="neu-photo-frame h-full w-full p-2">
                <div className="h-full w-full overflow-hidden rounded-[0.95rem] bg-[#DCE5DF]">
                  <img
                    src={
                      pengasuhImgFailed
                        ? OFFICIAL_PONPES_LOGO_URL
                        : settings.fotoPengasuhUrl || OFFICIAL_PONPES_LOGO_URL
                    }
                    alt={settings.namaPengasuh}
                    referrerPolicy="no-referrer"
                    onError={() => setPengasuhImgFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <InlinePhotoBadge
                currentUrl={settings.fotoPengasuhUrl}
                label="Foto Pengasuh"
                buttonLabel="📷 Ganti Foto"
                adminToken={adminToken}
                positionClass="top-3 right-3"
                popoverPlacement="right-down"
                onSaveUrl={(url) => onSaveSettings({ fotoPengasuhUrl: url })}
              />
            </div>

            {/* Kolom Kata-Kata / Dawuh Pengasuh */}
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-3.5">
              <div className="flex items-center justify-between gap-2 border-b border-[#c4d0c9]/75 pb-2.5">
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#084B36]">
                  DAWUH PENGASUH
                </span>
                {adminToken && !editingQuote && (
                  <InlineEditButton
                    onClick={() => {
                      setDraftSambutan(settings.sambutanPengasuh);
                      setDraftPengasuh(settings.namaPengasuh);
                      setEditingQuote(true);
                    }}
                  />
                )}
              </div>

              {!editingQuote ? (
                <>
                  <blockquote className="font-serif text-lg leading-relaxed italic text-[#053526] sm:text-xl">
                    “{settings.sambutanPengasuh}”
                  </blockquote>
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    Sinergi pendidikan kitab kuning bersanad salafiyah, Madrasah Diniyah enam jenjang, serta pembinaan akhlak harian santri di lingkungan asrama.
                  </p>
                  <div className="border-t border-[#c4d0c9]/75 pt-3">
                    <p className="font-serif text-sm font-bold tracking-tight text-[#063A29] sm:text-base">
                      {settings.namaPengasuh}
                    </p>
                    <p className="text-xs text-slate-600">
                      Pengasuh Pondok Pesantren Salaf Al-Maliki Pekalongan
                    </p>
                  </div>
                </>
              ) : (
                <form onSubmit={handleSaveQuote} className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#063A29]">
                      Dawuh / Sambutan Pengasuh
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={draftSambutan}
                      onChange={(e) => setDraftSambutan(e.target.value)}
                      className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#063A29]">
                      Nama Lengkap Pengasuh
                    </label>
                    <input
                      type="text"
                      required
                      value={draftPengasuh}
                      onChange={(e) => setDraftPengasuh(e.target.value)}
                      className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingQuote(false)}
                      className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={savingBlock}
                      className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold"
                    >
                      {savingBlock ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Check className="h-3.5 w-3.5" />
                      )}
                      <span>Simpan</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </CascadeCard>

        {/* Kotak Kanan (lg:col-span-5): Kumpulan Tab-Tab Kecil Akses Cepat */}
        <CascadeCard step={1} className="lg:col-span-5">
          <div className="flex h-full flex-col gap-4 rounded-[2rem] border border-white/80 bg-[#E8EFEA] p-5 shadow-[10px_10px_22px_#becac3,-10px_-10px_22px_#ffffff] sm:p-6">
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-[#0B5D43]">
                Akses Cepat Portal
              </p>
              <h2 className="mt-0.5 font-serif text-lg font-bold tracking-tight text-[#063A29]">
                Layanan &amp; Program Utama
              </h2>
            </div>

            <div className="grid h-full flex-1 grid-cols-2 gap-3">
              {/* 1. Pendaftaran Online */}
              <button
                type="button"
                onClick={() => onNavigateTab('pendaftaran')}
                className="neu-surface-raised group flex min-h-[82px] flex-col justify-between rounded-2xl p-3.5 text-left transition-transform duration-200 will-change-transform hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-300/60 bg-gradient-to-br from-[#0F7A57] to-[#084B36] text-amber-200 shadow-sm">
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[#0B5D43] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 min-w-0">
                  <p className="font-serif truncate text-xs font-bold text-[#063A29] sm:text-[13px]">
                    Pendaftaran Online
                  </p>
                  <p className="truncate text-[10.5px] text-slate-600">PSB Santri Baru</p>
                </div>
              </button>

              {/* 2. Madrasah Diniyah */}
              <button
                type="button"
                onClick={() => onNavigateTab('pendidikan-tsanawiyah')}
                className="neu-surface-raised group flex min-h-[82px] flex-col justify-between rounded-2xl p-3.5 text-left transition-transform duration-200 will-change-transform hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-300/60 bg-gradient-to-br from-[#0F7A57] to-[#084B36] text-amber-200 shadow-sm">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[#0B5D43] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 min-w-0">
                  <p className="font-serif truncate text-xs font-bold text-[#063A29] sm:text-[13px]">
                    Madrasah Diniyah
                  </p>
                  <p className="truncate text-[10.5px] text-slate-600">Tsanawiyah &amp; Aliyah</p>
                </div>
              </button>

              {/* 3. Portal Pengurus */}
              <a
                href={settings.pengurusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-surface-raised group flex min-h-[82px] flex-col justify-between rounded-2xl p-3.5 text-left transition-transform duration-200 will-change-transform hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-300/60 bg-gradient-to-br from-[#0F7A57] to-[#084B36] text-amber-200 shadow-sm">
                    <Shield className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-[#0B5D43] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 min-w-0">
                  <p className="font-serif truncate text-xs font-bold text-[#063A29] sm:text-[13px]">
                    Portal Pengurus
                  </p>
                  <p className="truncate text-[10.5px] text-slate-600">Dashboard Pengurus</p>
                </div>
              </a>

              {/* 4. Sistem Madrasah */}
              <a
                href={settings.simMadrasahUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-surface-raised group flex min-h-[82px] flex-col justify-between rounded-2xl p-3.5 text-left transition-transform duration-200 will-change-transform hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-300/60 bg-gradient-to-br from-[#0F7A57] to-[#084B36] text-amber-200 shadow-sm">
                    <Database className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-[#0B5D43] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 min-w-0">
                  <p className="font-serif truncate text-xs font-bold text-[#063A29] sm:text-[13px]">
                    Sistem Madrasah
                  </p>
                  <p className="truncate text-[10.5px] text-slate-600">Database Madrasah</p>
                </div>
              </a>

              {/* 5. Murotilil Qur'an */}
              <button
                type="button"
                onClick={() => onNavigateTab('banom-murotil')}
                className="neu-surface-raised group flex min-h-[82px] flex-col justify-between rounded-2xl p-3.5 text-left transition-transform duration-200 will-change-transform hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-300/60 bg-gradient-to-br from-[#0F7A57] to-[#084B36] text-amber-200 shadow-sm">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[#0B5D43] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 min-w-0">
                  <p className="font-serif truncate text-xs font-bold text-[#063A29] sm:text-[13px]">
                    Murotilil Qur'an
                  </p>
                  <p className="truncate text-[10.5px] text-slate-600">Badan Otonom Murotil</p>
                </div>
              </button>

              {/* 6. Keasramaan */}
              <button
                type="button"
                onClick={() => onNavigateTab('pendidikan-keasramaan')}
                className="neu-surface-raised group flex min-h-[82px] flex-col justify-between rounded-2xl p-3.5 text-left transition-transform duration-200 will-change-transform hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-300/60 bg-gradient-to-br from-[#0F7A57] to-[#084B36] text-amber-200 shadow-sm">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[#0B5D43] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 min-w-0">
                  <p className="font-serif truncate text-xs font-bold text-[#063A29] sm:text-[13px]">
                    Keasramaan
                  </p>
                  <p className="truncate text-[10.5px] text-slate-600">Program Asrama Santri</p>
                </div>
              </button>
            </div>
          </div>
        </CascadeCard>
      </section>

      {/* Section Slider Berita Otomatis (Auto-Play 4 Detik) */}
      <div id="jelajahi-portal-konten">
        <NewsCarouselBanner
          items={settings.beritaItems}
          onOpenArticle={onOpenArticle}
          headingLabel="Kabar Pesantren Terkini"
          sectionStep={1}
        />
      </div>

      {/* Section Prestasi Santri (Panel Hijau Emerald 3D + Kartu Neumorphism 3D + Editor Admin Real-Time) */}
      <EmeraldSectionPanel step={2} aria-labelledby="prestasi-heading" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-emerald-200">
              Capaian & Keteladanan
            </p>
            <h2
              id="prestasi-heading"
              className="mt-1 font-serif text-2xl font-bold tracking-tight sm:text-3xl"
            >
              <SplitText
                text="Prestasi Santri Pondok Pesantren Salaf Al Maliki"
                variant="light"
                highlightWords={['Prestasi', 'Santri', 'Al', 'Maliki']}
              />
            </h2>
          </div>

          {adminToken && (
            <motion.button
              type="button"
              data-motion-btn="true"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={FIGMA_SPRING}
              onClick={openNewPrestasi}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-2xl border border-amber-100/80 bg-[#E8EFEA] px-4 py-2 text-xs font-bold text-[#063A29] shadow-[0_8px_18px_rgba(2,27,19,0.35)]"
            >
              <Plus className="h-4 w-4 text-[#0B5D43]" aria-hidden="true" />
              <span>Tambah Prestasi Santri</span>
            </motion.button>
          )}
        </div>

        {/* Form Tambah / Edit Prestasi Santri */}
        {adminToken && editingPrestasiId && (
          <form onSubmit={handleSavePrestasi} className="neu-card space-y-4 p-6">
            <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#0B5D43]" aria-hidden="true" />
                <span className="font-display text-base font-bold text-[#063A29]">
                  {editingPrestasiId === 'new'
                    ? 'Tambah Kartu Prestasi Santri'
                    : 'Edit Kartu Prestasi Santri'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setEditingPrestasiId(null)}
                className="text-slate-600 hover:text-[#063A29]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">Nama Santri</label>
                <input
                  type="text"
                  required
                  value={draftNamaSantri}
                  onChange={(e) => setDraftNamaSantri(e.target.value)}
                  className="neu-input w-full px-3 py-2 text-sm text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">Kelas / Jenjang</label>
                <input
                  type="text"
                  required
                  value={draftKelasJenjang}
                  onChange={(e) => setDraftKelasJenjang(e.target.value)}
                  className="neu-input w-full px-3 py-2 text-sm text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">Tahun</label>
                <input
                  type="text"
                  required
                  value={draftTahunPrestasi}
                  onChange={(e) => setDraftTahunPrestasi(e.target.value)}
                  className="neu-input font-mono w-full px-3 py-2 text-sm text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">URL Foto Santri</label>
                <input
                  type="text"
                  required
                  value={draftFotoPrestasi}
                  onChange={(e) => setDraftFotoPrestasi(e.target.value)}
                  className="neu-input font-mono w-full px-3 py-2 text-xs text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">
                Judul Kejuaraan / Prestasi
              </label>
              <input
                type="text"
                required
                value={draftJudulPrestasi}
                onChange={(e) => setDraftJudulPrestasi(e.target.value)}
                className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPrestasiId(null)}
                className="btn-neu-3d rounded-xl px-3.5 py-2 text-xs"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingBlock}
                className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
              >
                {savingBlock ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Check className="h-3.5 w-3.5" />
                )}
                <span>Simpan Prestasi</span>
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {settings.prestasiItems.map((prestasi, idx) => (
            <CascadeCard key={prestasi.id} step={idx} className="h-full">
              <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                <article
                  data-magnetic="true"
                  className="neu-card-interactive group relative flex h-full flex-col justify-between overflow-hidden"
                >
                  <div className="p-3 pb-0">
                    <div className="neu-photo-frame relative aspect-[4/3] w-full">
                      <div className="relative h-full w-full overflow-hidden rounded-[0.875rem] bg-[#DCE5DF]">
                        <img
                          src={prestasi.fotoUrl || PRESTASI_AWARD_PATH}
                          alt={`${prestasi.namaSantri} — ${prestasi.judulPrestasi}`}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src = PRESTASI_AWARD_PATH;
                          }}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <InlinePhotoBadge
                        currentUrl={prestasi.fotoUrl}
                        label="Foto Santri Berprestasi"
                        adminToken={adminToken}
                        positionClass="top-3 right-3"
                        onSaveUrl={(url) => handleUpdatePrestasiPhoto(prestasi.id, url)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        <span className="font-semibold text-[#0B5D43]">{prestasi.kelasJenjang}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{prestasi.tahun}</span>
                      </div>
                      <h3 className="font-serif text-lg font-bold tracking-tight text-[#063A29]">
                        {prestasi.namaSantri}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-700">
                        {prestasi.judulPrestasi}
                      </p>
                    </div>

                    {adminToken && (
                      <div className="flex items-center justify-end gap-1.5 border-t border-[#c4d0c9]/70 pt-3">
                        <button
                          type="button"
                          onClick={() => openEditPrestasi(prestasi)}
                          className="btn-neu-3d inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px]"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePrestasi(prestasi.id)}
                          aria-label={`Hapus prestasi ${prestasi.namaSantri}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              </MagneticTiltCard>
            </CascadeCard>
          ))}
        </div>
      </EmeraldSectionPanel>

      {/* Ringkasan Program Pendidikan, Angka Statistik Otomatis & Pilar Keilmuan */}
      <EmeraldSectionPanel step={3} aria-labelledby="highlight-heading" className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-emerald-200">
              Ringkasan Program Pendidikan
            </p>
            <h2
              id="highlight-heading"
              className="mt-1 font-serif text-2xl font-bold tracking-tight sm:text-3xl"
            >
              <SplitText
                text="Tradisi Salafiyah dalam Tata Kelola Modern"
                variant="light"
                highlightWords={['Salafiyah', 'Modern']}
              />
            </h2>
          </div>
          <p className="max-w-md text-sm text-emerald-50/90">
            Menyatukan sanad keilmuan klasik dengan keteraturan jenjang madrasah dan layanan digital bagi wali santri.
          </p>
        </div>

        {/* Angka Statistik Pondok Berhitung Otomatis (Animated Counter) */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <CascadeCard step={0}>
            <div className="neu-card p-4 sm:p-5">
              <p className="font-mono text-2xl font-extrabold text-[#063A29] sm:text-3xl">
                <AnimatedCounter value={6} />
              </p>
              <p className="mt-1 text-xs font-bold text-[#084B36]">Jenjang Madrasah</p>
              <p className="text-[11px] text-slate-600">1 Tsanawiyah – 3 Aliyah</p>
            </div>
          </CascadeCard>

          <CascadeCard step={1}>
            <div className="neu-card p-4 sm:p-5">
              <p className="font-mono text-2xl font-extrabold text-[#063A29] sm:text-3xl">
                <AnimatedCounter value={3} />
              </p>
              <p className="mt-1 text-xs font-bold text-[#084B36]">Badan Otonom</p>
              <p className="text-[11px] text-slate-600">Murotil · LBM · PKBM</p>
            </div>
          </CascadeCard>

          <CascadeCard step={2}>
            <div className="neu-card p-4 sm:p-5">
              <p className="font-mono text-2xl font-extrabold text-[#063A29] sm:text-3xl">
                <AnimatedCounter value={totalPendaftar} />
              </p>
              <p className="mt-1 text-xs font-bold text-[#084B36]">Pendaftar Online</p>
              <p className="text-[11px] text-slate-600">Tercatat di sistem PSB</p>
            </div>
          </CascadeCard>

          <CascadeCard step={3}>
            <div className="neu-card p-4 sm:p-5">
              <p className="font-mono text-2xl font-extrabold text-[#063A29] sm:text-3xl">
                <AnimatedCounter value={settings.prestasiItems.length} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-bold text-[#084B36]">Prestasi Santri</p>
              <p className="text-[11px] text-slate-600">Kejuaraan &amp; Musabaqah</p>
            </div>
          </CascadeCard>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HIGHLIGHT_CARDS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx] || BookOpen;
            return (
              <CascadeCard key={item.index} step={idx} className="h-full">
                <AmbientFloat delay={idx * 0.75} duration={4.5 + idx * 0.35} className="h-full">
                  <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                    <article className="neu-card-interactive flex h-full flex-col justify-between p-6 sm:p-7">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold tracking-wider text-[#0B5D43] tabular-nums">
                            {item.index}.
                          </span>
                          <AmbientFloat delay={idx * 0.5 + 0.3} duration={4.0}>
                            <div className="neu-surface-raised flex h-11 w-11 items-center justify-center rounded-xl text-[#084B36]">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                          </AmbientFloat>
                        </div>

                        <div>
                          <h3 className="font-serif text-xl font-bold tracking-tight text-[#063A29]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs font-semibold text-[#0B5D43]">
                            {item.subtitle}
                          </p>
                        </div>

                        <p className="text-sm leading-relaxed text-slate-700">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </MagneticTiltCard>
                </AmbientFloat>
              </CascadeCard>
            );
          })}
        </div>
      </EmeraldSectionPanel>

      {/* Lokasi Resmi Pesantren & Portal Akses Sistem Terintegrasi */}
      <EmeraldSectionPanel
        step={4}
        id="akses-portal-sistem"
        aria-labelledby="portal-heading"
        className="space-y-6"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-widest uppercase text-emerald-200">
              Lokasi Resmi &amp; Akses Portal Sistem
            </p>
            <h2
              id="portal-heading"
              className="font-serif text-2xl font-bold tracking-tight sm:text-3xl"
            >
              <SplitText
                text="Alamat Pesantren & Sistem Terpadu Al-Maliki"
                variant="light"
                highlightWords={['Sistem', 'Terpadu', 'Al-Maliki']}
              />
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-emerald-50/90">
              Informasi lokasi resmi pondok pesantren beserta tautan sistem pengurus dan basis data akademik Madrasah Diniyah.
            </p>
          </div>

          {adminToken && !editingPortals && (
            <InlineEditButton
              label="Edit URL & PIN"
              onClick={() => {
                setDraftPengurusUrl(settings.pengurusUrl);
                setDraftSimUrl(settings.simMadrasahUrl);
                setNewPin('');
                setPinMsg(null);
                setEditingPortals(true);
              }}
            />
          )}
        </div>

        {editingPortals ? (
          <form
            onSubmit={handleSavePortals}
            className="neu-surface-inset space-y-4 rounded-2xl p-5"
          >
            <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
              <span className="text-xs font-bold text-[#063A29]">
                Edit Tautan Header Pengurus, Madrasah &amp; PIN Admin
              </span>
              <button
                type="button"
                onClick={() => setEditingPortals(false)}
                className="text-slate-600 hover:text-[#063A29]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {pinMsg && (
              <p className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
                {pinMsg}
              </p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">
                  URL Tab Pengurus
                </label>
                <input
                  type="url"
                  required
                  value={draftPengurusUrl}
                  onChange={(e) => setDraftPengurusUrl(e.target.value)}
                  className="neu-input font-mono w-full px-3.5 py-2 text-xs text-slate-800"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">
                  URL Tab Sistem Informasi Madrasah
                </label>
                <input
                  type="url"
                  required
                  value={draftSimUrl}
                  onChange={(e) => setDraftSimUrl(e.target.value)}
                  className="neu-input font-mono w-full px-3.5 py-2 text-xs text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1.5 border-t border-[#c4d0c9]/70 pt-3">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#063A29]">
                <KeyRound className="h-3.5 w-3.5 text-[#0B5D43]" />
                <span>Ganti PIN Admin 6 Digit (opsional, kosongkan jika tidak diubah)</span>
              </label>
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="••••••"
                className="neu-input font-mono w-full px-3.5 py-2 text-xs tracking-widest text-slate-800 sm:max-w-xs"
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPortals(false)}
                className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingBlock}
                className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
              >
                {savingBlock ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Check className="h-3.5 w-3.5" />
                )}
                <span>Simpan Perubahan</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Kartu Lokasi Pondok Pesantren */}
            <CascadeCard step={0} className="h-full">
              <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                <div
                  data-magnetic="true"
                  className="neu-card-interactive flex h-full flex-col justify-between gap-5 p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <AmbientFloat delay={0.2} duration={4.3}>
                      <div className="neu-surface-inset flex h-11 w-11 items-center justify-center rounded-xl text-[#084B36]">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </AmbientFloat>
                    <button
                      type="button"
                      onClick={() => onNavigateTab('kontak')}
                      className="text-xs font-semibold text-[#0B5D43] hover:text-[#063A29]"
                    >
                      Kontak Resmi
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg font-bold tracking-tight text-[#063A29]">
                      Lokasi Kompleks Pesantren
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700">
                      {settings.alamatLengkap}
                    </p>
                  </div>

                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#084B36] hover:text-[#0B5D43]"
                  >
                    <span>Buka di Google Maps</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </MagneticTiltCard>
            </CascadeCard>

            <CascadeCard step={1} className="h-full">
              <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                <a
                  data-magnetic="true"
                  href={settings.pengurusUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-card-interactive group flex h-full flex-col justify-between gap-5 p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <AmbientFloat delay={0.9} duration={4.6}>
                      <div className="neu-surface-inset flex h-11 w-11 items-center justify-center rounded-xl text-[#084B36]">
                        <Shield className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </AmbientFloat>
                    <ExternalLink
                      className="h-4 w-4 text-[#0B5D43] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg font-bold tracking-tight text-[#063A29]">
                      Portal Login Pengurus
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700">
                      Dashboard manajemen asrama, perizinan santri, presensi harian, dan administrasi kepengurusan Pondok Salaf Al Maliki.
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#084B36]">
                    <span>Buka Dashboard Pengurus</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </MagneticTiltCard>
            </CascadeCard>

            <CascadeCard step={2} className="h-full">
              <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                <a
                  data-magnetic="true"
                  href={settings.simMadrasahUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-card-interactive group flex h-full flex-col justify-between gap-5 p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <AmbientFloat delay={1.6} duration={4.8}>
                      <div className="neu-surface-inset flex h-11 w-11 items-center justify-center rounded-xl text-[#084B36]">
                        <Database className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </AmbientFloat>
                    <ExternalLink
                      className="h-4 w-4 text-[#0B5D43] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg font-bold tracking-tight text-[#063A29]">
                      Sistem Informasi Madrasah
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700">
                      Database terpusat Madrasah Diniyah (1 Tsanawiyah – 3 Aliyah), rekap nilai kitab, absensi kelas, dan rapor santri.
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#084B36]">
                    <span>Buka Database Madrasah</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </MagneticTiltCard>
            </CascadeCard>
          </div>
        )}
      </EmeraldSectionPanel>
    </div>
  );
}

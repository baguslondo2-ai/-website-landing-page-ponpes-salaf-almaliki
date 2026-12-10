import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Compass,
  GraduationCap,
  Loader2,
  Newspaper,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_PESANTREN_PATH } from '../data/pesantrenData';
import type { BeritaItem, PortalSettings } from '../types/portal';
import { InlinePhotoBadge } from './InlineEditorControls';
import {
  AnimatedCounter,
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  MagneticTiltCard,
  SplitText,
} from './SlowMoCascade';

interface NewsCarouselBannerProps {
  items: BeritaItem[];
  onOpenArticle: (articleId: string) => void;
  headingLabel?: string;
  sectionStep?: number;
}

const AUTOPLAY_INTERVAL_MS = 4500;
const CAPSULE_ICONS = [BookOpen, Award, Sparkles, GraduationCap, Compass, Newspaper];

export function NewsCarouselBanner({
  items,
  onOpenArticle,
  headingLabel = 'Kabar & Agenda Terkini',
  sectionStep = 0,
}: NewsCarouselBannerProps) {
  const sliderItems = useMemo(() => {
    const featured = items.filter((b) => b.tampilDiSlider);
    const list = featured.length > 0 ? featured : items.slice(0, 4);
    return list.slice(0, 6);
  }, [items]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = sliderItems.length > 0 ? activeIndex % sliderItems.length : 0;

  useEffect(() => {
    if (sliderItems.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sliderItems.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [sliderItems.length, isPaused]);

  if (sliderItems.length === 0) return null;

  return (
    <EmeraldSectionPanel step={sectionStep} aria-label={headingLabel} className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-emerald-200">
            {headingLabel}
          </p>
          <h2 className="mt-0.5 font-serif text-xl font-bold tracking-tight sm:text-2xl">
            <SplitText
              text="Sorotan Berita Pondok Pesantren"
              variant="light"
              highlightWords={['Sorotan', 'Berita', 'Pondok']}
            />
          </h2>
        </div>
      </div>

      {/* Wadah Neumorphism Lembut (#E8EFEA) dengan Garis Pahatan Tipis & Kalem */}
      <CascadeCard step={0}>
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onTouchCancel={() => setIsPaused(false)}
          className="rounded-[2.45rem] bg-[#E8EFEA] p-2.5 sm:p-4"
        >
          {/* Garis Bingkai Luar Tipis & Redup */}
          <div className="rounded-[2.2rem] border border-[#cbd6cf] bg-[#E8EFEA] p-1.5 shadow-[4px_4px_10px_#c3cfc8,-3px_-3px_8px_#f0f5f2]">
            {/* Garis Alur Lekukan Cekung Tipis */}
            <div className="rounded-[1.95rem] border border-[#d2ddd6] bg-[#E4ECE7] p-1 shadow-[inset_2px_2px_5px_#c5d1ca,inset_-2px_-2px_5px_#eff4f1]">
              {/* Deretan Expanding Flex Capsule Cards */}
              <div className="flex h-[470px] flex-col gap-2.5 sm:h-[500px] md:h-[430px] md:flex-row md:gap-3 lg:h-[470px]">
                {sliderItems.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  const Icon = CAPSULE_ICONS[idx % CAPSULE_ICONS.length];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (isActive) {
                          onOpenArticle(item.id);
                        } else {
                          setActiveIndex(idx);
                        }
                      }}
                      aria-expanded={isActive}
                      aria-label={
                        isActive
                          ? `Baca artikel lengkap: ${item.judul}`
                          : `Buka sorotan: ${item.judul}`
                      }
                      className={`group/cap relative overflow-hidden rounded-[2rem] text-left transition-[flex,width,height,border-radius] duration-500 ease-[cubic-bezier(0.05,0.61,0.41,0.95)] will-change-[flex,width,height] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43] ${
                        isActive
                          ? 'min-h-0 flex-[7_1_3.5rem] cursor-pointer md:min-w-0 md:flex-[10_1_4rem]'
                          : 'h-14 flex-[0_0_3.5rem] cursor-pointer md:h-auto md:w-16 md:flex-[0_0_4rem]'
                      }`}
                    >
                      {/* Foto Berita Tajam */}
                      <img
                        src={item.fotoUrl || HERO_PESANTREN_PATH}
                        alt={item.judul}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = HERO_PESANTREN_PATH;
                        }}
                        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.05,0.61,0.41,0.95)] ${
                          isActive
                            ? 'scale-100 group-hover/cap:scale-[1.03]'
                            : 'scale-105 group-hover/cap:scale-110'
                        }`}
                      />

                      {/* Gradasi Gelap Zamrud Lembut */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                          isActive
                            ? 'bg-gradient-to-t from-[#031F16]/90 via-[#031F16]/30 to-transparent opacity-100'
                            : 'bg-[#031F16]/40 opacity-100 group-hover/cap:bg-[#031F16]/25'
                        }`}
                      />

                      {/* Lingkaran Ikon Kapsul Tidak Aktif: Tengah Bawah (Desktop) / Kiri + Judul Mini (Mobile) */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 flex items-center gap-3 px-3 transition-opacity duration-200 md:items-end md:justify-center md:px-0 md:pb-3.5 ${
                          isActive ? 'opacity-0' : 'opacity-100 delay-150'
                        }`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-200/80 bg-white text-[#084B36] shadow-md md:h-9 md:w-9">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-serif truncate text-xs font-bold text-white md:hidden">
                          {item.judul}
                        </span>
                      </div>

                      {/* Konten Lengkap Kartu Aktif (Pojok Kiri Bawah: Lingkaran Ikon + Judul Serif + Ringkasan + Tautan Baca) */}
                      <div
                        className={`absolute inset-x-0 bottom-0 z-10 flex items-end gap-3.5 p-4 transition-opacity duration-300 ease-out sm:gap-4 sm:p-6 md:p-7 ${
                          isActive
                            ? 'opacity-100 delay-200'
                            : 'pointer-events-none opacity-0 delay-0'
                        }`}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-200/85 bg-white text-[#084B36] shadow-md">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-amber-300 sm:text-[11px]">
                            <span>{item.kategori}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums text-amber-200">
                              {item.tanggal}
                            </span>
                          </div>

                          <h3 className="font-serif line-clamp-2 text-xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                            {item.judul}
                          </h3>

                          <p className="line-clamp-2 max-w-2xl text-xs leading-relaxed text-emerald-50/90 sm:text-sm">
                            {item.cuplikan}
                          </p>

                          <span className="inline-flex items-center gap-1.5 pt-0.5 text-xs font-bold text-amber-300 transition-colors group-hover/cap:text-amber-200">
                            <span>Baca Artikel Lengkap</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cap:translate-x-1"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </CascadeCard>
    </EmeraldSectionPanel>
  );
}

interface NewsArticleReaderProps {
  article: BeritaItem;
  relatedArticles: BeritaItem[];
  returnLabel: string;
  onBack: () => void;
  onSelectArticle: (id: string) => void;
}

export function NewsArticleReader({
  article,
  relatedArticles,
  returnLabel,
  onBack,
  onSelectArticle,
}: NewsArticleReaderProps) {
  const paragraphs = article.isiLengkap
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-8 sm:space-y-12">
      <CascadeCard step={0}>
        <div>
          <motion.button
            type="button"
            data-motion-btn="true"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={FIGMA_SPRING}
            onClick={onBack}
            className="btn-neu-3d inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{returnLabel}</span>
          </motion.button>
        </div>
      </CascadeCard>

      <EmeraldSectionPanel step={1}>
        <CascadeCard step={0}>
          <article className="neu-card overflow-hidden p-5 sm:p-8 lg:p-10">
            <div className="mx-auto max-w-4xl space-y-6">
              <header className="space-y-3 border-b border-[#c4d0c9]/70 pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0B5D43]">
                  <span>{article.kategori}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{article.tanggal}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-600">{article.penulis}</span>
                </div>

                <h1
                  className="font-serif text-balance font-bold tracking-tight"
                  style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.65rem)', lineHeight: 1.18 }}
                >
                  <SplitText text={article.judul} variant="dark" />
                </h1>

                {article.cuplikan && (
                  <p className="text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
                    {article.cuplikan}
                  </p>
                )}
              </header>

              <div className="neu-photo-frame aspect-[16/9] w-full">
                <div className="h-full w-full overflow-hidden rounded-[0.875rem] bg-[#DCE5DF]">
                  <img
                    src={article.fotoUrl || HERO_PESANTREN_PATH}
                    alt={article.judul}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = HERO_PESANTREN_PATH;
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base sm:leading-loose">
                {paragraphs.length > 0 ? (
                  paragraphs.map((p, idx) => <p key={idx}>{p}</p>)
                ) : (
                  <p>{article.cuplikan}</p>
                )}
              </div>
            </div>
          </article>
        </CascadeCard>
      </EmeraldSectionPanel>

      {relatedArticles.length > 0 && (
        <EmeraldSectionPanel step={2} className="space-y-5">
          <h2 className="font-serif text-xl font-bold tracking-tight sm:text-2xl">
            <SplitText
              text="Berita Pondok Lainnya"
              variant="light"
              highlightWords={['Berita', 'Pondok']}
            />
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedArticles.slice(0, 3).map((item, idx) => (
              <CascadeCard key={item.id} step={idx} className="h-full">
                <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                  <button
                    type="button"
                    data-magnetic="true"
                    onClick={() => onSelectArticle(item.id)}
                    className="neu-card-interactive group flex h-full w-full flex-col overflow-hidden text-left"
                  >
                    <div className="p-3 pb-0">
                      <div className="neu-photo-frame aspect-[16/10] w-full">
                        <div className="h-full w-full overflow-hidden rounded-[0.875rem] bg-[#DCE5DF]">
                          <img
                            src={item.fotoUrl || HERO_PESANTREN_PATH}
                            alt={item.judul}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.src = HERO_PESANTREN_PATH;
                            }}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 p-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        <span className="font-semibold text-[#0B5D43]">{item.kategori}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.tanggal}</span>
                      </div>
                      <h3 className="font-serif line-clamp-2 text-base font-bold tracking-tight text-[#063A29]">
                        {item.judul}
                      </h3>
                    </div>
                  </button>
                </MagneticTiltCard>
              </CascadeCard>
            ))}
          </div>
        </EmeraldSectionPanel>
      )}
    </div>
  );
}

interface BeritaSectionProps {
  settings: PortalSettings;
  adminToken: string | null;
  onOpenArticle: (articleId: string) => void;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}

export function BeritaSection({
  settings,
  adminToken,
  onOpenArticle,
  onSaveSettings,
}: BeritaSectionProps) {
  const [editingId, setEditingId] = useState<string | 'new' | null>(null);
  const [draftJudul, setDraftJudul] = useState('');
  const [draftTanggal, setDraftTanggal] = useState('');
  const [draftKategori, setDraftKategori] = useState('Madrasah Diniyah');
  const [draftPenulis, setDraftPenulis] = useState('Redaksi Media Al Maliki');
  const [draftCuplikan, setDraftCuplikan] = useState('');
  const [draftIsi, setDraftIsi] = useState('');
  const [draftFotoUrl, setDraftFotoUrl] = useState(HERO_PESANTREN_PATH);
  const [draftSlider, setDraftSlider] = useState(true);
  const [saving, setSaving] = useState(false);

  const beritaList = settings.beritaItems;

  const openNewForm = () => {
    setEditingId('new');
    setDraftJudul('');
    setDraftTanggal('08 Desember 2026');
    setDraftKategori('Kegiatan Pondok');
    setDraftPenulis('Redaksi Media Al Maliki');
    setDraftCuplikan('');
    setDraftIsi('');
    setDraftFotoUrl(HERO_PESANTREN_PATH);
    setDraftSlider(true);
  };

  const openEditForm = (item: BeritaItem) => {
    setEditingId(item.id);
    setDraftJudul(item.judul);
    setDraftTanggal(item.tanggal);
    setDraftKategori(item.kategori);
    setDraftPenulis(item.penulis);
    setDraftCuplikan(item.cuplikan);
    setDraftIsi(item.isiLengkap);
    setDraftFotoUrl(item.fotoUrl);
    setDraftSlider(item.tampilDiSlider);
  };

  const handleSaveArticle = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: BeritaItem = {
        id: editingId === 'new' ? `berita-${Date.now()}` : String(editingId),
        judul: draftJudul.trim(),
        tanggal: draftTanggal.trim() || 'Hari Ini',
        kategori: draftKategori.trim() || 'Kegiatan Pondok',
        penulis: draftPenulis.trim() || 'Redaksi Media Al Maliki',
        cuplikan: draftCuplikan.trim(),
        isiLengkap: draftIsi.trim(),
        fotoUrl: draftFotoUrl.trim() || HERO_PESANTREN_PATH,
        tampilDiSlider: draftSlider,
      };

      const nextList =
        editingId === 'new'
          ? [payload, ...beritaList]
          : beritaList.map((item) => (item.id === editingId ? payload : item));

      await onSaveSettings({ beritaItems: nextList });
      setEditingId(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    const nextList = beritaList.filter((item) => item.id !== id);
    await onSaveSettings({ beritaItems: nextList });
  };

  const handleUpdatePhoto = async (id: string, newUrl: string) => {
    const nextList = beritaList.map((item) =>
      item.id === id ? { ...item, fotoUrl: newUrl } : item
    );
    await onSaveSettings({ beritaItems: nextList });
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      <EmeraldSectionPanel step={0}>
        <CascadeCard step={0}>
          <header className="neu-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                Warta Pondok Pesantren
              </p>
              <h1
                className="font-serif text-balance font-bold tracking-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
              >
                <SplitText text="Berita & Dokumentasi Kegiatan Santri" variant="dark" />
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
                Informasi terkini seputar kajian kitab kuning, prestasi santri, jadwal pendaftaran, dan kegiatan pendidikan di Pondok Pesantren Salaf Al Maliki Pekalongan.
              </p>
            </div>

            {adminToken && (
              <motion.button
                type="button"
                data-motion-btn="true"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                onClick={openNewForm}
                className="btn-emerald-3d inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 text-xs font-bold"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Tambah Berita Baru</span>
              </motion.button>
            )}
          </header>
        </CascadeCard>
      </EmeraldSectionPanel>

      {/* Form Editor Admin untuk Tambah / Edit Berita */}
      {adminToken && editingId && (
        <EmeraldSectionPanel step={1}>
          <CascadeCard step={0}>
            <div className="neu-card p-6 sm:p-8">
          <form onSubmit={handleSaveArticle} className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
              <div className="flex items-center gap-2">
                <Newspaper className="h-4 w-4 text-[#0B5D43]" aria-hidden="true" />
                <h2 className="font-serif text-lg font-bold tracking-tight text-[#063A29]">
                  {editingId === 'new' ? 'Tambah Berita Baru' : 'Edit Artikel Berita'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingId(null)}
                className="text-slate-600 hover:text-[#063A29]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-xs font-semibold text-[#063A29]">Judul Berita</label>
                <input
                  type="text"
                  required
                  value={draftJudul}
                  onChange={(e) => setDraftJudul(e.target.value)}
                  className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">Tanggal Terbit</label>
                <input
                  type="text"
                  required
                  value={draftTanggal}
                  onChange={(e) => setDraftTanggal(e.target.value)}
                  placeholder="18 Mei 2026"
                  className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">Kategori</label>
                <input
                  type="text"
                  required
                  value={draftKategori}
                  onChange={(e) => setDraftKategori(e.target.value)}
                  className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">Penulis</label>
                <input
                  type="text"
                  value={draftPenulis}
                  onChange={(e) => setDraftPenulis(e.target.value)}
                  className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">URL Foto Berita</label>
                <input
                  type="text"
                  required
                  value={draftFotoUrl}
                  onChange={(e) => setDraftFotoUrl(e.target.value)}
                  className="neu-input font-mono w-full px-3.5 py-2 text-xs text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">Cuplikan Singkat</label>
              <input
                type="text"
                required
                value={draftCuplikan}
                onChange={(e) => setDraftCuplikan(e.target.value)}
                className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">
                Isi Artikel Lengkap (pisahkan paragraf dengan baris kosong)
              </label>
              <textarea
                rows={5}
                required
                value={draftIsi}
                onChange={(e) => setDraftIsi(e.target.value)}
                className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#063A29]">
                <input
                  type="checkbox"
                  checked={draftSlider}
                  onChange={(e) => setDraftSlider(e.target.checked)}
                  className="h-4 w-4 accent-[#0B5D43]"
                />
                <span>Tampilkan pada Slider Otomatis Atas & Beranda</span>
              </label>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="btn-neu-3d rounded-xl px-3.5 py-2 text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
                >
                  {saving ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Check className="h-3.5 w-3.5" />
                  )}
                  <span>Simpan Berita</span>
                </button>
              </div>
            </div>
          </form>
            </div>
          </CascadeCard>
        </EmeraldSectionPanel>
      )}

      {/* Bagian Atas: Slider Foto & Berita Utama Otomatis */}
      <NewsCarouselBanner
        items={beritaList}
        onOpenArticle={onOpenArticle}
        headingLabel="Berita Utama Pondok"
        sectionStep={1}
      />

      {/* Bagian Bawah: Grid 9 Kartu Berita */}
      <EmeraldSectionPanel step={2} aria-labelledby="grid-berita-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-emerald-200">
              Arsip Berita
            </p>
            <h2
              id="grid-berita-heading"
              className="mt-1 flex flex-wrap items-baseline gap-x-2 font-serif text-2xl font-bold tracking-tight sm:text-3xl"
            >
              <SplitText
                text="Semua Kabar Pondok"
                variant="light"
                highlightWords={['Semua', 'Kabar']}
              />
              <span className="relative z-20 inline-block pb-1 text-emerald-100 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                (<AnimatedCounter value={beritaList.slice(0, 9).length} /> Berita)
              </span>
            </h2>
          </div>
          {beritaList.length > 9 && (
            <p className="text-xs text-emerald-100/90">
              Menampilkan 9 berita terbaru dari total {beritaList.length} arsip.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {beritaList.slice(0, 9).map((item, idx) => (
            <CascadeCard key={item.id} step={idx} className="h-full">
              <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                <article
                  data-magnetic="true"
                  className="neu-card-interactive group relative flex h-full flex-col justify-between overflow-hidden"
                >
                  <div className="p-3 pb-0">
                    <div className="neu-photo-frame relative aspect-[16/10] w-full">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(item.id)}
                        className="block h-full w-full overflow-hidden rounded-[0.875rem] bg-[#DCE5DF] text-left focus-visible:outline-2 focus-visible:outline-[#0B5D43]"
                      >
                        <img
                          src={item.fotoUrl || HERO_PESANTREN_PATH}
                          alt={item.judul}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src = HERO_PESANTREN_PATH;
                          }}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </button>

                      <InlinePhotoBadge
                        currentUrl={item.fotoUrl}
                        label={`Foto Berita`}
                        adminToken={adminToken}
                        positionClass="top-3 right-3"
                        onSaveUrl={(url) => handleUpdatePhoto(item.id, url)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        <span className="font-semibold text-[#0B5D43]">{item.kategori}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.tanggal}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenArticle(item.id)}
                        className="text-left focus-visible:outline-2 focus-visible:outline-[#0B5D43]"
                      >
                        <h3 className="font-serif line-clamp-2 text-lg font-bold leading-snug tracking-tight text-[#063A29] hover:text-[#0B5D43]">
                          {item.judul}
                        </h3>
                      </button>

                      <p className="line-clamp-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        {item.cuplikan}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[#c4d0c9]/70 pt-3">
                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.96 }}
                        transition={FIGMA_SPRING}
                        onClick={() => onOpenArticle(item.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#084B36] hover:text-[#0B5D43]"
                      >
                        <span>Baca Selengkapnya</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </motion.button>

                      {adminToken && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditForm(item)}
                            aria-label={`Edit berita ${item.judul}`}
                            className="btn-neu-3d inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px]"
                          >
                            <Pencil className="h-3 w-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteArticle(item.id)}
                            aria-label={`Hapus berita ${item.judul}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </MagneticTiltCard>
            </CascadeCard>
          ))}
        </div>
      </EmeraldSectionPanel>
    </div>
  );
}

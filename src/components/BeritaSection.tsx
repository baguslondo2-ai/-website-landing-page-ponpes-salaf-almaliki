import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Newspaper,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_PESANTREN_PATH } from '../data/pesantrenData';
import type { BeritaItem, PortalSettings } from '../types/portal';
import { InlinePhotoBadge } from './InlineEditorControls';
import {
  AnimatedCounter,
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  MagneticTiltCard,
} from './SlowMoCascade';

interface NewsCarouselBannerProps {
  items: BeritaItem[];
  onOpenArticle: (articleId: string) => void;
  headingLabel?: string;
  sectionStep?: number;
}

export function NewsCarouselBanner({
  items,
  onOpenArticle,
  headingLabel = 'Kabar & Agenda Terkini',
  sectionStep = 0,
}: NewsCarouselBannerProps) {
  const sliderItems = useMemo(() => {
    const featured = items.filter((b) => b.tampilDiSlider);
    return featured.length > 0 ? featured : items.slice(0, 4);
  }, [items]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = sliderItems.length > 0 ? activeIndex % sliderItems.length : 0;

  useEffect(() => {
    if (sliderItems.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sliderItems.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [sliderItems.length, isPaused]);

  if (sliderItems.length === 0) return null;

  const currentSlide = sliderItems[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + sliderItems.length) % sliderItems.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % sliderItems.length);
  };

  return (
    <EmeraldSectionPanel
      step={sectionStep}
      aria-label={headingLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-emerald-200">
            {headingLabel}
          </p>
          <h2 className="font-display mt-0.5 text-xl font-bold text-white sm:text-2xl">
            Sorotan Berita Pondok Pesantren
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            transition={FIGMA_SPRING}
            onClick={handlePrev}
            aria-label="Berita sebelumnya"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/80 bg-[#E8EFEA] text-[#063A29] shadow-[0_8px_18px_rgba(2,27,19,0.35)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            transition={FIGMA_SPRING}
            onClick={handleNext}
            aria-label="Berita berikutnya"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/80 bg-[#E8EFEA] text-[#063A29] shadow-[0_8px_18px_rgba(2,27,19,0.35)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>
      </div>

      {/* Slide Card Bento Neumorphism Terang di atas Panel Hijau Emerald */}
      <CascadeCard step={0}>
        <div className="neu-card overflow-hidden p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={FIGMA_SPRING}
              role="button"
              tabIndex={0}
              onClick={() => onOpenArticle(currentSlide.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenArticle(currentSlide.id);
                }
              }}
              className="neu-surface-raised group relative min-h-[280px] cursor-pointer overflow-hidden rounded-[1.25rem] sm:min-h-[340px] lg:min-h-[390px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43]"
            >
              <img
                src={currentSlide.fotoUrl || HERO_PESANTREN_PATH}
                alt={currentSlide.judul}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = HERO_PESANTREN_PATH;
                }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#031F16]/95 via-[#053526]/55 to-transparent"
              />

              <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-end p-6 text-white sm:min-h-[340px] sm:p-8 lg:min-h-[390px]">
                <div className="max-w-3xl space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-200">
                    <span>{currentSlide.kategori}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{currentSlide.tanggal}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentSlide.penulis}</span>
                  </div>

                  <h3 className="font-display text-balance text-xl font-bold leading-snug text-white sm:text-2xl lg:text-3xl">
                    {currentSlide.judul}
                  </h3>

                  <p className="line-clamp-2 max-w-2xl text-xs leading-relaxed text-emerald-50/90 sm:text-sm">
                    {currentSlide.cuplikan}
                  </p>

                  <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-emerald-200 group-hover:text-white">
                    <span>Baca Artikel Lengkap</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Titik Indikator Slider */}
          {sliderItems.length > 1 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2" role="tablist" aria-label="Pilih slide berita">
                {sliderItems.map((slide, idx) => {
                  const isCurrent = idx === safeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Lihat berita ${idx + 1}: ${slide.judul}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-colors duration-150 ${
                        isCurrent
                          ? 'w-7 bg-[#0B5D43]'
                          : 'w-2.5 bg-[#c4d0c9] hover:bg-[#0B5D43]/60'
                      }`}
                    />
                  );
                })}
              </div>

              <p className="font-mono text-xs text-slate-600 tabular-nums">
                {safeIndex + 1} / {sliderItems.length}
              </p>
            </div>
          )}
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
                  className="font-display text-balance font-bold text-[#063A29]"
                  style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.65rem)', lineHeight: 1.18 }}
                >
                  {article.judul}
                </h1>

                {article.cuplikan && (
                  <p className="text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
                    {article.cuplikan}
                  </p>
                )}
              </header>

              <div className="neu-surface-raised aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#DCE5DF]">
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
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Berita Pondok Lainnya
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
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#DCE5DF]">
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
                    <div className="space-y-2 p-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        <span className="font-semibold text-[#0B5D43]">{item.kategori}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.tanggal}</span>
                      </div>
                      <h3 className="font-display line-clamp-2 text-base font-bold text-[#063A29]">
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
      <CascadeCard step={0}>
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
              Warta Pondok Pesantren
            </p>
            <h1
              className="font-display text-balance font-bold text-[#063A29]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
            >
              Berita & Dokumentasi Kegiatan Santri
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Informasi terkini seputar kajian kitab kuning, prestasi santri, jadwal pendaftaran, dan kegiatan pendidikan di Pondok Pesantren Salaf Al Maliki Pekalongan.
            </p>
          </div>

          {adminToken && (
            <button
              type="button"
              onClick={openNewForm}
              className="btn-emerald-3d inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 text-xs font-bold"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Tambah Berita Baru</span>
            </button>
          )}
        </header>
      </CascadeCard>

      {/* Form Editor Admin untuk Tambah / Edit Berita */}
      {adminToken && editingId && (
        <EmeraldSectionPanel step={1}>
          <CascadeCard step={0}>
            <div className="neu-card p-6 sm:p-8">
          <form onSubmit={handleSaveArticle} className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
              <div className="flex items-center gap-2">
                <Newspaper className="h-4 w-4 text-[#0B5D43]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#063A29]">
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
              className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl"
            >
              Semua Kabar Pondok (<AnimatedCounter value={beritaList.slice(0, 9).length} /> Berita)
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
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DCE5DF]">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(item.id)}
                      className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-[#0B5D43]"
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
                      positionClass="top-2.5 right-2.5"
                      onSaveUrl={(url) => handleUpdatePhoto(item.id, url)}
                    />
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
                        <h3 className="font-display line-clamp-2 text-lg font-bold leading-snug text-[#063A29] hover:text-[#0B5D43]">
                          {item.judul}
                        </h3>
                      </button>

                      <p className="line-clamp-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        {item.cuplikan}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[#c4d0c9]/70 pt-3">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(item.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#084B36] transition-transform duration-150 hover:text-[#0B5D43] active:scale-95"
                      >
                        <span>Baca Selengkapnya</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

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

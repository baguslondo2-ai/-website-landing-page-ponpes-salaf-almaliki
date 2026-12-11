import { useState, type FormEvent } from 'react';
import { Camera, Check, FolderPlus, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_PESANTREN_PATH } from '../data/pesantrenData';
import type { FotoKegiatanItem, KegiatanSectionItem, PortalSettings } from '../types/portal';
import { InlineEditButton, InlinePhotoBadge } from './InlineEditorControls';
import {
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  GoldBatikIslamicPattern,
  MagneticTiltCard,
  SplitText,
} from './SlowMoCascade';

interface FotoKegiatanSectionProps {
  settings: PortalSettings;
  adminToken: string | null;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}

export function FotoKegiatanSection({
  settings,
  adminToken,
  onSaveSettings,
}: FotoKegiatanSectionProps) {
  const sections = settings.kegiatanSections || [];
  const pageHeader = settings.fotoKegiatanHeader;

  // Editor untuk Judul Utama Halaman (Admin)
  const [editingHeader, setEditingHeader] = useState(false);
  const [draftHeaderBadge, setDraftHeaderBadge] = useState(pageHeader.badge);
  const [draftHeaderJudul, setDraftHeaderJudul] = useState(pageHeader.judul);
  const [draftHeaderDeskripsi, setDraftHeaderDeskripsi] = useState(pageHeader.deskripsi);

  // Editor untuk menambah / mengedit Section Kegiatan
  const [editingSectionId, setEditingSectionId] = useState<string | 'new' | null>(null);
  const [draftSectionTitle, setDraftSectionTitle] = useState('');
  const [draftSectionDesc, setDraftSectionDesc] = useState('');

  // Editor untuk menambah / mengedit Foto dalam sebuah Section
  const [photoTargetSectionId, setPhotoTargetSectionId] = useState<string | null>(null);
  const [editingPhotoId, setEditingPhotoId] = useState<string | 'new' | null>(null);
  const [draftPhotoUrl, setDraftPhotoUrl] = useState(HERO_PESANTREN_PATH);
  const [draftPhotoCaption, setDraftPhotoCaption] = useState('');

  const [saving, setSaving] = useState(false);

  const openEditHeader = () => {
    setDraftHeaderBadge(pageHeader.badge);
    setDraftHeaderJudul(pageHeader.judul);
    setDraftHeaderDeskripsi(pageHeader.deskripsi);
    setEditingHeader(true);
  };

  const handleSaveHeader = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({
        fotoKegiatanHeader: {
          badge: draftHeaderBadge.trim() || pageHeader.badge,
          judul: draftHeaderJudul.trim() || pageHeader.judul,
          deskripsi: draftHeaderDeskripsi.trim() || pageHeader.deskripsi,
        },
      });
      setEditingHeader(false);
    } finally {
      setSaving(false);
    }
  };

  const openNewSection = () => {
    setEditingSectionId('new');
    setDraftSectionTitle(`${sections.length + 1}. `);
    setDraftSectionDesc('');
  };

  const openEditSection = (sec: KegiatanSectionItem) => {
    setEditingSectionId(sec.id);
    setDraftSectionTitle(sec.judul);
    setDraftSectionDesc(sec.deskripsi);
  };

  const handleSaveSection = async (e: FormEvent) => {
    e.preventDefault();
    const judul = draftSectionTitle.trim();
    const deskripsi = draftSectionDesc.trim();
    if (!judul) return;

    setSaving(true);
    try {
      const nextSections: KegiatanSectionItem[] =
        editingSectionId === 'new'
          ? [
              ...sections,
              {
                id: `kegiatan-${Date.now()}`,
                judul,
                deskripsi:
                  deskripsi ||
                  'Dokumentasi kegiatan santri Pondok Pesantren Salaf Al-Maliki Pekalongan.',
                fotoItems: [
                  {
                    id: `foto-${Date.now()}-1`,
                    url: HERO_PESANTREN_PATH,
                    caption: `Dokumentasi 1 — ${judul}`,
                  },
                  {
                    id: `foto-${Date.now()}-2`,
                    url: HERO_PESANTREN_PATH,
                    caption: `Dokumentasi 2 — ${judul}`,
                  },
                  {
                    id: `foto-${Date.now()}-3`,
                    url: HERO_PESANTREN_PATH,
                    caption: `Dokumentasi 3 — ${judul}`,
                  },
                ],
              },
            ]
          : sections.map((sec) =>
              sec.id === editingSectionId
                ? { ...sec, judul, deskripsi: deskripsi || sec.deskripsi }
                : sec
            );

      await onSaveSettings({ kegiatanSections: nextSections });
      setEditingSectionId(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSection = async (sectionId: string) => {
    const nextSections = sections.filter((sec) => sec.id !== sectionId);
    await onSaveSettings({ kegiatanSections: nextSections });
  };

  const openAddPhoto = (sectionId: string) => {
    setPhotoTargetSectionId(sectionId);
    setEditingPhotoId('new');
    setDraftPhotoUrl(HERO_PESANTREN_PATH);
    setDraftPhotoCaption('');
  };

  const openEditPhoto = (sectionId: string, item: FotoKegiatanItem) => {
    setPhotoTargetSectionId(sectionId);
    setEditingPhotoId(item.id);
    setDraftPhotoUrl(item.url);
    setDraftPhotoCaption(item.caption);
  };

  const handleSavePhoto = async (e: FormEvent) => {
    e.preventDefault();
    if (!photoTargetSectionId) return;
    const url = draftPhotoUrl.trim() || HERO_PESANTREN_PATH;
    const caption = draftPhotoCaption.trim();
    if (!caption) return;

    setSaving(true);
    try {
      const nextSections = sections.map((sec) => {
        if (sec.id !== photoTargetSectionId) return sec;
        const nextPhotos: FotoKegiatanItem[] =
          editingPhotoId === 'new'
            ? [...sec.fotoItems, { id: `foto-${Date.now()}`, url, caption }]
            : sec.fotoItems.map((p) => (p.id === editingPhotoId ? { ...p, url, caption } : p));
        return { ...sec, fotoItems: nextPhotos };
      });

      await onSaveSettings({ kegiatanSections: nextSections });
      setPhotoTargetSectionId(null);
      setEditingPhotoId(null);
    } finally {
      setSaving(false);
    }
  };

  const handleQuickUpdatePhotoUrl = async (sectionId: string, photoId: string, newUrl: string) => {
    const nextSections = sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      return {
        ...sec,
        fotoItems: sec.fotoItems.map((p) => (p.id === photoId ? { ...p, url: newUrl } : p)),
      };
    });
    await onSaveSettings({ kegiatanSections: nextSections });
  };

  const handleDeletePhoto = async (sectionId: string, photoId: string) => {
    const nextSections = sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      return {
        ...sec,
        fotoItems: sec.fotoItems.filter((p) => p.id !== photoId),
      };
    });
    await onSaveSettings({ kegiatanSections: nextSections });
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Header Halaman Foto Kegiatan — Dua Lapis: Lapisan Luar Emerald 3D Batik Emas + Lapisan Dalam Kartu Neumorphism 3D Terang */}
      <CascadeCard step={0}>
        <section className="group/panel relative overflow-hidden rounded-[2.25rem] border-t-2 border-t-amber-300/65 border-l border-l-amber-300/50 border-r border-r-emerald-400/30 border-b-[6px] border-b-[#01120C] bg-gradient-to-br from-[#0F7A57] via-[#084B36] to-[#032218] p-5 ring-1 ring-inset ring-amber-300/25 shadow-[0_28px_60px_rgba(2,20,14,0.65)] sm:p-7">
          <GoldBatikIslamicPattern className="opacity-[0.16]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 z-0 rounded-[1.8rem] ring-1 ring-inset ring-amber-300/25 sm:inset-3"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_58%)]"
          />

          {/* Lapisan Dalam — Kartu Judul Neumorphism 3D Terang */}
          <div className="relative z-10 rounded-[1.75rem] border border-white/85 bg-[#E8EFEA] p-6 shadow-[0_14px_30px_rgba(0,0,0,0.32)] sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-lg border border-[#0B5D43]/20 bg-[#DCE7E0] px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-[#0B5D43] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.75)]">
                    {pageHeader.badge}
                  </span>
                  {adminToken && !editingHeader && (
                    <InlineEditButton onClick={openEditHeader} label="Edit Judul" />
                  )}
                </div>

                {!editingHeader ? (
                  <>
                    <h1 className="font-serif text-balance text-2xl font-bold tracking-tight text-[#053526] sm:text-4xl">
                      <SplitText
                        text={pageHeader.judul}
                        variant="dark"
                        highlightWords={['Kegiatan', 'Al-Maliki']}
                      />
                    </h1>
                    <p className="max-w-3xl text-sm leading-relaxed text-slate-700">
                      {pageHeader.deskripsi}
                    </p>
                  </>
                ) : (
                  <form
                    onSubmit={handleSaveHeader}
                    className="neu-surface-inset mt-2 space-y-3 rounded-2xl p-4"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-[#063A29]">
                          Lencana Kecil Atas Judul
                        </label>
                        <input
                          type="text"
                          required
                          value={draftHeaderBadge}
                          onChange={(e) => setDraftHeaderBadge(e.target.value)}
                          className="neu-input w-full px-3 py-2 text-xs font-semibold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-[#063A29]">
                          Judul Utama Halaman
                        </label>
                        <input
                          type="text"
                          required
                          value={draftHeaderJudul}
                          onChange={(e) => setDraftHeaderJudul(e.target.value)}
                          className="neu-input w-full px-3 py-2 text-sm font-semibold"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-[#063A29]">
                        Deskripsi Singkat Halaman
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={draftHeaderDeskripsi}
                        onChange={(e) => setDraftHeaderDeskripsi(e.target.value)}
                        className="neu-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingHeader(false)}
                        className="btn-neu-3d rounded-xl px-3.5 py-1.5 text-xs"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        disabled={saving}
                        className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold"
                      >
                        {saving ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Check className="h-3.5 w-3.5" />
                        )}
                        <span>Simpan Teks</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {adminToken && (
                <motion.button
                  type="button"
                  data-motion-btn="true"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={FIGMA_SPRING}
                  onClick={openNewSection}
                  className="btn-emerald-3d inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 text-xs font-bold"
                >
                  <FolderPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Tambah Section Kegiatan</span>
                </motion.button>
              )}
            </div>

            {/* Form Tambah / Edit Section Kegiatan (Admin) */}
            {adminToken && editingSectionId && (
              <form
                onSubmit={handleSaveSection}
                className="neu-surface-inset mt-6 space-y-4 rounded-2xl p-5"
              >
              <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
                <h2 className="font-serif text-base font-bold text-[#063A29]">
                  {editingSectionId === 'new'
                    ? 'Tambah Section Kegiatan Baru'
                    : 'Edit Section Kegiatan'}
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingSectionId(null)}
                  className="text-slate-600 hover:text-slate-900"
                  aria-label="Tutup form section kegiatan"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">
                  Judul Section Kegiatan
                </label>
                <input
                  type="text"
                  required
                  value={draftSectionTitle}
                  onChange={(e) => setDraftSectionTitle(e.target.value)}
                  placeholder="Contoh: 5. Peringatan Hari Santri Nasional"
                  className="neu-input w-full px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#063A29]">
                  Deskripsi Singkat Kegiatan
                </label>
                <textarea
                  rows={2}
                  required
                  value={draftSectionDesc}
                  onChange={(e) => setDraftSectionDesc(e.target.value)}
                  placeholder="Tuliskan keterangan singkat mengenai rangkaian kegiatan..."
                  className="neu-input w-full px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSectionId(null)}
                  className="btn-neu-3d rounded-xl px-4 py-2 text-xs"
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
                  <span>Simpan Section</span>
                </button>
              </div>
            </form>
            )}
          </div>
        </section>
      </CascadeCard>

      {/* Wadah Section & Div Tersendiri Per Kegiatan */}
      {sections.length === 0 ? (
        <div className="rounded-[2rem] border border-white/80 bg-[#E8EFEA] p-8 text-center shadow-[10px_10px_22px_#becac3,-10px_-10px_22px_#ffffff]">
          <Camera className="mx-auto h-10 w-10 text-[#0B5D43]/60" aria-hidden="true" />
          <p className="mt-3 font-serif text-lg font-bold text-[#063A29]">
            Belum Ada Section Foto Kegiatan
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Aktifkan Mode Admin untuk menambahkan section dokumentasi kegiatan pesantren.
          </p>
        </div>
      ) : (
        sections.map((section, sectionIdx) => (
          <EmeraldSectionPanel
            key={section.id}
            step={sectionIdx + 1}
            aria-labelledby={`section-heading-${section.id}`}
            className="space-y-6"
          >
            {/* Header Section Kegiatan */}
            <div className="flex flex-col justify-between gap-4 border-b border-amber-300/30 pb-5 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold tracking-widest uppercase text-amber-200">
                  Dokumentasi Kegiatan {String(sectionIdx + 1).padStart(2, '0')}
                </p>
                <h2
                  id={`section-heading-${section.id}`}
                  className="font-serif text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl"
                >
                  {section.judul}
                </h2>
                <p className="max-w-3xl text-xs leading-relaxed text-emerald-100/90 sm:text-sm">
                  {section.deskripsi}
                </p>
              </div>

              {adminToken && (
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <motion.button
                    type="button"
                    data-motion-btn="true"
                    whileHover={{ y: -1, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={FIGMA_SPRING}
                    onClick={() => openAddPhoto(section.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-amber-100/80 bg-[#E8EFEA] px-3.5 py-2 text-xs font-bold text-[#063A29] shadow-md"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#0B5D43]" aria-hidden="true" />
                    <span>Tambah Foto</span>
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => openEditSection(section)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/30 bg-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/25"
                    aria-label={`Edit section ${section.judul}`}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSection(section.id)}
                    className="inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap rounded-xl border border-rose-300/40 bg-rose-900/40 px-3 py-2 text-xs font-semibold text-rose-100 hover:bg-rose-800/60"
                    aria-label={`Hapus section ${section.judul}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hapus</span>
                  </button>
                </div>
              )}
            </div>

            {/* Form Tambah / Edit Foto di Section ini */}
            {adminToken && photoTargetSectionId === section.id && editingPhotoId && (
              <form onSubmit={handleSavePhoto} className="neu-card space-y-4 p-5">
                <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
                  <h3 className="font-serif text-base font-bold text-[#063A29]">
                    {editingPhotoId === 'new'
                      ? `Tambah Foto ke ${section.judul}`
                      : 'Edit Keterangan & Foto Kegiatan'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoTargetSectionId(null);
                      setEditingPhotoId(null);
                    }}
                    className="text-slate-600 hover:text-slate-900"
                    aria-label="Tutup form foto"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#063A29]">
                      URL Foto Kegiatan
                    </label>
                    <input
                      type="text"
                      required
                      value={draftPhotoUrl}
                      onChange={(e) => setDraftPhotoUrl(e.target.value)}
                      placeholder="https://... atau /src/assets/images/..."
                      className="neu-input w-full px-3.5 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#063A29]">
                      Keterangan Foto Kegiatan
                    </label>
                    <input
                      type="text"
                      required
                      value={draftPhotoCaption}
                      onChange={(e) => setDraftPhotoCaption(e.target.value)}
                      placeholder="Contoh: Suasana pengajian kitab Fathul Mu'in..."
                      className="neu-input w-full px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoTargetSectionId(null);
                      setEditingPhotoId(null);
                    }}
                    className="btn-neu-3d rounded-xl px-4 py-2 text-xs"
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
                    <span>Simpan Foto</span>
                  </button>
                </div>
              </form>
            )}

            {/* Grid Kartu-Kartu Foto Neumorphism 3D di Dalam Section Emerald */}
            {section.fotoItems.length === 0 ? (
              <div className="rounded-2xl border border-white/25 bg-white/10 p-6 text-center text-xs text-emerald-100">
                Belum ada foto di section ini. Klik tombol “Tambah Foto” saat Mode Admin aktif untuk mengunggah dokumentasi.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {section.fotoItems.map((photo, pIdx) => (
                  <CascadeCard key={photo.id} step={pIdx} className="h-full">
                    <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                      <figure
                        data-magnetic="true"
                        className="neu-card-interactive flex h-full flex-col justify-between overflow-hidden rounded-2xl p-3.5"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/80 bg-[#DCE5DF]">
                          <img
                            src={photo.url || HERO_PESANTREN_PATH}
                            alt={photo.caption}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.src = HERO_PESANTREN_PATH;
                            }}
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <InlinePhotoBadge
                            currentUrl={photo.url}
                            label="Foto Kegiatan"
                            adminToken={adminToken}
                            positionClass="top-2.5 right-2.5"
                            popoverPlacement="left-down"
                            onSaveUrl={(newUrl) =>
                              handleQuickUpdatePhotoUrl(section.id, photo.id, newUrl)
                            }
                          />
                        </div>

                        <figcaption className="mt-3 flex flex-1 flex-col justify-between gap-3 px-1 pb-1">
                          <p className="text-xs leading-relaxed font-medium text-slate-700 sm:text-[13px]">
                            {photo.caption}
                          </p>

                          {adminToken && (
                            <div className="flex items-center justify-end gap-1.5 border-t border-[#c4d0c9]/70 pt-2">
                              <button
                                type="button"
                                onClick={() => openEditPhoto(section.id, photo)}
                                className="btn-neu-3d inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px]"
                              >
                                <Pencil className="h-3 w-3" aria-hidden="true" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeletePhoto(section.id, photo.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                              >
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                                <span>Hapus</span>
                              </button>
                            </div>
                          )}
                        </figcaption>
                      </figure>
                    </MagneticTiltCard>
                  </CascadeCard>
                ))}
              </div>
            )}
          </EmeraldSectionPanel>
        ))
      )}
    </div>
  );
}

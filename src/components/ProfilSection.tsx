import { useEffect, useState, type FormEvent } from 'react';
import {
  BookMarked,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Loader2,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  GENERATED_LOGO_PATH,
  JENJANG_PENDIDIKAN,
  KEGIATAN_HARIAN,
  KITAB_STUDY_PATH,
  SEJARAH_PONDOK,
} from '../data/pesantrenData';
import { AnimatePresence, motion } from 'motion/react';
import type { GaleriItem, PortalSettings } from '../types/portal';
import { InlineEditButton, InlinePhotoBadge } from './InlineEditorControls';
import {
  AmbientFloat,
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  MagneticTiltCard,
  ParallaxLayer,
  SplitText,
} from './SlowMoCascade';

interface ProfilSectionProps {
  settings: PortalSettings;
  adminToken: string | null;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}

export function ProfilSection({
  settings,
  adminToken,
  onSaveSettings,
}: ProfilSectionProps) {
  const [selectedJenjang, setSelectedJenjang] = useState<string>('1 TSW');
  const [kitabImgFailed, setKitabImgFailed] = useState(false);

  // Inline editors
  const [editingSejarah, setEditingSejarah] = useState(false);
  const [draftSejarah, setDraftSejarah] = useState(settings.sejarahParagraf);

  const [editingVisiMisi, setEditingVisiMisi] = useState(false);
  const [draftVisi, setDraftVisi] = useState(settings.visiPondok);
  const [draftMisi, setDraftMisi] = useState(settings.misiPondok);

  const [editingCaptionIdx, setEditingCaptionIdx] = useState<number | null>(null);
  const [draftCaption, setDraftCaption] = useState('');

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setKitabImgFailed(false);
  }, [settings.fotoProfilUrl]);

  const activeJenjang =
    JENJANG_PENDIDIKAN.find((item) => item.kode === selectedJenjang) || JENJANG_PENDIDIKAN[0];

  const sejarahParagraphs = settings.sejarahParagraf
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const misiItems = settings.misiPondok
    .split('\n')
    .map((m) => m.trim())
    .filter(Boolean);

  const handleSaveSejarah = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({ sejarahParagraf: draftSejarah });
      setEditingSejarah(false);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveVisiMisi = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({ visiPondok: draftVisi, misiPondok: draftMisi });
      setEditingVisiMisi(false);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateGaleriPhoto = async (idx: number, newUrl: string) => {
    const next: GaleriItem[] = settings.galeriItems.map((item, i) =>
      i === idx ? { ...item, url: newUrl } : item
    );
    await onSaveSettings({ galeriItems: next });
  };

  const handleSaveGaleriCaption = async (idx: number) => {
    setSaving(true);
    try {
      const next: GaleriItem[] = settings.galeriItems.map((item, i) =>
        i === idx ? { ...item, caption: draftCaption.trim() || item.caption } : item
      );
      await onSaveSettings({ galeriItems: next });
      setEditingCaptionIdx(null);
    } finally {
      setSaving(false);
    }
  };

  const handleAddGaleriItem = async () => {
    const next: GaleriItem[] = [
      ...settings.galeriItems,
      { url: GENERATED_LOGO_PATH, caption: 'Kegiatan Santri Pondok Pesantren Salaf Al Maliki' },
    ];
    await onSaveSettings({ galeriItems: next });
  };

  const handleRemoveGaleriItem = async (idx: number) => {
    const next = settings.galeriItems.filter((_, i) => i !== idx);
    await onSaveSettings({ galeriItems: next });
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      <EmeraldSectionPanel step={0}>
        <CascadeCard step={0}>
          <header className="neu-card space-y-3 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
              Profil Lembaga
            </p>
            <h1
              className="font-serif text-balance font-bold tracking-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
            >
              <SplitText
                text="Mengenal Pondok Pesantren Salaf Al Maliki Pekalongan"
                variant="dark"
              />
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Pusat pembinaan ilmu syariat, akhlak salafiyah, dan penguasaan kitab kuning berjenjang di bawah asuhan {settings.namaPengasuh}.
            </p>
          </header>
        </CascadeCard>
      </EmeraldSectionPanel>

      {/* Sejarah Pondok & Foto Profil Pondok */}
      <EmeraldSectionPanel step={1}>
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <CascadeCard step={0} className="lg:col-span-7">
            <MagneticTiltCard
              className="h-full"
              radiusClass="rounded-2xl"
              maxAngle={3}
              scale={1.008}
              glareMaxOpacity={0.28}
              disabled={editingSejarah}
            >
              <article className="neu-card flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <AmbientFloat delay={0} duration={4.5}>
                    <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                      <BookMarked className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </AmbientFloat>
                  <h2 className="font-serif text-2xl font-bold tracking-tight">
                    <SplitText text={SEJARAH_PONDOK.judul} variant="dark" />
                  </h2>
                </div>
              {adminToken && !editingSejarah && (
                <InlineEditButton
                  onClick={() => {
                    setDraftSejarah(settings.sejarahParagraf);
                    setEditingSejarah(true);
                  }}
                />
              )}
            </div>

            {!editingSejarah ? (
              <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {sejarahParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <form onSubmit={handleSaveSejarah} className="space-y-3">
                <textarea
                  rows={7}
                  required
                  value={draftSejarah}
                  onChange={(e) => setDraftSejarah(e.target.value)}
                  className="neu-input w-full px-4 py-3 text-sm leading-relaxed text-slate-800"
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingSejarah(false)}
                    className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold"
                  >
                    {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
                    <span>Simpan Sejarah</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#c4d0c9]/70 pt-4 text-xs text-slate-600">
            <span>Pengasuh: {settings.namaPengasuh}</span>
            <span aria-hidden="true">·</span>
            <span>Lokasi: Jenggot, Kota Pekalongan</span>
          </div>
            </article>
            </MagneticTiltCard>
          </CascadeCard>

          <CascadeCard step={1} className="lg:col-span-5">
            <ParallaxLayer offsetRange={[15, -15]} className="h-full">
              <MagneticTiltCard
                className="h-full"
                radiusClass="rounded-2xl"
                maxAngle={4}
                scale={1.015}
                glareMaxOpacity={0.28}
              >
                <div className="neu-card group relative flex h-full min-h-[260px] flex-col justify-end overflow-hidden">
                  {!kitabImgFailed ? (
                    <img
                      src={settings.fotoProfilUrl || KITAB_STUDY_PATH}
                      alt="Kajian Kitab Kuning di Pondok Pesantren Salaf Al Maliki Pekalongan"
                      referrerPolicy="no-referrer"
                      onError={() => setKitabImgFailed(true)}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0B5D43] to-[#063A29]">
                      <BookMarked className="h-16 w-16 text-white/30" aria-hidden="true" />
                    </div>
                  )}

                  <InlinePhotoBadge
                    currentUrl={settings.fotoProfilUrl}
                    label="Foto Profil Pondok"
                    adminToken={adminToken}
                    positionClass="top-3 right-3"
                    onSaveUrl={(url) => onSaveSettings({ fotoProfilUrl: url })}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#03261B]/95 via-[#063A29]/45 to-transparent"
                  />
                  <div className="relative z-10 space-y-1.5 p-6 text-white">
                    <p className="text-xs font-semibold tracking-wider uppercase text-emerald-200">
                      Manhaj Keilmuan
                    </p>
                    <p className="font-serif text-lg font-bold tracking-tight text-white">
                      Kajian Kitab Kuning Bersanad
                    </p>
                    <p className="text-xs text-emerald-100">
                      Sorogan, bandongan, dan musyawarah harian sebagai fondasi pemahaman teks klasik.
                    </p>
                  </div>
                </div>
              </MagneticTiltCard>
            </ParallaxLayer>
          </CascadeCard>
        </div>
      </EmeraldSectionPanel>

      {/* Visi & Misi + Inline Edit */}
      <EmeraldSectionPanel step={2}>
        <CascadeCard step={0}>
          <MagneticTiltCard
            className="h-full"
            radiusClass="rounded-2xl"
            maxAngle={2.5}
            scale={1.006}
            glareMaxOpacity={0.28}
            disabled={editingVisiMisi}
          >
          <div className="neu-card p-6 sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#c4d0c9]/70 pb-4">
          <div className="flex items-center gap-3">
            <AmbientFloat delay={0.5} duration={4.6}>
              <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
            </AmbientFloat>
            <h2 className="font-serif text-2xl font-bold tracking-tight">
              <SplitText text="Visi & Misi Pondok Pesantren" variant="dark" />
            </h2>
          </div>

          {adminToken && !editingVisiMisi && (
            <InlineEditButton
              onClick={() => {
                setDraftVisi(settings.visiPondok);
                setDraftMisi(settings.misiPondok);
                setEditingVisiMisi(true);
              }}
            />
          )}
        </div>

        {!editingVisiMisi ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="neu-surface-inset rounded-2xl p-6 lg:col-span-5">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0B5D43]">Visi</p>
              <p className="font-display mt-3 text-lg leading-relaxed text-[#063A29]">
                “{settings.visiPondok}”
              </p>
            </div>

            <div className="neu-surface-inset rounded-2xl p-6 lg:col-span-7">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0B5D43]">Misi</p>
              <ul className="mt-3 space-y-3">
                {misiItems.map((misiItem, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D43]"
                      aria-hidden="true"
                    />
                    <span>{misiItem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSaveVisiMisi} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              <label className="block text-xs font-semibold text-[#063A29]">Visi Pondok</label>
              <textarea
                rows={5}
                required
                value={draftVisi}
                onChange={(e) => setDraftVisi(e.target.value)}
                className="neu-input w-full px-4 py-3 text-sm text-slate-800"
              />
            </div>
            <div className="space-y-2 lg:col-span-7">
              <label className="block text-xs font-semibold text-[#063A29]">
                Misi Pondok (1 poin per baris)
              </label>
              <textarea
                rows={5}
                required
                value={draftMisi}
                onChange={(e) => setDraftMisi(e.target.value)}
                className="neu-input w-full px-4 py-3 text-sm text-slate-800"
              />
            </div>
            <div className="flex items-center justify-end gap-2 lg:col-span-12">
              <button
                type="button"
                onClick={() => setEditingVisiMisi(false)}
                className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
              >
                {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
                <span>Simpan Visi & Misi</span>
              </button>
            </div>
          </form>
        )}
          </div>
          </MagneticTiltCard>
        </CascadeCard>
      </EmeraldSectionPanel>

      {/* Jenjang Pendidikan: 1 Tsanawiyah sampai 3 Aliyah */}
      <EmeraldSectionPanel step={3}>
        <CascadeCard step={0}>
          <div className="neu-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#c4d0c9]/70 pb-6 md:flex-row md:items-end">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 text-[#0B5D43]">
              <AmbientFloat delay={0.8} duration={4.4}>
                <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
              </AmbientFloat>
              <span className="text-xs font-semibold tracking-widest uppercase">
                Madrasah Diniyah Salafiyah
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
              <SplitText text="Jenjang Pendidikan (1 Tsanawiyah – 3 Aliyah)" variant="dark" />
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Pilih Jenjang Madrasah"
            className="neu-surface-inset flex flex-wrap gap-2 rounded-2xl p-1.5"
          >
            {JENJANG_PENDIDIKAN.map((jenjang) => {
              const isSelected = jenjang.kode === selectedJenjang;
              return (
                <motion.button
                  key={jenjang.kode}
                  type="button"
                  role="tab"
                  whileTap={{ scale: 0.96 }}
                  transition={FIGMA_SPRING}
                  aria-selected={isSelected}
                  onClick={() => setSelectedJenjang(jenjang.kode)}
                  className={`relative whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold tabular-nums transition-colors duration-150 ${
                    isSelected ? 'text-white' : 'text-[#084B36] hover:text-[#063A29]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="jenjang-tab-pill"
                      transition={FIGMA_SPRING}
                      className="btn-emerald-3d pointer-events-none absolute inset-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{jenjang.nama}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeJenjang.kode}
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={FIGMA_SPRING}
            className="neu-surface-inset mt-6 rounded-2xl p-6"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="space-y-2 md:col-span-4">
                <p className="font-mono text-xs font-bold tracking-wider text-[#0B5D43] tabular-nums">
                  TINGKAT {activeJenjang.kode}
                </p>
                <h3 className="font-serif text-2xl font-bold tracking-tight text-[#063A29]">
                  {activeJenjang.nama}
                </h3>
                <p className="text-sm font-semibold text-[#084B36]">{activeJenjang.fokus}</p>
              </div>
              <div className="border-t border-[#c4d0c9]/70 pt-4 md:col-span-8 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                <p className="text-xs font-semibold tracking-wider uppercase text-slate-600">
                  Kitab Wajib & Kajian Inti
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {activeJenjang.kitab}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {JENJANG_PENDIDIKAN.map((item, idx) => (
            <CascadeCard key={item.kode} step={idx} className="h-full">
              <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                <button
                  type="button"
                  onClick={() => setSelectedJenjang(item.kode)}
                  className={`neu-surface-raised flex h-full w-full flex-col items-start gap-2 rounded-2xl p-5 text-left ${
                    item.kode === selectedJenjang ? 'ring-2 ring-[#0B5D43]/50' : ''
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-[#0B5D43] tabular-nums">
                    {item.kode}
                  </span>
                  <h3 className="font-serif text-lg font-bold tracking-tight text-[#063A29]">{item.nama}</h3>
                  <p className="text-xs font-semibold text-[#084B36]">{item.fokus}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">{item.kitab}</p>
                </button>
              </MagneticTiltCard>
            </CascadeCard>
          ))}
        </div>
          </div>
        </CascadeCard>
      </EmeraldSectionPanel>

      {/* Galeri Fasilitas & Kegiatan + Ganti Foto & Edit Caption Inline */}
      {(settings.galeriItems.length > 0 || adminToken) && (
        <EmeraldSectionPanel step={4}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200/35 bg-[#042B1F] text-emerald-200">
                <Camera className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold tracking-tight">
                  <SplitText
                    text="Galeri Fasilitas & Kegiatan Santri"
                    variant="light"
                    highlightWords={['Galeri', 'Fasilitas', 'Santri']}
                  />
                </h2>
                <p className="text-xs text-emerald-100/90">
                  Dokumentasi lingkungan belajar dan kegiatan kepesantrenan Pondok Pesantren Salaf Al Maliki.
                </p>
              </div>
            </div>

            {adminToken && (
              <motion.button
                type="button"
                data-motion-btn="true"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                onClick={handleAddGaleriItem}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-100/80 bg-[#E8EFEA] px-4 py-2 text-xs font-bold text-[#063A29] shadow-[0_8px_18px_rgba(2,27,19,0.35)]"
              >
                <Plus className="h-3.5 w-3.5 text-[#0B5D43]" />
                <span>Tambah Foto Galeri</span>
              </motion.button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {settings.galeriItems.map((item, idx) => (
              <CascadeCard key={`${item.url}-${idx}`} step={idx} className="h-full">
                <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                  <figure
                    data-magnetic="true"
                    className="neu-card-interactive group relative h-full overflow-hidden"
                  >
                <div className="p-3 pb-0">
                  <div className="neu-photo-frame relative aspect-[4/3] w-full">
                    <div className="relative h-full w-full overflow-hidden rounded-[0.875rem] bg-[#DCE5DF]">
                      <img
                        src={item.url}
                        alt={item.caption}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = GENERATED_LOGO_PATH;
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <InlinePhotoBadge
                      currentUrl={item.url}
                      label={`Foto Galeri ${idx + 1}`}
                      adminToken={adminToken}
                      positionClass="top-3 right-3"
                      onSaveUrl={(url) => handleUpdateGaleriPhoto(idx, url)}
                    />
                  </div>
                </div>

                <figcaption className="p-4">
                  {editingCaptionIdx === idx ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={draftCaption}
                        onChange={(e) => setDraftCaption(e.target.value)}
                        className="neu-input w-full px-2.5 py-1.5 text-xs text-slate-800"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingCaptionIdx(null)}
                          className="btn-neu-3d rounded-lg px-2.5 py-1 text-[11px]"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveGaleriCaption(idx)}
                          className="btn-emerald-3d rounded-lg px-2.5 py-1 text-[11px] font-bold"
                        >
                          Simpan
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs leading-relaxed text-slate-700">
                        {item.caption}
                      </p>
                      {adminToken && (
                        <div className="flex shrink-0 items-center gap-1">
                          <InlineEditButton
                            label="Edit"
                            onClick={() => {
                              setDraftCaption(item.caption);
                              setEditingCaptionIdx(idx);
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveGaleriItem(idx)}
                            aria-label="Hapus foto galeri"
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-rose-100 text-rose-700 hover:bg-rose-200"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </figcaption>
                  </figure>
                </MagneticTiltCard>
              </CascadeCard>
            ))}
          </div>
        </EmeraldSectionPanel>
      )}

      {/* Kegiatan Harian Santri */}
      <EmeraldSectionPanel step={5}>
        <CascadeCard step={0}>
          <div className="neu-card p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <AmbientFloat delay={1.1} duration={4.7}>
                <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
              </AmbientFloat>
              <div>
                <h2 className="font-serif text-2xl font-bold tracking-tight">
                  <SplitText text="Kegiatan Harian Santri" variant="dark" />
                </h2>
                <p className="text-xs text-slate-600">
                  Ritme pembiasaan ibadah, pengajian kitab kuning, dan belajar klasikal setiap hari.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {KEGIATAN_HARIAN.map((row) => (
                <div
                  key={row.waktu}
                  className="neu-surface-inset flex flex-col justify-between gap-2 rounded-2xl p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-bold text-[#0B5D43] tabular-nums">
                      {row.waktu} WIB
                    </p>
                    <p className="text-sm font-semibold text-[#063A29]">{row.kegiatan}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-slate-600">{row.lokasi}</span>
                </div>
              ))}
            </div>
          </div>
        </CascadeCard>
      </EmeraldSectionPanel>
    </div>
  );
}

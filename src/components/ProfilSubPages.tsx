import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
  Compass,
  Landmark,
  Loader2,
  Scale,
} from 'lucide-react';
import {
  BAHTSUL_MASAIL_PATH,
  HERO_PESANTREN_PATH,
  KITAB_STUDY_PATH,
  SEJARAH_PONDOK,
} from '../data/pesantrenData';
import { motion } from 'motion/react';
import type { MainTab, PortalSettings } from '../types/portal';
import { ActivityGalleryBlock } from './ActivityGalleryBlock';
import { InlineEditButton, InlinePhotoBadge } from './InlineEditorControls';
import {
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  MagneticTiltCard,
  ParallaxLayer,
  SplitText,
} from './SlowMoCascade';

interface ProfilSubPagesProps {
  mode:
    | 'profil-sejarah'
    | 'profil-latar-belakang'
    | 'profil-visi-misi'
    | 'banom-lbm';
  settings: PortalSettings;
  adminToken: string | null;
  onNavigateTab: (tab: MainTab) => void;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}

export function ProfilSubPages({
  mode,
  settings,
  adminToken,
  onNavigateTab,
  onSaveSettings,
}: ProfilSubPagesProps) {
  const [saving, setSaving] = useState(false);

  // Sejarah
  const [editingSejarah, setEditingSejarah] = useState(false);
  const [draftSejarah, setDraftSejarah] = useState(settings.sejarahParagraf);

  // Latar Belakang
  const [editingLatar, setEditingLatar] = useState(false);
  const [draftLatarJudul, setDraftLatarJudul] = useState(settings.latarBelakang.judul);
  const [draftLatarParagraf, setDraftLatarParagraf] = useState(settings.latarBelakang.paragraf);

  // Visi & Misi
  const [editingVisiMisi, setEditingVisiMisi] = useState(false);
  const [draftVisi, setDraftVisi] = useState(settings.visiPondok);
  const [draftMisi, setDraftMisi] = useState(settings.misiPondok);

  // LBM
  const [editingLbm, setEditingLbm] = useState(false);
  const [draftLbmJudul, setDraftLbmJudul] = useState(settings.lbmContent.judul);
  const [draftLbmTujuan, setDraftLbmTujuan] = useState(settings.lbmContent.tujuan);
  const [draftLbmAgenda, setDraftLbmAgenda] = useState(settings.lbmContent.agenda);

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

  const handleSaveLatar = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({
        latarBelakang: {
          ...settings.latarBelakang,
          judul: draftLatarJudul.trim() || settings.latarBelakang.judul,
          paragraf: draftLatarParagraf.trim(),
        },
      });
      setEditingLatar(false);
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

  const handleSaveLbm = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({
        lbmContent: {
          ...settings.lbmContent,
          judul: draftLbmJudul.trim() || settings.lbmContent.judul,
          tujuan: draftLbmTujuan.trim(),
          agenda: draftLbmAgenda.trim(),
        },
      });
      setEditingLbm(false);
    } finally {
      setSaving(false);
    }
  };

  // 1. SEJARAH PONDOK
  if (mode === 'profil-sejarah') {
    const paragraphs = settings.sejarahParagraf
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    return (
      <div className="space-y-8 sm:space-y-12">
        <EmeraldSectionPanel step={0}>
          <CascadeCard step={0}>
            <header className="neu-card space-y-2 p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                Profil Pondok Pesantren
              </p>
              <h1
                className="font-serif text-balance font-bold tracking-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
              >
                <SplitText text={SEJARAH_PONDOK.judul} variant="dark" />
              </h1>
              <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
                Jejak berdirinya Pondok Pesantren Salaf Al Maliki Pekalongan di bawah asuhan {settings.namaPengasuh}.
              </p>
            </header>
          </CascadeCard>
        </EmeraldSectionPanel>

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
                <div className="flex items-center justify-between gap-3 border-b border-[#c4d0c9]/70 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                      <BookMarked className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-serif text-xl font-bold tracking-tight sm:text-2xl">
                      <SplitText text="Narasi Sejarah Pondok" variant="dark" />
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
                <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              ) : (
                <form onSubmit={handleSaveSejarah} className="space-y-3">
                  <textarea
                    rows={8}
                    required
                    value={draftSejarah}
                    onChange={(e) => setDraftSejarah(e.target.value)}
                    className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                  />
                  <div className="flex justify-end gap-2">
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

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#c4d0c9]/70 pt-4">
              <span className="text-xs text-slate-600">
                Pengasuh: <strong className="text-[#063A29]">{settings.namaPengasuh}</strong>
              </span>
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                onClick={() => onNavigateTab('profil-latar-belakang')}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#084B36] hover:text-[#0B5D43]"
              >
                <span>Baca Latar Belakang</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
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
                  <div className="neu-card group relative flex h-full min-h-[280px] flex-col justify-end overflow-hidden">
                    <img
                      src={settings.fotoProfilUrl || KITAB_STUDY_PATH}
                      alt="Kajian Kitab Kuning Pondok Pesantren Salaf Al Maliki"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = KITAB_STUDY_PATH;
                      }}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <InlinePhotoBadge
                      currentUrl={settings.fotoProfilUrl}
                      label="Foto Sejarah Pondok"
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
                        Sanad Keilmuan Salaf
                      </p>
                      <p className="font-display text-lg font-semibold">
                        Tafaqquh fid-Din Sepanjang Masa
                      </p>
                    </div>
                  </div>
                </MagneticTiltCard>
              </ParallaxLayer>
            </CascadeCard>
          </div>
        </EmeraldSectionPanel>
      </div>
    );
  }

  // 2. LATAR BELAKANG
  if (mode === 'profil-latar-belakang') {
    const paragraphs = settings.latarBelakang.paragraf
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    return (
      <div className="space-y-8 sm:space-y-12">
        <EmeraldSectionPanel step={0}>
          <CascadeCard step={0}>
            <header className="neu-card space-y-2 p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                Profil Pondok Pesantren
              </p>
              <h1
                className="font-serif text-balance font-bold tracking-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
              >
                <SplitText text={settings.latarBelakang.judul} variant="dark" />
              </h1>
              <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
                Landasan sosial, keagamaan, dan pendidikan yang melatarbelakangi kiprah pesantren di Kota Pekalongan.
              </p>
            </header>
          </CascadeCard>
        </EmeraldSectionPanel>

        <EmeraldSectionPanel step={1}>
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <CascadeCard step={0} className="lg:col-span-7">
              <MagneticTiltCard
                className="h-full"
                radiusClass="rounded-2xl"
                maxAngle={3}
                scale={1.008}
                glareMaxOpacity={0.28}
                disabled={editingLatar}
              >
                <article className="neu-card flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3 border-b border-[#c4d0c9]/70 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                      <Landmark className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-serif text-xl font-bold tracking-tight sm:text-2xl">
                      <SplitText text="Latar Belakang Pendirian" variant="dark" />
                    </h2>
                  </div>
                {adminToken && !editingLatar && (
                  <InlineEditButton
                    onClick={() => {
                      setDraftLatarJudul(settings.latarBelakang.judul);
                      setDraftLatarParagraf(settings.latarBelakang.paragraf);
                      setEditingLatar(true);
                    }}
                  />
                )}
              </div>

              {!editingLatar ? (
                <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              ) : (
                <form onSubmit={handleSaveLatar} className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#063A29]">Judul Halaman</label>
                    <input
                      type="text"
                      required
                      value={draftLatarJudul}
                      onChange={(e) => setDraftLatarJudul(e.target.value)}
                      className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#063A29]">
                      Paragraf Latar Belakang
                    </label>
                    <textarea
                      rows={8}
                      required
                      value={draftLatarParagraf}
                      onChange={(e) => setDraftLatarParagraf(e.target.value)}
                      className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingLatar(false)}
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
                      <span>Simpan</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="mt-6 flex justify-end border-t border-[#c4d0c9]/70 pt-4">
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                onClick={() => onNavigateTab('profil-visi-misi')}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#084B36] hover:text-[#0B5D43]"
              >
                <span>Lanjut ke Visi dan Misi</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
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
                  <div className="neu-card group relative flex h-full min-h-[280px] flex-col justify-end overflow-hidden">
                    <img
                      src={settings.latarBelakang.fotoUrl || HERO_PESANTREN_PATH}
                      alt="Kompleks Pondok Pesantren Salaf Al Maliki"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = HERO_PESANTREN_PATH;
                      }}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <InlinePhotoBadge
                      currentUrl={settings.latarBelakang.fotoUrl}
                      label="Foto Latar Belakang"
                      adminToken={adminToken}
                      positionClass="top-3 right-3"
                      onSaveUrl={(url) =>
                        onSaveSettings({
                          latarBelakang: { ...settings.latarBelakang, fotoUrl: url },
                        })
                      }
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#03261B]/95 via-[#063A29]/45 to-transparent"
                    />
                    <div className="relative z-10 space-y-1.5 p-6 text-white">
                      <p className="text-xs font-semibold tracking-wider uppercase text-emerald-200">
                        Jenggot · Pekalongan Selatan
                      </p>
                      <p className="font-display text-lg font-semibold">
                        Harmoni Tradisi Salaf & Pendidikan Kesetaraan
                      </p>
                    </div>
                  </div>
                </MagneticTiltCard>
              </ParallaxLayer>
            </CascadeCard>
          </div>
        </EmeraldSectionPanel>
      </div>
    );
  }

  // 3. VISI DAN MISI
  if (mode === 'profil-visi-misi') {
    const misiItems = settings.misiPondok
      .split('\n')
      .map((m) => m.trim())
      .filter(Boolean);

    return (
      <div className="space-y-8 sm:space-y-12">
        <EmeraldSectionPanel step={0}>
          <CascadeCard step={0}>
            <header className="neu-card space-y-2 p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                Profil Pondok Pesantren
              </p>
              <h1
                className="font-serif text-balance font-bold tracking-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
              >
                <SplitText text="Visi dan Misi Pondok Pesantren Salaf Al Maliki" variant="dark" />
              </h1>
              <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
                Arah cita-cita pendidikan serta langkah strategis pembinaan keilmuan dan akhlak santri.
              </p>
            </header>
          </CascadeCard>
        </EmeraldSectionPanel>

        <EmeraldSectionPanel step={1}>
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
                <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl font-bold tracking-tight">
                  <SplitText text="Visi & Misi Lembaga" variant="dark" />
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
                  {misiItems.map((misi, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D43]" aria-hidden="true" />
                      <span>{misi}</span>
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
      </div>
    );
  }

  // 4. BADAN OTONOM: LAJNAH BAHTSUL MASAIL (LBM)
  const agendaList = settings.lbmContent.agenda
    .split('\n')
    .map((a) => a.trim())
    .filter(Boolean);

  return (
    <div className="space-y-8 sm:space-y-12">
      <EmeraldSectionPanel step={0}>
        <CascadeCard step={0}>
          <header className="neu-card space-y-2 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
              Badan Otonom Pesantren
            </p>
            <h1
              className="font-serif text-balance font-bold tracking-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
            >
              <SplitText text={settings.lbmContent.judul} variant="dark" />
            </h1>
            <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
              Wadah musyawarah ilmiah santri dalam mengkaji hukum fiqih klasik dan problematika umat kontemporer.
            </p>
          </header>
        </CascadeCard>
      </EmeraldSectionPanel>

      <EmeraldSectionPanel step={1}>
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <CascadeCard step={0} className="lg:col-span-7">
            <MagneticTiltCard
              className="h-full"
              radiusClass="rounded-2xl"
              maxAngle={3}
              scale={1.008}
              glareMaxOpacity={0.28}
              disabled={editingLbm}
            >
              <article className="neu-card flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3 border-b border-[#c4d0c9]/70 pb-4">
                <div className="flex items-center gap-3">
                  <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                    <Scale className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-xl font-bold tracking-tight sm:text-2xl">
                    <SplitText text="Tujuan & Agenda Musyawarah LBM" variant="dark" />
                  </h2>
                </div>
              {adminToken && !editingLbm && (
                <InlineEditButton
                  onClick={() => {
                    setDraftLbmJudul(settings.lbmContent.judul);
                    setDraftLbmTujuan(settings.lbmContent.tujuan);
                    setDraftLbmAgenda(settings.lbmContent.agenda);
                    setEditingLbm(true);
                  }}
                />
              )}
            </div>

            {!editingLbm ? (
              <div className="space-y-5">
                <div className="neu-surface-inset rounded-2xl p-5">
                  <p className="text-xs font-bold tracking-wider uppercase text-[#0B5D43]">
                    Tujuan Lajnah Bahtsul Masail
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {settings.lbmContent.tujuan}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#0B5D43]">
                    Agenda Kegiatan Musyawarah
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {agendaList.map((ag, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D43]" />
                        <span>{ag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveLbm} className="space-y-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#063A29]">Judul Lembaga</label>
                  <input
                    type="text"
                    required
                    value={draftLbmJudul}
                    onChange={(e) => setDraftLbmJudul(e.target.value)}
                    className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#063A29]">Tujuan LBM</label>
                  <textarea
                    rows={4}
                    required
                    value={draftLbmTujuan}
                    onChange={(e) => setDraftLbmTujuan(e.target.value)}
                    className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#063A29]">
                    Agenda Musyawarah (1 poin per baris)
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={draftLbmAgenda}
                    onChange={(e) => setDraftLbmAgenda(e.target.value)}
                    className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingLbm(false)}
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
                    <span>Simpan</span>
                  </button>
                </div>
              </form>
            )}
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
                <div className="neu-card group relative flex h-full min-h-[280px] flex-col justify-end overflow-hidden">
                  <img
                    src={settings.lbmContent.fotoUrl || BAHTSUL_MASAIL_PATH}
                    alt="Forum Lajnah Bahtsul Masail Pondok Pesantren Salaf Al Maliki"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = BAHTSUL_MASAIL_PATH;
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <InlinePhotoBadge
                    currentUrl={settings.lbmContent.fotoUrl}
                    label="Foto Utama LBM"
                    adminToken={adminToken}
                    positionClass="top-3 right-3"
                    onSaveUrl={(url) =>
                      onSaveSettings({ lbmContent: { ...settings.lbmContent, fotoUrl: url } })
                    }
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#03261B]/95 via-[#063A29]/45 to-transparent"
                  />
                  <div className="relative z-10 space-y-1.5 p-6 text-white">
                    <p className="text-xs font-semibold tracking-wider uppercase text-emerald-200">
                      Tradisi Intelektual Salaf
                    </p>
                    <p className="font-display text-lg font-semibold">
                      Musyawarah Kitab Kuning & Istinbath Hukum
                    </p>
                  </div>
                </div>
              </MagneticTiltCard>
            </ParallaxLayer>
          </CascadeCard>
        </div>
      </EmeraldSectionPanel>

      <ActivityGalleryBlock
        sectionStep={2}
        title="Galeri Foto Kegiatan Lajnah Bahtsul Masail"
        subtitle="Dokumentasi musyawarah sughro, kubro, dan kajian kitab kuning santri Al Maliki."
        items={settings.lbmContent.galeriItems}
        defaultPhotoUrl={BAHTSUL_MASAIL_PATH}
        adminToken={adminToken}
        onUpdateItems={(nextItems) =>
          onSaveSettings({ lbmContent: { ...settings.lbmContent, galeriItems: nextItems } })
        }
      />
    </div>
  );
}

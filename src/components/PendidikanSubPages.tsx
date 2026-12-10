import { useState, type FormEvent } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  GraduationCap,
  Home,
  Loader2,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  ASRAMA_MUHADATSAH_PATH,
  BAHTSUL_MASAIL_PATH,
  KITAB_STUDY_PATH,
  PKBM_CLASS_PATH,
  QURAN_MUROTIL_PATH,
} from '../data/pesantrenData';
import type {
  KurikulumPelajaran,
  PortalSettings,
  ProgramUnggulanAsrama,
} from '../types/portal';
import { AnimatePresence, motion } from 'motion/react';
import { ActivityGalleryBlock } from './ActivityGalleryBlock';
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

interface PendidikanSubPagesProps {
  mode:
    | 'pendidikan-tsanawiyah'
    | 'pendidikan-aliyah'
    | 'pendidikan-pkbm'
    | 'pendidikan-murotil'
    | 'pendidikan-keasramaan';
  badgeContext?: 'Bidang Pendidikan' | 'Badan Otonom Pesantren';
  settings: PortalSettings;
  adminToken: string | null;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}

export function PendidikanSubPages({
  mode,
  badgeContext = 'Bidang Pendidikan',
  settings,
  adminToken,
  onSaveSettings,
}: PendidikanSubPagesProps) {
  if (mode === 'pendidikan-tsanawiyah' || mode === 'pendidikan-aliyah') {
    return (
      <MadrasahJenjangView
        key={mode}
        jenjang={mode === 'pendidikan-tsanawiyah' ? 'tsanawiyah' : 'aliyah'}
        settings={settings}
        adminToken={adminToken}
        onSaveSettings={onSaveSettings}
      />
    );
  }

  if (mode === 'pendidikan-pkbm') {
    return (
      <PkbmView
        badgeContext={badgeContext}
        settings={settings}
        adminToken={adminToken}
        onSaveSettings={onSaveSettings}
      />
    );
  }

  if (mode === 'pendidikan-murotil') {
    return (
      <MurotilView
        badgeContext={badgeContext}
        settings={settings}
        adminToken={adminToken}
        onSaveSettings={onSaveSettings}
      />
    );
  }

  return (
    <KeasramaanView
      settings={settings}
      adminToken={adminToken}
      onSaveSettings={onSaveSettings}
    />
  );
}

/* ============================================================================
 * 1. MADRASAH DINIYAH: TSANAWIYAH & ALIYAH (Profil, Fokus, Tabel Kurikulum)
 * ========================================================================== */
function MadrasahJenjangView({
  jenjang,
  settings,
  adminToken,
  onSaveSettings,
}: {
  jenjang: 'tsanawiyah' | 'aliyah';
  settings: PortalSettings;
  adminToken: string | null;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}) {
  const isTsanawiyah = jenjang === 'tsanawiyah';
  const content = isTsanawiyah ? settings.madrasahTsanawiyah : settings.madrasahAliyah;
  const kelasList = isTsanawiyah
    ? ['1 Tsanawiyah', '2 Tsanawiyah', '3 Tsanawiyah']
    : ['1 Aliyah', '2 Aliyah', '3 Aliyah'];

  const [selectedKelas, setSelectedKelas] = useState<string>('ALL');
  const [editingInfo, setEditingInfo] = useState(false);
  const [draftArtikel, setDraftArtikel] = useState(content.artikelProfil);
  const [draftFokus, setDraftFokus] = useState(content.fokusPembelajaran);

  // Kurikulum Row Editor
  const [editingRowId, setEditingRowId] = useState<string | 'new' | null>(null);
  const [rowKelas, setRowKelas] = useState(kelasList[0]);
  const [rowMapel, setRowMapel] = useState('');
  const [rowKitab, setRowKitab] = useState('');
  const [rowJam, setRowJam] = useState('4 Jam');
  const [saving, setSaving] = useState(false);

  const saveContent = async (next: typeof content) => {
    if (isTsanawiyah) {
      await onSaveSettings({ madrasahTsanawiyah: next });
    } else {
      await onSaveSettings({ madrasahAliyah: next });
    }
  };

  const handleSaveInfo = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveContent({
        ...content,
        artikelProfil: draftArtikel.trim(),
        fokusPembelajaran: draftFokus.trim(),
      });
      setEditingInfo(false);
    } finally {
      setSaving(false);
    }
  };

  const openAddRow = () => {
    setEditingRowId('new');
    setRowKelas(selectedKelas === 'ALL' ? kelasList[0] : selectedKelas);
    setRowMapel('');
    setRowKitab('');
    setRowJam('4 Jam');
  };

  const openEditRow = (row: KurikulumPelajaran) => {
    setEditingRowId(row.id);
    setRowKelas(row.kelas);
    setRowMapel(row.mataPelajaran);
    setRowKitab(row.kitab);
    setRowJam(row.jamPerMinggu);
  };

  const handleSaveRow = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: KurikulumPelajaran = {
        id: editingRowId === 'new' ? `kur-${Date.now()}` : String(editingRowId),
        kelas: rowKelas,
        mataPelajaran: rowMapel.trim(),
        kitab: rowKitab.trim(),
        jamPerMinggu: rowJam.trim() || '3 Jam',
      };
      const nextKurikulum =
        editingRowId === 'new'
          ? [...content.kurikulum, payload]
          : content.kurikulum.map((r) => (r.id === editingRowId ? payload : r));

      await saveContent({ ...content, kurikulum: nextKurikulum });
      setEditingRowId(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRow = async (id: string) => {
    const nextKurikulum = content.kurikulum.filter((r) => r.id !== id);
    await saveContent({ ...content, kurikulum: nextKurikulum });
  };

  const filteredKurikulum =
    selectedKelas === 'ALL'
      ? content.kurikulum
      : content.kurikulum.filter((r) => r.kelas === selectedKelas);

  const artikelParagraphs = content.artikelProfil
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const fokusPoints = content.fokusPembelajaran
    .split('\n')
    .map((f) => f.trim())
    .filter(Boolean);

  const fallbackPhoto = isTsanawiyah ? KITAB_STUDY_PATH : BAHTSUL_MASAIL_PATH;

  return (
    <div className="space-y-8 sm:space-y-12">
      <EmeraldSectionPanel step={0}>
        <CascadeCard step={0}>
          <header className="neu-card space-y-2 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
              Bidang Pendidikan <span aria-hidden="true">·</span> Madrasah Diniyah
            </p>
            <h1
              className="font-serif text-balance font-bold tracking-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
            >
              <SplitText
                text={`Madrasah Diniyah Tingkat ${isTsanawiyah ? 'Tsanawiyah' : 'Aliyah'}`}
                variant="dark"
              />
            </h1>
            <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
              {isTsanawiyah
                ? 'Jenjang pendidikan salafiyah 3 tahun (Kelas 1, 2, 3 Tsanawiyah) untuk penguatan ilmu alat dan fiqih ibadah.'
                : 'Jenjang pendidikan lanjutan 3 tahun (Kelas 1, 2, 3 Aliyah) untuk pendalaman kitab kuning, Ushul Fiqih, Tafsir, dan Bahtsul Masail.'}
            </p>
          </header>
        </CascadeCard>
      </EmeraldSectionPanel>

      {/* Artikel Profil & Fokus Pembelajaran + Foto */}
      <EmeraldSectionPanel step={1}>
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <CascadeCard step={0} className="lg:col-span-7">
            <MagneticTiltCard
              className="h-full"
              radiusClass="rounded-2xl"
              maxAngle={3}
              scale={1.008}
              glareMaxOpacity={0.28}
              disabled={editingInfo}
            >
              <article className="neu-card flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 border-b border-[#c4d0c9]/70 pb-4">
                <div className="flex items-center gap-3">
                  <AmbientFloat delay={0.2} duration={4.5}>
                    <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </AmbientFloat>
                  <h2 className="font-serif text-xl font-bold tracking-tight sm:text-2xl">
                    <SplitText text="Profil & Fokus Pembelajaran" variant="dark" />
                  </h2>
                </div>
              {adminToken && !editingInfo && (
                <InlineEditButton
                  onClick={() => {
                    setDraftArtikel(content.artikelProfil);
                    setDraftFokus(content.fokusPembelajaran);
                    setEditingInfo(true);
                  }}
                />
              )}
            </div>

            {!editingInfo ? (
              <div className="space-y-5">
                <div className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {artikelParagraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="neu-surface-inset rounded-2xl p-5">
                  <p className="text-xs font-bold tracking-wider uppercase text-[#0B5D43]">
                    Fokus Pembelajaran Tingkat {isTsanawiyah ? 'Tsanawiyah' : 'Aliyah'}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {fokusPoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D43]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveInfo} className="space-y-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#063A29]">
                    Artikel Profil (pisahkan paragraf dengan baris kosong)
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={draftArtikel}
                    onChange={(e) => setDraftArtikel(e.target.value)}
                    className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#063A29]">
                    Fokus Pembelajaran (1 poin per baris)
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={draftFokus}
                    onChange={(e) => setDraftFokus(e.target.value)}
                    className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingInfo(false)}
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
                    <span>Simpan Profil</span>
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
                    src={content.fotoUrl || fallbackPhoto}
                    alt={`Kegiatan Madrasah Diniyah ${isTsanawiyah ? 'Tsanawiyah' : 'Aliyah'}`}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = fallbackPhoto;
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <InlinePhotoBadge
                    currentUrl={content.fotoUrl}
                    label={`Foto ${isTsanawiyah ? 'Tsanawiyah' : 'Aliyah'}`}
                    adminToken={adminToken}
                    positionClass="top-3 right-3"
                    onSaveUrl={(url) => saveContent({ ...content, fotoUrl: url })}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#03261B]/95 via-[#063A29]/45 to-transparent"
                  />
                  <div className="relative z-10 space-y-1.5 p-6 text-white">
                    <p className="text-xs font-semibold tracking-wider uppercase text-emerald-200">
                      {kelasList.join(' · ')}
                    </p>
                    <p className="font-display text-lg font-semibold">
                      Sistem Klasikal & Musyawarah Kitab
                    </p>
                  </div>
                </div>
              </MagneticTiltCard>
            </ParallaxLayer>
          </CascadeCard>
        </div>
      </EmeraldSectionPanel>

      {/* Tabel Kurikulum Pelajaran per Kelas */}
      <EmeraldSectionPanel step={2}>
        <CascadeCard step={0}>
          <div className="neu-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#c4d0c9]/70 pb-5 lg:flex-row lg:items-end">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
              Struktur Kurikulum
            </p>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-[#063A29]">
              Tabel Kurikulum Pelajaran per Kelas ({kelasList.join(', ')})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Filter Kelas Kurikulum"
              className="neu-surface-inset flex flex-wrap gap-1.5 rounded-2xl p-1.5"
            >
              <motion.button
                type="button"
                role="tab"
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                aria-selected={selectedKelas === 'ALL'}
                onClick={() => setSelectedKelas('ALL')}
                className={`relative whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  selectedKelas === 'ALL' ? 'text-white' : 'text-[#084B36] hover:text-[#063A29]'
                }`}
              >
                {selectedKelas === 'ALL' && (
                  <motion.span
                    layoutId={`kurikulum-tab-pill-${jenjang}`}
                    transition={FIGMA_SPRING}
                    className="btn-emerald-3d pointer-events-none absolute inset-0 rounded-xl"
                  />
                )}
                <span className="relative z-10">Semua Kelas</span>
              </motion.button>
              {kelasList.map((kls) => (
                <motion.button
                  key={kls}
                  type="button"
                  role="tab"
                  whileTap={{ scale: 0.96 }}
                  transition={FIGMA_SPRING}
                  aria-selected={selectedKelas === kls}
                  onClick={() => setSelectedKelas(kls)}
                  className={`relative whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    selectedKelas === kls ? 'text-white' : 'text-[#084B36] hover:text-[#063A29]'
                  }`}
                >
                  {selectedKelas === kls && (
                    <motion.span
                      layoutId={`kurikulum-tab-pill-${jenjang}`}
                      transition={FIGMA_SPRING}
                      className="btn-emerald-3d pointer-events-none absolute inset-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{kls}</span>
                </motion.button>
              ))}
            </div>

            {adminToken && (
              <motion.button
                type="button"
                data-motion-btn="true"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                onClick={openAddRow}
                className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Pelajaran</span>
              </motion.button>
            )}
          </div>
        </div>

        {/* Form Tambah / Edit Baris Kurikulum */}
        {adminToken && editingRowId && (
          <form
            onSubmit={handleSaveRow}
            className="neu-surface-inset mt-5 space-y-4 rounded-2xl p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#063A29]">
                {editingRowId === 'new' ? 'Tambah Mata Pelajaran Baru' : 'Edit Mata Pelajaran'}
              </span>
              <button
                type="button"
                onClick={() => setEditingRowId(null)}
                className="text-slate-600 hover:text-[#063A29]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#063A29]">Kelas</label>
                <select
                  value={rowKelas}
                  onChange={(e) => setRowKelas(e.target.value)}
                  className="neu-input w-full px-3 py-2 text-xs text-slate-800"
                >
                  {kelasList.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#063A29]">Mata Pelajaran</label>
                <input
                  type="text"
                  required
                  value={rowMapel}
                  onChange={(e) => setRowMapel(e.target.value)}
                  placeholder="Contoh: Nahwu Lanjut"
                  className="neu-input w-full px-3 py-2 text-xs text-slate-800"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#063A29]">Kitab Rujukan</label>
                <input
                  type="text"
                  required
                  value={rowKitab}
                  onChange={(e) => setRowKitab(e.target.value)}
                  placeholder="Contoh: Alfiyah Ibnu Malik"
                  className="neu-input w-full px-3 py-2 text-xs text-slate-800"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#063A29]">Jam / Minggu</label>
                <input
                  type="text"
                  required
                  value={rowJam}
                  onChange={(e) => setRowJam(e.target.value)}
                  placeholder="4 Jam"
                  className="neu-input w-full px-3 py-2 text-xs text-slate-800"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingRowId(null)}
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
                <span>Simpan Baris</span>
              </button>
            </div>
          </form>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedKelas}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={FIGMA_SPRING}
            className="neu-surface-inset mt-6 overflow-x-auto rounded-2xl p-2 sm:p-4"
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#c4d0c9] text-xs font-bold tracking-wider uppercase text-[#063A29]">
                  <th className="px-4 py-3">Kelas</th>
                  <th className="px-4 py-3">Mata Pelajaran</th>
                  <th className="px-4 py-3">Kitab Kuning / Rujukan</th>
                  <th className="px-4 py-3">Alokasi</th>
                  {adminToken && <th className="px-4 py-3 text-right">Aksi Admin</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c4d0c9]/60">
                {filteredKurikulum.map((row) => (
                  <tr key={row.id} className="hover:bg-white/40">
                    <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#0B5D43] tabular-nums">
                      {row.kelas}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#063A29]">{row.mataPelajaran}</td>
                    <td className="px-4 py-3.5 text-slate-700">{row.kitab}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-700 tabular-nums">
                      {row.jamPerMinggu}
                    </td>
                    {adminToken && (
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditRow(row)}
                            className="btn-neu-3d inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px]"
                          >
                            <Pencil className="h-3 w-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteRow(row.id)}
                            aria-label={`Hapus ${row.mataPelajaran}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
                {filteredKurikulum.length === 0 && (
                  <tr>
                    <td colSpan={adminToken ? 5 : 4} className="px-4 py-6 text-center text-xs text-slate-600">
                      Belum ada data pelajaran pada kelas ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </motion.div>
        </AnimatePresence>
          </div>
        </CascadeCard>
      </EmeraldSectionPanel>
    </div>
  );
}

/* ============================================================================
 * 2. PKBM (KEJAR PAKET): Tujuan, Jadwal Belajar, Daftar Pelajaran & Galeri
 * ========================================================================== */
function PkbmView({
  badgeContext,
  settings,
  adminToken,
  onSaveSettings,
}: {
  badgeContext: string;
  settings: PortalSettings;
  adminToken: string | null;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}) {
  const pkbm = settings.pkbmContent;
  const [editing, setEditing] = useState(false);
  const [draftTujuan, setDraftTujuan] = useState(pkbm.tujuan);
  const [draftJadwal, setDraftJadwal] = useState(pkbm.jadwalBelajar);
  const [draftPelajaran, setDraftPelajaran] = useState(pkbm.daftarPelajaran);
  const [saving, setSaving] = useState(false);

  const jadwalLines = pkbm.jadwalBelajar.split('\n').map((l) => l.trim()).filter(Boolean);
  const pelajaranLines = pkbm.daftarPelajaran.split('\n').map((l) => l.trim()).filter(Boolean);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({
        pkbmContent: {
          ...pkbm,
          tujuan: draftTujuan.trim(),
          jadwalBelajar: draftJadwal.trim(),
          daftarPelajaran: draftPelajaran.trim(),
        },
      });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      <EmeraldSectionPanel step={0}>
        <CascadeCard step={0}>
          <header className="neu-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                {badgeContext} <span aria-hidden="true">·</span> Pendidikan Kesetaraan Resmi
              </p>
              <h1
                className="font-serif text-balance font-bold tracking-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
              >
                <SplitText
                  text="PKBM (Kejar Paket A, B & C) Pondok Pesantren Salaf Al Maliki"
                  variant="dark"
                />
              </h1>
              <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
                Program pendidikan kesetaraan nasional yang selaras dengan jadwal pengajian salaf santri mukim.
              </p>
            </div>

            {adminToken && !editing && (
              <InlineEditButton
                label="Edit Konten PKBM"
                onClick={() => {
                  setDraftTujuan(pkbm.tujuan);
                  setDraftJadwal(pkbm.jadwalBelajar);
                  setDraftPelajaran(pkbm.daftarPelajaran);
                  setEditing(true);
                }}
              />
            )}
          </header>
        </CascadeCard>
      </EmeraldSectionPanel>

      {editing ? (
        <EmeraldSectionPanel step={1}>
          <CascadeCard step={0}>
            <form onSubmit={handleSave} className="neu-card space-y-4 p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
            <span className="font-display text-lg font-bold text-[#063A29]">
              Edit Tujuan, Jadwal Belajar & Daftar Pelajaran PKBM
            </span>
            <button type="button" onClick={() => setEditing(false)} className="text-slate-600">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#063A29]">Tujuan PKBM</label>
            <textarea
              rows={3}
              required
              value={draftTujuan}
              onChange={(e) => setDraftTujuan(e.target.value)}
              className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">
                Jadwal Belajar (1 baris per sesi)
              </label>
              <textarea
                rows={5}
                required
                value={draftJadwal}
                onChange={(e) => setDraftJadwal(e.target.value)}
                className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">
                Daftar Pelajaran (1 pelajaran per baris)
              </label>
              <textarea
                rows={5}
                required
                value={draftPelajaran}
                onChange={(e) => setDraftPelajaran(e.target.value)}
                className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(false)} className="btn-neu-3d rounded-xl px-3.5 py-2 text-xs">
              Batal
            </button>
            <button type="submit" disabled={saving} className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold">
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
              <span>Simpan Perubahan</span>
            </button>
          </div>
            </form>
          </CascadeCard>
        </EmeraldSectionPanel>
      ) : (
        <EmeraldSectionPanel step={1}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CascadeCard step={0} className="lg:col-span-5">
              <MagneticTiltCard
                className="h-full"
                radiusClass="rounded-2xl"
                maxAngle={3.5}
                scale={1.01}
                glareMaxOpacity={0.28}
              >
                <article className="neu-card h-full space-y-4 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <AmbientFloat delay={0.2} duration={4.5}>
                      <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                        <BookOpen className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </AmbientFloat>
                    <h2 className="font-serif text-xl font-bold tracking-tight">
                      <SplitText text="Tujuan PKBM" variant="dark" />
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base">{pkbm.tujuan}</p>
                </article>
              </MagneticTiltCard>
            </CascadeCard>

            <CascadeCard step={1} className="lg:col-span-7">
              <MagneticTiltCard
                className="h-full"
                radiusClass="rounded-2xl"
                maxAngle={3}
                scale={1.008}
                glareMaxOpacity={0.28}
              >
                <article className="neu-card h-full space-y-4 p-6 sm:p-8">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="neu-surface-inset rounded-2xl p-5">
                      <div className="flex items-center gap-2 text-[#0B5D43]">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        <h2 className="font-serif text-base font-bold tracking-tight text-[#063A29]">Jadwal Belajar</h2>
                      </div>
                      <ul className="mt-3 space-y-2.5">
                        {jadwalLines.map((line, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B5D43]" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="neu-surface-inset rounded-2xl p-5">
                      <div className="flex items-center gap-2 text-[#0B5D43]">
                        <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                        <h2 className="font-serif text-base font-bold tracking-tight text-[#063A29]">Daftar Pelajaran</h2>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {pelajaranLines.map((mapel, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                            <span className="font-mono font-bold text-[#0B5D43] tabular-nums">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <span>{mapel}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </MagneticTiltCard>
            </CascadeCard>
          </div>
        </EmeraldSectionPanel>
      )}

      <ActivityGalleryBlock
        sectionStep={2}
        title="Galeri Foto Kegiatan Santri PKBM"
        subtitle="Dokumentasi pembelajaran tatap muka, literasi digital, dan asesmen kesetaraan santri."
        items={pkbm.galeriItems}
        defaultPhotoUrl={PKBM_CLASS_PATH}
        adminToken={adminToken}
        onUpdateItems={(nextItems) =>
          onSaveSettings({ pkbmContent: { ...pkbm, galeriItems: nextItems } })
        }
      />
    </div>
  );
}

/* ============================================================================
 * 3. MUROTILIL QUR'AN: Tujuan Program, Metode & Galeri Foto Kegiatan Santri
 * ========================================================================== */
function MurotilView({
  badgeContext,
  settings,
  adminToken,
  onSaveSettings,
}: {
  badgeContext: string;
  settings: PortalSettings;
  adminToken: string | null;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}) {
  const murotil = settings.murotilContent;
  const [editing, setEditing] = useState(false);
  const [draftTujuan, setDraftTujuan] = useState(murotil.tujuan);
  const [draftMetode, setDraftMetode] = useState(murotil.metodeProgram);
  const [saving, setSaving] = useState(false);

  const metodeLines = murotil.metodeProgram.split('\n').map((l) => l.trim()).filter(Boolean);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({
        murotilContent: {
          ...murotil,
          tujuan: draftTujuan.trim(),
          metodeProgram: draftMetode.trim(),
        },
      });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      <EmeraldSectionPanel step={0}>
        <CascadeCard step={0}>
          <header className="neu-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                {badgeContext} <span aria-hidden="true">·</span> Pembinaan Al-Qur’an Bersanad
              </p>
              <h1
                className="font-serif text-balance font-bold tracking-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
              >
                <SplitText
                  text="Program Murotilil Qur’an Pondok Pesantren Salaf Al Maliki"
                  variant="dark"
                />
              </h1>
              <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
                Pembinaan kefashihan bacaan Al-Qur’an bertajwid melalui talaqqi dan musyafahah harian bersama asatidz.
              </p>
            </div>

            {adminToken && !editing && (
              <InlineEditButton
                label="Edit Konten Murotil"
                onClick={() => {
                  setDraftTujuan(murotil.tujuan);
                  setDraftMetode(murotil.metodeProgram);
                  setEditing(true);
                }}
              />
            )}
          </header>
        </CascadeCard>
      </EmeraldSectionPanel>

      {editing ? (
        <EmeraldSectionPanel step={1}>
          <CascadeCard step={0}>
            <form onSubmit={handleSave} className="neu-card space-y-4 p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
            <span className="font-display text-lg font-bold text-[#063A29]">
              Edit Tujuan & Metode Program Murotilil Qur’an
            </span>
            <button type="button" onClick={() => setEditing(false)} className="text-slate-600">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#063A29]">Tujuan Program Murotil</label>
            <textarea
              rows={4}
              required
              value={draftTujuan}
              onChange={(e) => setDraftTujuan(e.target.value)}
              className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#063A29]">
              Metode & Capaian Program (1 poin per baris)
            </label>
            <textarea
              rows={4}
              required
              value={draftMetode}
              onChange={(e) => setDraftMetode(e.target.value)}
              className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(false)} className="btn-neu-3d rounded-xl px-3.5 py-2 text-xs">
              Batal
            </button>
            <button type="submit" disabled={saving} className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold">
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
              <span>Simpan Perubahan</span>
            </button>
          </div>
            </form>
          </CascadeCard>
        </EmeraldSectionPanel>
      ) : (
        <EmeraldSectionPanel step={1}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CascadeCard step={0} className="lg:col-span-6">
              <MagneticTiltCard
                className="h-full"
                radiusClass="rounded-2xl"
                maxAngle={3.5}
                scale={1.01}
                glareMaxOpacity={0.28}
              >
                <article className="neu-card h-full space-y-4 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <AmbientFloat delay={0.2} duration={4.5}>
                      <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                        <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </AmbientFloat>
                    <h2 className="font-serif text-xl font-bold tracking-tight">
                      <SplitText text="Tujuan Program Murotil" variant="dark" />
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base">{murotil.tujuan}</p>
                </article>
              </MagneticTiltCard>
            </CascadeCard>

            <CascadeCard step={1} className="lg:col-span-6">
              <MagneticTiltCard
                className="h-full"
                radiusClass="rounded-2xl"
                maxAngle={3.5}
                scale={1.01}
                glareMaxOpacity={0.28}
              >
                <article className="neu-card h-full space-y-4 p-6 sm:p-8">
                  <h2 className="font-serif text-xl font-bold tracking-tight">
                    <SplitText text="Metode Pelaksanaan & Tahapan" variant="dark" />
                  </h2>
                  <ul className="space-y-3">
                    {metodeLines.map((line, idx) => (
                      <li
                        key={idx}
                        className="neu-surface-inset flex items-start gap-3 rounded-2xl p-4 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D43]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </MagneticTiltCard>
            </CascadeCard>
          </div>
        </EmeraldSectionPanel>
      )}

      <ActivityGalleryBlock
        sectionStep={2}
        title="Galeri Foto Kegiatan Santri Murotilil Qur’an"
        subtitle="Dokumentasi halaqoh tahsin, setoran murottal, dan ujian tasmi’ Al-Qur’an santri."
        items={murotil.galeriItems}
        defaultPhotoUrl={QURAN_MUROTIL_PATH}
        adminToken={adminToken}
        onUpdateItems={(nextItems) =>
          onSaveSettings({ murotilContent: { ...murotil, galeriItems: nextItems } })
        }
      />
    </div>
  );
}

/* ============================================================================
 * 4. KEASRAMAAN: Tujuan Organisasi, Kegiatan Harian, Program Unggulan & Galeri
 * ========================================================================== */
function KeasramaanView({
  settings,
  adminToken,
  onSaveSettings,
}: {
  settings: PortalSettings;
  adminToken: string | null;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}) {
  const asrama = settings.keasramaanContent;
  const [editingMain, setEditingMain] = useState(false);
  const [draftTujuan, setDraftTujuan] = useState(asrama.tujuanOrganisasi);
  const [draftHarian, setDraftHarian] = useState(asrama.kegiatanHarian);

  // Program Unggulan editor
  const [editingProgId, setEditingProgId] = useState<string | 'new' | null>(null);
  const [progJudul, setProgJudul] = useState('');
  const [progWaktu, setProgWaktu] = useState('');
  const [progDesk, setProgDesk] = useState('');

  const [saving, setSaving] = useState(false);

  const harianLines = asrama.kegiatanHarian.split('\n').map((l) => l.trim()).filter(Boolean);

  const handleSaveMain = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({
        keasramaanContent: {
          ...asrama,
          tujuanOrganisasi: draftTujuan.trim(),
          kegiatanHarian: draftHarian.trim(),
        },
      });
      setEditingMain(false);
    } finally {
      setSaving(false);
    }
  };

  const openNewProg = () => {
    setEditingProgId('new');
    setProgJudul('');
    setProgWaktu('Setiap Hari');
    setProgDesk('');
  };

  const openEditProg = (prog: ProgramUnggulanAsrama) => {
    setEditingProgId(prog.id);
    setProgJudul(prog.judul);
    setProgWaktu(prog.waktu);
    setProgDesk(prog.deskripsi);
  };

  const handleSaveProg = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: ProgramUnggulanAsrama = {
        id: editingProgId === 'new' ? `prog-${Date.now()}` : String(editingProgId),
        judul: progJudul.trim(),
        waktu: progWaktu.trim(),
        deskripsi: progDesk.trim(),
      };
      const nextProgs =
        editingProgId === 'new'
          ? [...asrama.programUnggulan, payload]
          : asrama.programUnggulan.map((p) => (p.id === editingProgId ? payload : p));
      await onSaveSettings({
        keasramaanContent: { ...asrama, programUnggulan: nextProgs },
      });
      setEditingProgId(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProg = async (id: string) => {
    const nextProgs = asrama.programUnggulan.filter((p) => p.id !== id);
    await onSaveSettings({
      keasramaanContent: { ...asrama, programUnggulan: nextProgs },
    });
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      <EmeraldSectionPanel step={0}>
        <CascadeCard step={0}>
          <header className="neu-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                Bidang Pendidikan <span aria-hidden="true">·</span> Pembinaan Santri Mukim
              </p>
              <h1
                className="font-serif text-balance font-bold tracking-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
              >
                <SplitText text="Keasramaan Pondok Pesantren Salaf Al Maliki" variant="dark" />
              </h1>
              <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
                Pembinaan kedisiplinan ibadah berjamaah, kebahasaan, dan tata kehidupan harian santri di asrama.
              </p>
            </div>

            {adminToken && !editingMain && (
              <InlineEditButton
                label="Edit Tujuan & Jadwal"
                onClick={() => {
                  setDraftTujuan(asrama.tujuanOrganisasi);
                  setDraftHarian(asrama.kegiatanHarian);
                  setEditingMain(true);
                }}
              />
            )}
          </header>
        </CascadeCard>
      </EmeraldSectionPanel>

      {editingMain ? (
        <EmeraldSectionPanel step={1}>
          <CascadeCard step={0}>
            <form onSubmit={handleSaveMain} className="neu-card space-y-4 p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
            <span className="font-display text-lg font-bold text-[#063A29]">
              Edit Tujuan Organisasi & Kegiatan Harian Asrama
            </span>
            <button type="button" onClick={() => setEditingMain(false)} className="text-slate-600">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#063A29]">Tujuan Organisasi Asrama</label>
            <textarea
              rows={3}
              required
              value={draftTujuan}
              onChange={(e) => setDraftTujuan(e.target.value)}
              className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#063A29]">
              Kegiatan Harian Asrama (1 jadwal per baris)
            </label>
            <textarea
              rows={6}
              required
              value={draftHarian}
              onChange={(e) => setDraftHarian(e.target.value)}
              className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditingMain(false)} className="btn-neu-3d rounded-xl px-3.5 py-2 text-xs">
              Batal
            </button>
            <button type="submit" disabled={saving} className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold">
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
              <span>Simpan Perubahan</span>
            </button>
          </div>
            </form>
          </CascadeCard>
        </EmeraldSectionPanel>
      ) : (
        <EmeraldSectionPanel step={1}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CascadeCard step={0} className="lg:col-span-5">
              <MagneticTiltCard
                className="h-full"
                radiusClass="rounded-2xl"
                maxAngle={3.5}
                scale={1.01}
                glareMaxOpacity={0.28}
              >
                <article className="neu-card h-full space-y-4 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <AmbientFloat delay={0.2} duration={4.5}>
                      <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                        <Home className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </AmbientFloat>
                    <h2 className="font-serif text-xl font-bold tracking-tight">
                      <SplitText text="Tujuan Organisasi Asrama" variant="dark" />
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                    {asrama.tujuanOrganisasi}
                  </p>
                </article>
              </MagneticTiltCard>
            </CascadeCard>

            <CascadeCard step={1} className="lg:col-span-7">
              <MagneticTiltCard
                className="h-full"
                radiusClass="rounded-2xl"
                maxAngle={3}
                scale={1.008}
                glareMaxOpacity={0.28}
              >
                <article className="neu-card h-full space-y-4 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <AmbientFloat delay={0.6} duration={4.7}>
                      <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </AmbientFloat>
                    <h2 className="font-serif text-xl font-bold tracking-tight">
                      <SplitText text="Kegiatan Harian Asrama" variant="dark" />
                    </h2>
                  </div>
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {harianLines.map((line, idx) => (
                      <li
                        key={idx}
                        className="neu-surface-inset flex items-start gap-2.5 rounded-2xl p-4 text-xs leading-relaxed text-slate-700 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D43]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </MagneticTiltCard>
            </CascadeCard>
          </div>
        </EmeraldSectionPanel>
      )}

      {/* Program Unggulan Asrama */}
      <EmeraldSectionPanel step={2} className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-emerald-200">
              Pembiasaan Harian
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold tracking-tight sm:text-3xl">
              <SplitText
                text="Program Unggulan Keasramaan"
                variant="light"
                highlightWords={['Program', 'Unggulan', 'Keasramaan']}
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
              onClick={openNewProg}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-100/80 bg-[#E8EFEA] px-4 py-2 text-xs font-bold text-[#063A29] shadow-[0_8px_18px_rgba(2,27,19,0.35)]"
            >
              <Plus className="h-4 w-4 text-[#0B5D43]" />
              <span>Tambah Program Unggulan</span>
            </motion.button>
          )}
        </div>

        {adminToken && editingProgId && (
          <form onSubmit={handleSaveProg} className="neu-card space-y-4 p-6">
            <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
              <span className="font-display text-base font-bold text-[#063A29]">
                {editingProgId === 'new' ? 'Tambah Program Unggulan' : 'Edit Program Unggulan'}
              </span>
              <button type="button" onClick={() => setEditingProgId(null)} className="text-slate-600">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#063A29]">Nama Program</label>
                <input
                  type="text"
                  required
                  value={progJudul}
                  onChange={(e) => setProgJudul(e.target.value)}
                  className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#063A29]">Waktu Pelaksanaan</label>
                <input
                  type="text"
                  required
                  value={progWaktu}
                  onChange={(e) => setProgWaktu(e.target.value)}
                  className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#063A29]">Deskripsi Program</label>
              <textarea
                rows={3}
                required
                value={progDesk}
                onChange={(e) => setProgDesk(e.target.value)}
                className="neu-input w-full px-3.5 py-2 text-sm text-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingProgId(null)} className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs">
                Batal
              </button>
              <button type="submit" disabled={saving} className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold">
                {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
                <span>Simpan Program</span>
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {asrama.programUnggulan.map((prog, idx) => (
            <CascadeCard key={prog.id} step={idx} className="h-full">
              <MagneticTiltCard className="h-full" radiusClass="rounded-2xl">
                <article
                  data-magnetic="true"
                  className="neu-card-interactive flex h-full flex-col justify-between p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#0B5D43] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <AmbientFloat delay={idx * 0.45} duration={4.3}>
                        <div className="neu-surface-raised flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </AmbientFloat>
                    </div>
                    <h3 className="font-serif text-xl font-bold tracking-tight text-[#063A29]">{prog.judul}</h3>
                    <p className="text-xs font-semibold text-[#0B5D43]">{prog.waktu}</p>
                    <p className="text-sm leading-relaxed text-slate-700">{prog.deskripsi}</p>
                  </div>

                  {adminToken && (
                    <div className="mt-4 flex justify-end gap-1.5 border-t border-[#c4d0c9]/70 pt-3">
                      <button
                        type="button"
                        onClick={() => openEditProg(prog)}
                        className="btn-neu-3d inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px]"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProg(prog.id)}
                        aria-label={`Hapus program ${prog.judul}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </article>
              </MagneticTiltCard>
            </CascadeCard>
          ))}
        </div>
      </EmeraldSectionPanel>

      <ActivityGalleryBlock
        sectionStep={3}
        title="Galeri Foto Kegiatan Santri Keasramaan"
        subtitle="Dokumentasi Muhadatsah Bahasa Arab, Mufrodat Pagi, dan Sholat Berjamaah 5 Waktu."
        items={asrama.galeriItems}
        defaultPhotoUrl={ASRAMA_MUHADATSAH_PATH}
        adminToken={adminToken}
        onUpdateItems={(nextItems) =>
          onSaveSettings({ keasramaanContent: { ...asrama, galeriItems: nextItems } })
        }
      />
    </div>
  );
}

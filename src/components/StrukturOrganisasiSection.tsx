import { useState, type FormEvent } from 'react';
import {
  BookOpen,
  Check,
  Crown,
  Loader2,
  Pencil,
  Plus,
  Shield,
  Trash2,
  UserPlus,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { OFFICIAL_PONPES_LOGO_URL } from '../data/pesantrenData';
import type {
  PortalSettings,
  StrukturOrganisasiMember,
  StrukturTier,
} from '../types/portal';
import { InlineEditButton, InlinePhotoBadge } from './InlineEditorControls';
import {
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  GoldBatikIslamicPattern,
  MagneticTiltCard,
  SplitText,
} from './SlowMoCascade';

interface StrukturOrganisasiSectionProps {
  settings: PortalSettings;
  adminToken: string | null;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}

const TIER_OPTIONS: { value: StrukturTier; label: string; defaultGroup: string }[] = [
  { value: 'pengasuh', label: 'Tingkat 1 — Pengasuh Pondok Pesantren', defaultGroup: 'Pimpinan Tertinggi' },
  { value: 'yayasan', label: 'Tingkat 1B — Pengawas Yayasan', defaultGroup: 'Pengawas Yayasan' },
  { value: 'pimpinan', label: 'Tingkat 2 — Ketua & Wakil Ketua Pondok', defaultGroup: 'Pemimpin Harian' },
  {
    value: 'sekretaris_bendahara',
    label: 'Tingkat 3 — Sekretaris & Bendahara (1 & 2)',
    defaultGroup: 'Sekretaris',
  },
  {
    value: 'dewan_pendidikan',
    label: 'Tingkat 3 — Dewan Pendidikan (Ketua & Staf)',
    defaultGroup: 'Dewan Pendidikan',
  },
  {
    value: 'dewan_keamanan',
    label: 'Tingkat 3 — Dewan Keamanan (Ketua & Staf)',
    defaultGroup: 'Dewan Keamanan',
  },
  {
    value: 'dewan_perlengkapan',
    label: 'Tingkat 3 — Dewan Perlengkapan (Ketua & Staf)',
    defaultGroup: 'Dewan Perlengkapan',
  },
];

export function StrukturOrganisasiSection({
  settings,
  adminToken,
  onSaveSettings,
}: StrukturOrganisasiSectionProps) {
  const members = settings.strukturOrganisasi || [];
  const pageHeader = settings.strukturOrganisasiHeader;

  // Editor untuk Judul Utama Halaman (Admin)
  const [editingHeader, setEditingHeader] = useState(false);
  const [draftHeaderBadge, setDraftHeaderBadge] = useState(pageHeader.badge);
  const [draftHeaderJudul, setDraftHeaderJudul] = useState(pageHeader.judul);
  const [draftHeaderDeskripsi, setDraftHeaderDeskripsi] = useState(pageHeader.deskripsi);

  const [editingId, setEditingId] = useState<string | 'new' | null>(null);
  const [draftTier, setDraftTier] = useState<StrukturTier>('pimpinan');
  const [draftGroup, setDraftGroup] = useState('Pemimpin Harian');
  const [draftNama, setDraftNama] = useState('');
  const [draftJabatan, setDraftJabatan] = useState('');
  const [draftFotoUrl, setDraftFotoUrl] = useState(OFFICIAL_PONPES_LOGO_URL);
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
        strukturOrganisasiHeader: {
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

  const openAddMember = (presetTier: StrukturTier = 'dewan_pendidikan', presetGroup?: string) => {
    const matched = TIER_OPTIONS.find((t) => t.value === presetTier);
    setEditingId('new');
    setDraftTier(presetTier);
    setDraftGroup(presetGroup || matched?.defaultGroup || 'Pengurus Pondok');
    setDraftNama('');
    setDraftJabatan('');
    setDraftFotoUrl(OFFICIAL_PONPES_LOGO_URL);
  };

  const openEditMember = (member: StrukturOrganisasiMember) => {
    setEditingId(member.id);
    setDraftTier(member.tier);
    setDraftGroup(member.peranKelompok);
    setDraftNama(member.nama);
    setDraftJabatan(member.jabatan);
    setDraftFotoUrl(member.fotoUrl || OFFICIAL_PONPES_LOGO_URL);
  };

  const handleSaveMember = async (e: FormEvent) => {
    e.preventDefault();
    const nama = draftNama.trim();
    const jabatan = draftJabatan.trim();
    if (!nama || !jabatan) return;

    setSaving(true);
    try {
      const payload: StrukturOrganisasiMember = {
        id: editingId === 'new' ? `org-${Date.now()}` : String(editingId),
        tier: draftTier,
        peranKelompok: draftGroup.trim() || 'Pengurus Pondok',
        nama,
        jabatan,
        fotoUrl: draftFotoUrl.trim() || OFFICIAL_PONPES_LOGO_URL,
      };

      const nextList =
        editingId === 'new'
          ? [...members, payload]
          : members.map((m) => (m.id === editingId ? payload : m));

      await onSaveSettings({ strukturOrganisasi: nextList });
      setEditingId(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    const nextList = members.filter((m) => m.id !== id);
    await onSaveSettings({ strukturOrganisasi: nextList });
  };

  const handleQuickUpdatePhoto = async (id: string, newUrl: string) => {
    const nextList = members.map((m) => (m.id === id ? { ...m, fotoUrl: newUrl } : m));
    await onSaveSettings({ strukturOrganisasi: nextList });
  };

  const pengasuhList = members.filter((m) => m.tier === 'pengasuh');
  const yayasanList = members.filter((m) => m.tier === 'yayasan');
  const pimpinanList = members.filter((m) => m.tier === 'pimpinan');
  const sekBenList = members.filter((m) => m.tier === 'sekretaris_bendahara');
  const sekretarisList = sekBenList.filter((m) =>
    `${m.peranKelompok} ${m.jabatan}`.toLowerCase().includes('sekretaris')
  );
  const bendaharaList = sekBenList.filter(
    (m) => !`${m.peranKelompok} ${m.jabatan}`.toLowerCase().includes('sekretaris')
  );
  const pendidikanList = members.filter((m) => m.tier === 'dewan_pendidikan');
  const keamananList = members.filter((m) => m.tier === 'dewan_keamanan');
  const perlengkapanList = members.filter((m) => m.tier === 'dewan_perlengkapan');

  const renderMemberCard = (member: StrukturOrganisasiMember, highlighted = false) => (
    <MagneticTiltCard
      key={member.id}
      className="h-full w-full"
      radiusClass="rounded-2xl"
      maxAngle={4}
      scale={1.015}
    >
      <article
        data-magnetic="true"
        className={`neu-card-interactive flex h-full flex-col items-center justify-between gap-3.5 rounded-2xl p-4 text-center ${
          highlighted ? 'ring-2 ring-amber-300/80' : ''
        }`}
      >
        <div className="flex flex-col items-center gap-3">
          {/* Slot Foto Resmi 3x4 di dalam Bingkai Neumorphism 3D */}
          <div className="relative">
            <div className="neu-photo-frame p-1.5">
              <div className="w-24 overflow-hidden rounded-xl bg-[#DCE5DF] sm:w-28 aspect-[3/4]">
                <img
                  src={member.fotoUrl || OFFICIAL_PONPES_LOGO_URL}
                  alt={`${member.nama} - ${member.jabatan}`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = OFFICIAL_PONPES_LOGO_URL;
                  }}
                  className="aspect-[3/4] h-full w-full rounded-xl object-cover object-top"
                />
              </div>
            </div>
            <InlinePhotoBadge
              currentUrl={member.fotoUrl}
              label={`Foto 3×4 ${member.nama}`}
              buttonLabel="📷 Foto"
              adminToken={adminToken}
              positionClass="-top-2 -right-2"
              popoverPlacement="left-down"
              onSaveUrl={(url) => handleQuickUpdatePhoto(member.id, url)}
            />
          </div>

          {/* Nama Lengkap & Jabatan */}
          <div className="space-y-1">
            <p className="text-[10.5px] font-bold tracking-widest uppercase text-[#0B5D43]">
              {member.peranKelompok}
            </p>
            <h3 className="font-serif text-sm font-bold leading-snug tracking-tight text-[#063A29] sm:text-base">
              {member.nama}
            </h3>
            <p className="text-xs leading-relaxed font-medium text-slate-600">{member.jabatan}</p>
          </div>
        </div>

        {adminToken && (
          <div className="flex w-full items-center justify-center gap-2 border-t border-[#c4d0c9]/70 pt-2.5">
            <button
              type="button"
              onClick={() => openEditMember(member)}
              className="btn-neu-3d inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px]"
            >
              <Pencil className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={() => handleDeleteMember(member.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>Hapus</span>
            </button>
          </div>
        )}
      </article>
    </MagneticTiltCard>
  );

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Header Halaman Struktur Organisasi — Dua Lapis: Lapisan Luar Emerald 3D Batik Emas + Lapisan Dalam Kartu Neumorphism 3D Terang */}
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
                        highlightWords={['Struktur', 'Organisasi', 'Al-Maliki']}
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
                  onClick={() => openAddMember('dewan_pendidikan')}
                  className="btn-emerald-3d inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 text-xs font-bold"
                >
                  <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Tambah Pengurus Baru</span>
                </motion.button>
              )}
            </div>

            {/* Form Tambah / Edit Pengurus dalam Bagan (Admin) */}
            {adminToken && editingId && (
              <form
                onSubmit={handleSaveMember}
                className="neu-surface-inset mt-6 space-y-4 rounded-2xl p-5"
              >
              <div className="flex items-center justify-between border-b border-[#c4d0c9]/70 pb-3">
                <h2 className="font-serif text-base font-bold text-[#063A29]">
                  {editingId === 'new'
                    ? 'Tambah Pengurus ke Bagan Struktur'
                    : 'Edit Data & Foto 3×4 Pengurus'}
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="text-slate-600 hover:text-slate-900"
                  aria-label="Tutup form pengurus"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#063A29]">
                    Tingkatan Bagan Hierarki
                  </label>
                  <select
                    value={draftTier}
                    onChange={(e) => {
                      const val = e.target.value as StrukturTier;
                      setDraftTier(val);
                      const matched = TIER_OPTIONS.find((t) => t.value === val);
                      if (matched) setDraftGroup(matched.defaultGroup);
                    }}
                    className="neu-input w-full px-3.5 py-2.5 text-xs font-semibold"
                  >
                    {TIER_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#063A29]">
                    Label Kelompok / Bidang
                  </label>
                  <input
                    type="text"
                    required
                    value={draftGroup}
                    onChange={(e) => setDraftGroup(e.target.value)}
                    placeholder="Contoh: Sekretaris / Dewan Pendidikan"
                    className="neu-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#063A29]">
                    Nama Lengkap &amp; Gelar
                  </label>
                  <input
                    type="text"
                    required
                    value={draftNama}
                    onChange={(e) => setDraftNama(e.target.value)}
                    placeholder="Contoh: Ust. Muhammad Faizun"
                    className="neu-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#063A29]">
                    Jabatan Resmi di Bagan
                  </label>
                  <input
                    type="text"
                    required
                    value={draftJabatan}
                    onChange={(e) => setDraftJabatan(e.target.value)}
                    placeholder="Contoh: Ketua Dewan Keamanan / Staf Dewan Perlengkapan"
                    className="neu-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#063A29]">
                    URL Foto Resmi 3×4
                  </label>
                  <input
                    type="text"
                    required
                    value={draftFotoUrl}
                    onChange={(e) => setDraftFotoUrl(e.target.value)}
                    placeholder="https://..."
                    className="neu-input w-full px-3.5 py-2.5 text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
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
                  <span>Simpan ke Bagan</span>
                </button>
              </div>
            </form>
            )}
          </div>
        </section>
      </CascadeCard>

      {/* BAGAN HIERARKI 3D BERTINGKAT DALAM WADAH HIJAU EMERALD BATIK EMAS */}
      <EmeraldSectionPanel
        step={1}
        aria-label="Bagan Hierarki Struktur Organisasi 3D"
        className="space-y-2"
      >
        {/* TINGKAT 1 (PUNCAK): PENGASUH PONDOK PESANTREN */}
        <div className="flex flex-col items-center">
          <div className="mb-3 flex items-center gap-2 text-center">
            <Crown className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <span className="text-xs font-bold tracking-widest uppercase text-amber-200">
              Tingkat 1 · Pemimpin Tertinggi Pesantren
            </span>
          </div>

          <div className="grid w-full max-w-sm grid-cols-1 gap-4">
            {pengasuhList.map((member) => renderMemberCard(member, true))}
          </div>

          {/* Garis Hierarki Emas Vertikal */}
          <div aria-hidden="true" className="flex flex-col items-center py-1">
            <span className="h-2.5 w-2.5 rounded-full border border-amber-200 bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.8)]" />
            <span className="h-7 w-0.5 bg-gradient-to-b from-amber-300 to-amber-200/70" />
          </div>
        </div>

        {/* TINGKAT 1B: PENGAWAS YAYASAN */}
        <div className="flex flex-col items-center">
          <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-bold tracking-widest uppercase text-amber-200">
              Pengawas Yayasan Pondok Pesantren
            </span>
            {adminToken && (
              <button
                type="button"
                onClick={() => openAddMember('yayasan', 'Pengawas Yayasan')}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-200/50 bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
              >
                <Plus className="h-3 w-3" />
                <span>Tambah</span>
              </button>
            )}
          </div>

          <div className="relative w-full max-w-2xl">
            <div
              aria-hidden="true"
              className="mx-auto mb-4 hidden h-0.5 w-1/2 bg-amber-300/70 sm:block"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {yayasanList.map((member) => renderMemberCard(member))}
            </div>
          </div>

          {/* Garis Hierarki Emas Vertikal */}
          <div aria-hidden="true" className="flex flex-col items-center py-1">
            <span className="h-7 w-0.5 bg-gradient-to-b from-amber-300 to-amber-200/70" />
            <span className="h-2.5 w-2.5 rounded-full border border-amber-200 bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.8)]" />
          </div>
        </div>

        {/* TINGKAT 2: KETUA PONDOK / LURAH PONDOK & WAKIL KETUA (PEMIMPIN HARIAN) */}
        <div className="flex flex-col items-center">
          <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-bold tracking-widest uppercase text-amber-200">
              Tingkat 2 · Ketua Pondok (Pemimpin Harian) &amp; Wakil Ketua
            </span>
            {adminToken && (
              <button
                type="button"
                onClick={() => openAddMember('pimpinan', 'Pemimpin Harian')}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-200/50 bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
              >
                <Plus className="h-3 w-3" />
                <span>Tambah</span>
              </button>
            )}
          </div>

          <div className="relative w-full max-w-2xl">
            <div
              aria-hidden="true"
              className="mx-auto mb-4 hidden h-0.5 w-1/2 bg-amber-300/70 sm:block"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {pimpinanList.map((member) => renderMemberCard(member, true))}
            </div>
          </div>

          {/* Garis Hierarki Emas Vertikal + Cabang Horizontal */}
          <div aria-hidden="true" className="flex w-full flex-col items-center pt-1">
            <span className="h-7 w-0.5 bg-amber-300/80" />
            <div className="hidden h-0.5 w-4/5 bg-amber-300/75 lg:block" />
          </div>
        </div>

        {/* TINGKAT 3A: SEKRETARIS 1 & 2 SERTA BENDAHARA 1 & 2 */}
        <div className="pt-2">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Sub-Wadah Sekretaris 1 & 2 */}
            <div className="rounded-3xl border border-amber-300/35 bg-[#042A1E]/65 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-amber-300/25 pb-2.5">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <h2 className="font-serif text-base font-bold text-white sm:text-lg">
                    Sekretaris 1 &amp; 2
                  </h2>
                </div>
                {adminToken && (
                  <button
                    type="button"
                    onClick={() => openAddMember('sekretaris_bendahara', 'Sekretaris')}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200/45 bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {sekretarisList.map((member) => renderMemberCard(member))}
              </div>
            </div>

            {/* Sub-Wadah Bendahara 1 & 2 */}
            <div className="rounded-3xl border border-amber-300/35 bg-[#042A1E]/65 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-amber-300/25 pb-2.5">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <h2 className="font-serif text-base font-bold text-white sm:text-lg">
                    Bendahara 1 &amp; 2
                  </h2>
                </div>
                {adminToken && (
                  <button
                    type="button"
                    onClick={() => openAddMember('sekretaris_bendahara', 'Bendahara')}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200/45 bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {bendaharaList.map((member) => renderMemberCard(member))}
              </div>
            </div>
          </div>

          {/* Garis Hierarki Emas Cabang Menuju 3 Dewan */}
          <div aria-hidden="true" className="flex w-full flex-col items-center py-2">
            <span className="h-6 w-0.5 bg-amber-300/80" />
            <div className="hidden h-0.5 w-4/5 bg-amber-300/75 lg:block" />
            <div className="hidden w-4/5 justify-between lg:flex">
              <span className="h-4 w-0.5 bg-amber-300/75" />
              <span className="h-4 w-0.5 bg-amber-300/75" />
              <span className="h-4 w-0.5 bg-amber-300/75" />
            </div>
          </div>
        </div>

        {/* TINGKAT 3B: DEWAN PENDIDIKAN, DEWAN KEAMANAN, DEWAN PERLENGKAPAN (KETUA & STAF) */}
        <div className="space-y-3">
          <p className="text-center text-xs font-bold tracking-widest uppercase text-amber-200">
            Tingkat 3 · Dewan Bidang Kepengurusan (Ketua &amp; Staf)
          </p>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* 1. Dewan Pendidikan */}
            <div className="flex flex-col gap-4 rounded-3xl border border-amber-300/40 bg-[#042A1E]/70 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
              <div className="flex items-center justify-between gap-2 border-b border-amber-300/25 pb-2.5">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <h2 className="font-serif text-base font-bold text-white">Dewan Pendidikan</h2>
                </div>
                {adminToken && (
                  <button
                    type="button"
                    onClick={() => openAddMember('dewan_pendidikan', 'Dewan Pendidikan')}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200/45 bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {pendidikanList.map((member, idx) => renderMemberCard(member, idx === 0))}
              </div>
            </div>

            {/* 2. Dewan Keamanan */}
            <div className="flex flex-col gap-4 rounded-3xl border border-amber-300/40 bg-[#042A1E]/70 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
              <div className="flex items-center justify-between gap-2 border-b border-amber-300/25 pb-2.5">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <h2 className="font-serif text-base font-bold text-white">Dewan Keamanan</h2>
                </div>
                {adminToken && (
                  <button
                    type="button"
                    onClick={() => openAddMember('dewan_keamanan', 'Dewan Keamanan')}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200/45 bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {keamananList.map((member, idx) => renderMemberCard(member, idx === 0))}
              </div>
            </div>

            {/* 3. Dewan Perlengkapan */}
            <div className="flex flex-col gap-4 rounded-3xl border border-amber-300/40 bg-[#042A1E]/70 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
              <div className="flex items-center justify-between gap-2 border-b border-amber-300/25 pb-2.5">
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <h2 className="font-serif text-base font-bold text-white">Dewan Perlengkapan</h2>
                </div>
                {adminToken && (
                  <button
                    type="button"
                    onClick={() => openAddMember('dewan_perlengkapan', 'Dewan Perlengkapan')}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200/45 bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {perlengkapanList.map((member, idx) => renderMemberCard(member, idx === 0))}
              </div>
            </div>
          </div>
        </div>
      </EmeraldSectionPanel>
    </div>
  );
}

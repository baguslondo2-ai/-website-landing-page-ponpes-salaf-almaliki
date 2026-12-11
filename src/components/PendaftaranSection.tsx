import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  BookOpenCheck,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  Database,
  FileCheck2,
  FileDown,
  Loader2,
  Lock,
  MessageCircle,
  Printer,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import {
  KONTAK_PANITIA,
  OFFICIAL_PONPES_LOGO_URL,
  PESANTREN_INFO,
  PILIHAN_KELAS_OPTIONS,
} from '../data/pesantrenData';
import {
  fetchPendaftarFromSupabase,
  insertPendaftarToSupabase,
  isSupabaseConfigured,
} from '../lib/supabaseClient';
import { AnimatePresence, motion } from 'motion/react';
import type { PendaftarPayload, PendaftarRecord, PortalSettings } from '../types/portal';
import { InlineEditButton } from './InlineEditorControls';
import { LogoCrest } from './LogoCrest';
import {
  AmbientFloat,
  AnimatedCounter,
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  LivePulseBadge,
  SplitText,
} from './SlowMoCascade';

interface PendaftaranSectionProps {
  settings: PortalSettings;
  adminToken: string | null;
  onRegistrationSuccess: () => void;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}

const INITIAL_FORM: PendaftarPayload = {
  nama_lengkap: '',
  nik: '',
  tempat_lahir: '',
  tanggal_lahir: '',
  asal_sekolah: '',
  pilihan_kelas: PILIHAN_KELAS_OPTIONS[1],
  alamat_lengkap: '',
  nama_wali: '',
  no_wa_wali: '',
};

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function PendaftaranSection({
  settings,
  adminToken,
  onRegistrationSuccess,
  onSaveSettings,
}: PendaftaranSectionProps) {
  const [form, setForm] = useState<PendaftarPayload>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<PendaftarRecord | null>(null);
  const [selectedPanitiaWa, setSelectedPanitiaWa] = useState<string>(
    settings.waPanitiaPutra || KONTAK_PANITIA[0].nomorWa
  );

  // Inline editors for PSB blocks
  const [editingSyarat, setEditingSyarat] = useState(false);
  const [draftSyarat, setDraftSyarat] = useState(settings.syaratBerkasText);

  const [editingJadwal, setEditingJadwal] = useState(false);
  const [draftJadwal, setDraftJadwal] = useState(settings.jadwalTesText);

  const [editingMateri, setEditingMateri] = useState(false);
  const [draftMateri, setDraftMateri] = useState(settings.materiUjianText);

  const [editingCloseMsg, setEditingCloseMsg] = useState(false);
  const [draftCloseMsg, setDraftCloseMsg] = useState(settings.psbTutupPesan);

  const [savingBlock, setSavingBlock] = useState(false);

  // Admin View Toggle for Data Pendaftar (psb_pendaftar)
  const [adminViewMode, setAdminViewMode] = useState<'form' | 'table'>('form');
  const [pendaftarList, setPendaftarList] = useState<PendaftarRecord[]>([]);
  const [loadingPendaftar, setLoadingPendaftar] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const loadPendaftar = useCallback(async () => {
    if (!adminToken) return;
    setLoadingPendaftar(true);
    try {
      let localRows: PendaftarRecord[] = [];
      try {
        const storedRaw = window.localStorage.getItem('almaliki_psb_pendaftar_cache');
        if (storedRaw) {
          const parsed = JSON.parse(storedRaw);
          if (Array.isArray(parsed)) localRows = parsed;
        }
      } catch {
        // Abaikan cache lokal yang rusak
      }

      const [apiRes, supaRows] = await Promise.all([
        fetch('/api/pendaftar', {
          headers: { Authorization: `Bearer ${adminToken}` },
        }).catch(() => null),
        fetchPendaftarFromSupabase(),
      ]);

      if (
        apiRes &&
        apiRes.ok &&
        (apiRes.headers.get('content-type') || '').includes('application/json')
      ) {
        const apiJson = await apiRes.json();
        if (Array.isArray(apiJson.data)) {
          localRows = apiJson.data;
        }
      }

      if (supaRows && supaRows.length > 0) {
        const seen = new Set(supaRows.map((r) => r.no_pendaftaran));
        setPendaftarList([...supaRows, ...localRows.filter((r) => !seen.has(r.no_pendaftaran))]);
      } else {
        setPendaftarList(localRows);
      }
    } finally {
      setLoadingPendaftar(false);
    }
  }, [adminToken]);

  useEffect(() => {
    if (adminToken && adminViewMode === 'table') {
      loadPendaftar();
    }
  }, [adminToken, adminViewMode, loadPendaftar]);

  useEffect(() => {
    if (!adminToken) {
      setAdminViewMode('form');
    }
  }, [adminToken]);

  const filteredPendaftar = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return pendaftarList;
    return pendaftarList.filter(
      (item) =>
        item.nama_lengkap.toLowerCase().includes(q) ||
        item.no_pendaftaran.toLowerCase().includes(q) ||
        item.pilihan_kelas.toLowerCase().includes(q) ||
        item.nama_wali.toLowerCase().includes(q)
    );
  }, [pendaftarList, searchQuery]);

  const syaratList = useMemo(
    () =>
      settings.syaratBerkasText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    [settings.syaratBerkasText]
  );

  const jadwalList = useMemo(
    () =>
      settings.jadwalTesText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line, index) => {
          const parts = line.split('|').map((p) => p.trim());
          return {
            tahap: String(index + 1).padStart(2, '0'),
            judul: parts[0] || `Tahap ${index + 1}`,
            jadwal: parts[1] || '',
            detail: parts[2] || '',
          };
        }),
    [settings.jadwalTesText]
  );

  const materiList = useMemo(
    () =>
      settings.materiUjianText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const parts = line.split('|').map((p) => p.trim());
          return {
            kategori: parts[0] || 'Materi Seleksi',
            deskripsi: parts[1] || '',
          };
        }),
    [settings.materiUjianText]
  );

  const handleFieldChange = (field: keyof PendaftarPayload, value: string) => {
    if (field === 'nik') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 16);
      setForm((prev) => ({ ...prev, nik: digitsOnly }));
      return;
    }
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (form.nama_lengkap.trim().length < 3) {
      setErrorMessage('Nama lengkap santri minimal 3 karakter.');
      return;
    }
    if (form.nik.length !== 16) {
      setErrorMessage('NIK harus terdiri dari tepat 16 digit angka sesuai Kartu Keluarga.');
      return;
    }
    if (!form.tempat_lahir.trim() || !form.tanggal_lahir) {
      setErrorMessage('Tempat dan tanggal lahir wajib dilengkapi.');
      return;
    }
    if (!form.asal_sekolah.trim()) {
      setErrorMessage('Asal sekolah wajib diisi.');
      return;
    }
    if (form.alamat_lengkap.trim().length < 6) {
      setErrorMessage('Alamat lengkap wajib diisi dengan jelas.');
      return;
    }
    if (!form.nama_wali.trim()) {
      setErrorMessage('Nama orang tua atau wali santri wajib diisi.');
      return;
    }
    const cleanPhone = form.no_wa_wali.replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 16) {
      setErrorMessage('Nomor WhatsApp wali tidak valid (contoh: 081234567890).');
      return;
    }

    setSubmitting(true);
    try {
      let savedRecord: PendaftarRecord | null = null;
      try {
        const res = await fetch('/api/pendaftar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...form,
            synced_to_supabase: isSupabaseConfigured(),
          }),
        });
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const payload = await res.json();
          if (!res.ok) {
            throw new Error(payload?.error || 'Gagal menyimpan pendaftaran.');
          }
          savedRecord = payload.data as PendaftarRecord;
        }
      } catch (apiErr) {
        if (apiErr instanceof Error && apiErr.message !== 'Failed to fetch') {
          throw apiErr;
        }
      }

      if (!savedRecord) {
        const year = new Date().getFullYear();
        const suffix = String(Math.floor(1000 + Math.random() * 9000));
        savedRecord = {
          id: `psb-${Date.now()}`,
          no_pendaftaran: `PSB-${year}-${suffix}`,
          nama_lengkap: form.nama_lengkap.trim(),
          nik: form.nik.trim(),
          tempat_lahir: form.tempat_lahir.trim(),
          tanggal_lahir: form.tanggal_lahir,
          asal_sekolah: form.asal_sekolah.trim(),
          pilihan_kelas: form.pilihan_kelas,
          alamat_lengkap: form.alamat_lengkap.trim(),
          nama_wali: form.nama_wali.trim(),
          no_wa_wali: form.no_wa_wali.trim(),
          created_at: new Date().toISOString(),
          synced_to_supabase: false,
        };
      }

      let supabaseSynced = false;
      if (isSupabaseConfigured()) {
        const supaResult = await insertPendaftarToSupabase(savedRecord);
        supabaseSynced = supaResult.ok;
      }

      const finalRecord: PendaftarRecord = {
        ...savedRecord,
        synced_to_supabase: supabaseSynced,
      };

      try {
        const existingRaw = window.localStorage.getItem('almaliki_psb_pendaftar_cache');
        const existing: PendaftarRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
        const nextCache = [
          finalRecord,
          ...existing.filter((item) => item.no_pendaftaran !== finalRecord.no_pendaftaran),
        ].slice(0, 100);
        window.localStorage.setItem('almaliki_psb_pendaftar_cache', JSON.stringify(nextCache));
      } catch {
        // Abaikan bila localStorage penuh/diblokir
      }

      setSubmittedRecord(finalRecord);
      onRegistrationSuccess();

      const buktiEl = document.getElementById('kartu-bukti-pendaftaran');
      if (buktiEl) {
        setTimeout(() => buktiEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Terjadi kendala saat mengirim pendaftaran.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppProofUrl = (record: PendaftarRecord) => {
    const cleanTargetWa = selectedPanitiaWa.replace(/\D/g, '') || '6285700005113';
    const message = [
      '*BUKTI PENDAFTARAN SANTRI BARU (PSB)*',
      `*${PESANTREN_INFO.namaResmi}*`,
      '',
      `No. Pendaftaran : *${record.no_pendaftaran}*`,
      `Nama Lengkap    : ${record.nama_lengkap}`,
      `NIK             : ${record.nik}`,
      `TTL             : ${record.tempat_lahir}, ${record.tanggal_lahir}`,
      `Asal Sekolah    : ${record.asal_sekolah}`,
      `Pilihan Jenjang : *${record.pilihan_kelas}*`,
      `Alamat          : ${record.alamat_lengkap}`,
      `Nama Wali       : ${record.nama_wali}`,
      `No. WA Wali     : ${record.no_wa_wali}`,
      '',
      'Mohon verifikasi jadwal tes penempatan kelas. Terima kasih.',
    ].join('\n');

    return `https://wa.me/${cleanTargetWa}?text=${encodeURIComponent(message)}`;
  };

  const handleExportWord = () => {
    const rowsHtml = filteredPendaftar
      .map(
        (item, index) => `
      <tr>
        <td style="border:1px solid #333;padding:6px;text-align:center;">${index + 1}</td>
        <td style="border:1px solid #333;padding:6px;">${escapeHtml(item.no_pendaftaran)}</td>
        <td style="border:1px solid #333;padding:6px;">${escapeHtml(item.nama_lengkap)}</td>
        <td style="border:1px solid #333;padding:6px;">'${escapeHtml(item.nik)}</td>
        <td style="border:1px solid #333;padding:6px;">${escapeHtml(item.tempat_lahir)}, ${escapeHtml(item.tanggal_lahir)}</td>
        <td style="border:1px solid #333;padding:6px;">${escapeHtml(item.asal_sekolah)}</td>
        <td style="border:1px solid #333;padding:6px;">${escapeHtml(item.pilihan_kelas)}</td>
        <td style="border:1px solid #333;padding:6px;">${escapeHtml(item.alamat_lengkap)}</td>
        <td style="border:1px solid #333;padding:6px;">${escapeHtml(item.nama_wali)} (${escapeHtml(item.no_wa_wali)})</td>
      </tr>`
      )
      .join('');

    const docContent = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="id">
<head>
  <meta charset="utf-8" />
  <title>Data Pendaftar PSB Pondok Pesantren Salaf Al Maliki Pekalongan</title>
</head>
<body style="font-family:Arial,sans-serif;font-size:11pt;">
  <h2 style="text-align:center;margin-bottom:4px;">DATA CALON SANTRI BARU (PSB)</h2>
  <h3 style="text-align:center;margin-top:0;">PONDOK PESANTREN SALAF AL MALIKI PEKALONGAN</h3>
  <p style="text-align:center;font-size:10pt;color:#444;">${escapeHtml(settings.alamatLengkap)}<br/>Diekspor pada: ${escapeHtml(new Date().toLocaleString('id-ID'))}</p>
  <table style="border-collapse:collapse;width:100%;font-size:9.5pt;">
    <thead>
      <tr style="background:#084B36;color:#ffffff;">
        <th style="border:1px solid #333;padding:6px;">No</th>
        <th style="border:1px solid #333;padding:6px;">No. Pendaftaran</th>
        <th style="border:1px solid #333;padding:6px;">Nama Lengkap</th>
        <th style="border:1px solid #333;padding:6px;">NIK</th>
        <th style="border:1px solid #333;padding:6px;">TTL</th>
        <th style="border:1px solid #333;padding:6px;">Asal Sekolah</th>
        <th style="border:1px solid #333;padding:6px;">Jenjang</th>
        <th style="border:1px solid #333;padding:6px;">Alamat</th>
        <th style="border:1px solid #333;padding:6px;">Wali &amp; No. WA</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml || '<tr><td colspan="9" style="border:1px solid #333;padding:10px;text-align:center;">Belum ada data pendaftar.</td></tr>'}
    </tbody>
  </table>
</body>
</html>`;

    const blob = new Blob(['\ufeff', docContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Data-Pendaftar-PSB-Al-Maliki-${new Date().toISOString().slice(0, 10)}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      <EmeraldSectionPanel step={0} className="no-print">
        <CascadeCard step={0}>
          <header className="neu-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                  Penerimaan Santri Baru · {PESANTREN_INFO.tahunAjaran}
                </p>
                {settings.psbDibuka && (
                  <LivePulseBadge label="Pendaftaran Santri Baru Dibuka" variant="light" />
                )}
              </div>
              <h1
                className="font-serif text-balance font-bold tracking-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
              >
                <SplitText
                  text="Pendaftaran Online, Materi Ujian & Informasi Seleksi"
                  variant="dark"
                />
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
                Pelajari syarat pendaftaran, jadwal seleksi, dan materi ujian masuk sebelum mengisi formulir pendaftaran santri baru di bawah ini.
              </p>
            </div>

            {/* Admin Quick Controls: Switch Formulir vs Data Pendaftar + Toggle PSB */}
            {adminToken && (
              <div className="flex flex-wrap items-center gap-2.5">
                <motion.button
                  type="button"
                  data-motion-btn="true"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={FIGMA_SPRING}
                  onClick={() => onSaveSettings({ psbDibuka: !settings.psbDibuka })}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-bold ${
                    settings.psbDibuka ? 'btn-emerald-3d' : 'btn-neu-3d text-amber-800'
                  }`}
                >
                  {settings.psbDibuka ? (
                    <>
                      <ToggleRight className="h-4 w-4" />
                      <span>PSB: Dibuka</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="h-4 w-4" />
                      <span>PSB: Ditutup</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  data-motion-btn="true"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={FIGMA_SPRING}
                  onClick={() =>
                    setAdminViewMode((prev) => (prev === 'form' ? 'table' : 'form'))
                  }
                  className="btn-neu-3d inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-2 text-xs"
                >
                  <Database className="h-3.5 w-3.5 text-[#0B5D43]" />
                  <span>
                    {adminViewMode === 'form'
                      ? 'Lihat Data Pendaftar (psb_pendaftar)'
                      : 'Kembali ke Formulir PSB'}
                  </span>
                </motion.button>
              </div>
            )}
          </header>
        </CascadeCard>
      </EmeraldSectionPanel>

      <AnimatePresence mode="wait">
      {/* Admin Data Pendaftar Online Table View */}
      {adminToken && adminViewMode === 'table' ? (
        <motion.div
          key="psb-admin-table"
          initial={{ opacity: 0, y: 14, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.99 }}
          transition={FIGMA_SPRING}
        >
        <EmeraldSectionPanel step={1}>
          <CascadeCard step={0}>
            <div className="neu-card space-y-5 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-[#c4d0c9]/70 pb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#063A29]">
                Data Pendaftar Online (psb_pendaftar)
              </h2>
              <p className="font-mono text-xs text-slate-600 tabular-nums">
                Total tercatat: <AnimatedCounter value={filteredPendaftar.length} /> pendaftar
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama / no. daftar..."
                  className="neu-input py-2 pr-3 pl-8 text-xs text-slate-800"
                />
              </div>

              <motion.button
                type="button"
                data-motion-btn="true"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                onClick={loadPendaftar}
                disabled={loadingPendaftar}
                className="btn-neu-3d inline-flex items-center gap-1.5 px-3 py-2 text-xs"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingPendaftar ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </motion.button>

              <motion.button
                type="button"
                data-motion-btn="true"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                onClick={handleExportWord}
                className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-bold"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Export Word (.doc)</span>
              </motion.button>
            </div>
          </div>

          <div className="neu-surface-inset overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#c4d0c9] bg-[#DCE5DF] text-[#063A29]">
                  <th className="px-4 py-3 font-bold">No. Daftar</th>
                  <th className="px-4 py-3 font-bold">Nama Santri</th>
                  <th className="px-4 py-3 font-bold">Jenjang</th>
                  <th className="px-4 py-3 font-bold">Asal Sekolah</th>
                  <th className="px-4 py-3 font-bold">Wali Santri</th>
                  <th className="px-4 py-3 text-right font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c4d0c9]/60">
                {loadingPendaftar ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-600">
                      Memuat data pendaftar...
                    </td>
                  </tr>
                ) : filteredPendaftar.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-600">
                      Belum ada data calon santri baru yang terdaftar.
                    </td>
                  </tr>
                ) : (
                  filteredPendaftar.map((item) => {
                    const waPhone = item.no_wa_wali.replace(/\D/g, '');
                    const waMsg = encodeURIComponent(
                      `Assalamu'alaikum Bapak/Ibu ${item.nama_wali}, kami dari Panitia PSB Pondok Pesantren Salaf Al Maliki Pekalongan mengonfirmasi pendaftaran ananda *${item.nama_lengkap}* (${item.no_pendaftaran}).`
                    );
                    return (
                      <tr key={item.id} className="hover:bg-[#E8EFEA]/60">
                        <td className="font-mono px-4 py-3 font-bold text-[#084B36] tabular-nums">
                          {item.no_pendaftaran}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-[#063A29]">{item.nama_lengkap}</p>
                          <p className="font-mono text-[11px] text-slate-600 tabular-nums">
                            NIK: {item.nik}
                          </p>
                        </td>
                        <td className="px-4 py-3 font-medium text-slate-700">{item.pilihan_kelas}</td>
                        <td className="px-4 py-3 text-slate-700">{item.asal_sekolah}</td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-slate-800">{item.nama_wali}</p>
                          <p className="font-mono text-[11px] text-[#0B5D43] tabular-nums">
                            {item.no_wa_wali}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <a
                            href={`https://wa.me/${waPhone}?text=${waMsg}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-emerald-3d inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-[11px] font-bold"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Hubungi WA Wali</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
            </div>
          </CascadeCard>
        </EmeraldSectionPanel>
        </motion.div>
      ) : (
        <motion.div
          key={submittedRecord ? 'psb-proof-view' : 'psb-form-view'}
          initial={{ opacity: 0, y: 14, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.99 }}
          transition={FIGMA_SPRING}
          className="space-y-8 sm:space-y-12"
        >
          {/* Kartu Informasi: Syarat, Alur & Jadwal + Inline Edit */}
          <EmeraldSectionPanel step={1} className="no-print">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Syarat Pendaftaran */}
              <CascadeCard step={0} className="lg:col-span-5">
                <article className="neu-card h-full p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <AmbientFloat delay={0.2} duration={4.5}>
                    <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                      <ClipboardList className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </AmbientFloat>
                  <h2 className="font-serif text-xl font-bold tracking-tight text-[#063A29] sm:text-2xl">
                    Syarat Pendaftaran
                  </h2>
                </div>
                {adminToken && !editingSyarat && (
                  <InlineEditButton
                    onClick={() => {
                      setDraftSyarat(settings.syaratBerkasText);
                      setEditingSyarat(true);
                    }}
                  />
                )}
              </div>

              {!editingSyarat ? (
                <ul className="mt-5 space-y-3">
                  {syaratList.map((syarat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D43]"
                        aria-hidden="true"
                      />
                      <span>{syarat}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setSavingBlock(true);
                    try {
                      await onSaveSettings({ syaratBerkasText: draftSyarat });
                      setEditingSyarat(false);
                    } finally {
                      setSavingBlock(false);
                    }
                  }}
                  className="mt-4 space-y-3"
                >
                  <textarea
                    rows={7}
                    value={draftSyarat}
                    onChange={(e) => setDraftSyarat(e.target.value)}
                    placeholder="1 poin syarat per baris"
                    className="neu-input w-full px-3.5 py-2.5 text-xs leading-relaxed text-slate-800"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingSyarat(false)}
                      className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={savingBlock}
                      className="btn-emerald-3d inline-flex items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-bold"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Simpan</span>
                    </button>
                  </div>
                </form>
              )}
                </article>
              </CascadeCard>

              {/* Alur & Jadwal Seleksi */}
              <CascadeCard step={1} className="lg:col-span-7">
                <article className="neu-card h-full p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <AmbientFloat delay={0.6} duration={4.7}>
                    <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                      <CalendarClock className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </AmbientFloat>
                  <h2 className="font-serif text-xl font-bold tracking-tight text-[#063A29] sm:text-2xl">
                    Alur & Jadwal Seleksi
                  </h2>
                </div>
                {adminToken && !editingJadwal && (
                  <InlineEditButton
                    onClick={() => {
                      setDraftJadwal(settings.jadwalTesText);
                      setEditingJadwal(true);
                    }}
                  />
                )}
              </div>

              {!editingJadwal ? (
                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {jadwalList.map((step) => (
                    <div
                      key={step.tahap}
                      className="neu-surface-inset flex flex-col justify-between gap-2 rounded-2xl p-4"
                    >
                      <div className="space-y-1">
                        <span className="font-mono text-xs font-bold text-[#0B5D43] tabular-nums">
                          TAHAP {step.tahap}
                        </span>
                        <h3 className="font-serif text-base font-bold tracking-tight text-[#063A29]">
                          {step.judul}
                        </h3>
                        {step.detail && (
                          <p className="text-xs leading-relaxed text-slate-700">{step.detail}</p>
                        )}
                      </div>
                      {step.jadwal && (
                        <p className="font-mono border-t border-[#c4d0c9]/70 pt-2 text-[11px] font-semibold text-[#084B36] tabular-nums">
                          {step.jadwal}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setSavingBlock(true);
                    try {
                      await onSaveSettings({ jadwalTesText: draftJadwal });
                      setEditingJadwal(false);
                    } finally {
                      setSavingBlock(false);
                    }
                  }}
                  className="mt-4 space-y-3"
                >
                  <p className="text-[11px] text-slate-600">
                    Format per baris: <span className="font-mono font-semibold text-[#084B36]">Judul Tahap | Jadwal | Keterangan</span>
                  </p>
                  <textarea
                    rows={6}
                    value={draftJadwal}
                    onChange={(e) => setDraftJadwal(e.target.value)}
                    className="neu-input w-full px-3.5 py-2.5 text-xs leading-relaxed text-slate-800"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingJadwal(false)}
                      className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={savingBlock}
                      className="btn-emerald-3d inline-flex items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-bold"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Simpan</span>
                    </button>
                  </div>
                </form>
              )}
                </article>
              </CascadeCard>
            </div>
          </EmeraldSectionPanel>

          {/* Materi Ujian Masuk + Inline Edit */}
          <EmeraldSectionPanel step={2} className="no-print">
            <CascadeCard step={0}>
              <div className="neu-card p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <AmbientFloat delay={1.0} duration={4.4}>
                  <div className="neu-surface-inset flex h-10 w-10 items-center justify-center rounded-xl text-[#084B36]">
                    <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                </AmbientFloat>
                <div>
                  <h2 className="font-serif text-xl font-bold tracking-tight text-[#063A29] sm:text-2xl">
                    Materi Ujian Masuk & Penempatan Kelas
                  </h2>
                  <p className="text-xs text-slate-600">
                    Ujian dilaksanakan untuk memetakan kemampuan awal santri pada jenjang Tsanawiyah maupun Aliyah.
                  </p>
                </div>
              </div>
              {adminToken && !editingMateri && (
                <InlineEditButton
                  onClick={() => {
                    setDraftMateri(settings.materiUjianText);
                    setEditingMateri(true);
                  }}
                />
              )}
            </div>

            {!editingMateri ? (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {materiList.map((materi, idx) => (
                  <div
                    key={`${materi.kategori}-${idx}`}
                    className="neu-surface-inset rounded-2xl p-5"
                  >
                    <p className="font-mono text-xs font-bold text-[#0B5D43] tabular-nums">
                      0{idx + 1}.
                    </p>
                    <h3 className="font-serif mt-2 text-base font-bold tracking-tight text-[#063A29]">
                      {materi.kategori}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700">
                      {materi.deskripsi}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSavingBlock(true);
                  try {
                    await onSaveSettings({ materiUjianText: draftMateri });
                    setEditingMateri(false);
                  } finally {
                    setSavingBlock(false);
                  }
                }}
                className="mt-4 space-y-3"
              >
                <p className="text-[11px] text-slate-600">
                  Format per baris: <span className="font-mono font-semibold text-[#084B36]">Kategori Ujian | Deskripsi</span>
                </p>
                <textarea
                  rows={5}
                  value={draftMateri}
                  onChange={(e) => setDraftMateri(e.target.value)}
                  className="neu-input w-full px-3.5 py-2.5 text-xs leading-relaxed text-slate-800"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingMateri(false)}
                    className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={savingBlock}
                    className="btn-emerald-3d inline-flex items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-bold"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Simpan</span>
                  </button>
                </div>
              </form>
            )}
              </div>
            </CascadeCard>
          </EmeraldSectionPanel>

          {/* Status PSB Ditutup ATAU Formulir Pendaftaran Online ATAU Kartu Bukti 3D */}
          {!settings.psbDibuka && !submittedRecord ? (
            <EmeraldSectionPanel step={3}>
              <CascadeCard step={0}>
                <div className="neu-card p-8 text-center sm:p-12">
              <div className="mx-auto flex max-w-lg flex-col items-center space-y-4">
                <div className="neu-surface-inset flex h-14 w-14 items-center justify-center rounded-2xl text-[#084B36]">
                  <Lock className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif text-2xl font-bold tracking-tight text-[#063A29]">
                    Pendaftaran Santri Baru Sedang Ditutup
                  </h2>
                  {adminToken && !editingCloseMsg && (
                    <InlineEditButton
                      onClick={() => {
                        setDraftCloseMsg(settings.psbTutupPesan);
                        setEditingCloseMsg(true);
                      }}
                    />
                  )}
                </div>

                {!editingCloseMsg ? (
                  <p className="text-sm leading-relaxed text-slate-700">
                    {settings.psbTutupPesan}
                  </p>
                ) : (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setSavingBlock(true);
                      try {
                        await onSaveSettings({ psbTutupPesan: draftCloseMsg });
                        setEditingCloseMsg(false);
                      } finally {
                        setSavingBlock(false);
                      }
                    }}
                    className="w-full space-y-3 text-left"
                  >
                    <textarea
                      rows={3}
                      value={draftCloseMsg}
                      onChange={(e) => setDraftCloseMsg(e.target.value)}
                      className="neu-input w-full px-3.5 py-2.5 text-sm text-slate-800"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingCloseMsg(false)}
                        className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        disabled={savingBlock}
                        className="btn-emerald-3d rounded-xl px-3.5 py-1.5 text-xs font-bold"
                      >
                        Simpan Pesan
                      </button>
                    </div>
                  </form>
                )}
              </div>
                </div>
              </CascadeCard>
            </EmeraldSectionPanel>
          ) : !submittedRecord ? (
            <EmeraldSectionPanel
              step={3}
              id="formulir-psb"
              aria-labelledby="form-psb-heading"
            >
              <CascadeCard step={0}>
                <div className="neu-card p-6 sm:p-8 lg:p-10">
              <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#c4d0c9]/70 pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                    Formulir Resmi PSB Online
                  </p>
                  <h2
                    id="form-psb-heading"
                    className="font-serif mt-1 text-2xl font-bold tracking-tight text-[#063A29] sm:text-3xl"
                  >
                    Formulir Pendaftaran Santri Baru
                  </h2>
                </div>
                <p className="text-xs text-slate-600">
                  Data tersimpan ke sistem pondok & tabel <span className="font-mono font-semibold text-[#084B36]">psb_pendaftar</span>
                </p>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-6 rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
                >
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="nama_lengkap" className="block text-sm font-semibold text-[#063A29]">
                      Nama Lengkap Calon Santri <span className="text-[#0B5D43]">*</span>
                    </label>
                    <input
                      id="nama_lengkap"
                      type="text"
                      required
                      value={form.nama_lengkap}
                      onChange={(e) => handleFieldChange('nama_lengkap', e.target.value)}
                      placeholder="Sesuai Ijazah / Akta Kelahiran"
                      className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="nik" className="block text-sm font-semibold text-[#063A29]">
                      NIK (Nomor Induk Kependudukan) <span className="text-[#0B5D43]">*</span>
                    </label>
                    <input
                      id="nik"
                      type="text"
                      inputMode="numeric"
                      required
                      maxLength={16}
                      value={form.nik}
                      onChange={(e) => handleFieldChange('nik', e.target.value)}
                      placeholder="16 digit angka sesuai Kartu Keluarga"
                      className="neu-input font-mono w-full px-4 py-3 text-sm text-slate-800 tabular-nums placeholder:font-sans"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="tempat_lahir" className="block text-sm font-semibold text-[#063A29]">
                      Tempat Lahir <span className="text-[#0B5D43]">*</span>
                    </label>
                    <input
                      id="tempat_lahir"
                      type="text"
                      required
                      value={form.tempat_lahir}
                      onChange={(e) => handleFieldChange('tempat_lahir', e.target.value)}
                      placeholder="Contoh: Pekalongan"
                      className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="tanggal_lahir" className="block text-sm font-semibold text-[#063A29]">
                      Tanggal Lahir <span className="text-[#0B5D43]">*</span>
                    </label>
                    <input
                      id="tanggal_lahir"
                      type="date"
                      required
                      value={form.tanggal_lahir}
                      onChange={(e) => handleFieldChange('tanggal_lahir', e.target.value)}
                      className="neu-input font-mono w-full px-4 py-3 text-sm text-slate-800 tabular-nums"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="asal_sekolah" className="block text-sm font-semibold text-[#063A29]">
                      Asal Sekolah / Madrasah <span className="text-[#0B5D43]">*</span>
                    </label>
                    <input
                      id="asal_sekolah"
                      type="text"
                      required
                      value={form.asal_sekolah}
                      onChange={(e) => handleFieldChange('asal_sekolah', e.target.value)}
                      placeholder="Contoh: SD / MI / SMP / MTs ..."
                      className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="pilihan_kelas" className="block text-sm font-semibold text-[#063A29]">
                      Pilihan Kelas / Jenjang Madrasah <span className="text-[#0B5D43]">*</span>
                    </label>
                    <select
                      id="pilihan_kelas"
                      value={form.pilihan_kelas}
                      onChange={(e) => handleFieldChange('pilihan_kelas', e.target.value)}
                      className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                    >
                      {PILIHAN_KELAS_OPTIONS.map((kelas) => (
                        <option key={kelas} value={kelas} className="bg-[#E8EFEA] text-slate-800">
                          {kelas}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label htmlFor="alamat_lengkap" className="block text-sm font-semibold text-[#063A29]">
                      Alamat Lengkap <span className="text-[#0B5D43]">*</span>
                    </label>
                    <textarea
                      id="alamat_lengkap"
                      rows={3}
                      required
                      value={form.alamat_lengkap}
                      onChange={(e) => handleFieldChange('alamat_lengkap', e.target.value)}
                      placeholder="Jalan / Dusun, RT/RW, Desa/Kelurahan, Kecamatan, Kabupaten/Kota, Kode Pos"
                      className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="nama_wali" className="block text-sm font-semibold text-[#063A29]">
                      Nama Orang Tua / Wali <span className="text-[#0B5D43]">*</span>
                    </label>
                    <input
                      id="nama_wali"
                      type="text"
                      required
                      value={form.nama_wali}
                      onChange={(e) => handleFieldChange('nama_wali', e.target.value)}
                      placeholder="Nama lengkap Ayah / Ibu / Wali"
                      className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="no_wa_wali" className="block text-sm font-semibold text-[#063A29]">
                      No. WhatsApp Wali Aktif <span className="text-[#0B5D43]">*</span>
                    </label>
                    <input
                      id="no_wa_wali"
                      type="tel"
                      inputMode="tel"
                      required
                      value={form.no_wa_wali}
                      onChange={(e) => handleFieldChange('no_wa_wali', e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="neu-input font-mono w-full px-4 py-3 text-sm text-slate-800 tabular-nums placeholder:font-sans"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#c4d0c9]/70 pt-6">
                  <p className="text-xs text-slate-600">
                    Pastikan seluruh data sesuai dengan dokumen kependudukan sebelum dikirim.
                  </p>

                  <motion.button
                    type="submit"
                    data-motion-btn="true"
                    whileHover={{ y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.96 }}
                    transition={FIGMA_SPRING}
                    disabled={submitting}
                    className="btn-emerald-3d inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-2xl px-7 py-3 text-sm font-bold tracking-wide disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Menyimpan Data...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Kirim Formulir Pendaftaran</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
                </div>
              </CascadeCard>
            </EmeraldSectionPanel>
          ) : (
            <EmeraldSectionPanel
              step={3}
              id="kartu-bukti-pendaftaran"
              aria-labelledby="bukti-heading"
              className="space-y-6"
            >
              <CascadeCard step={0}>
                <div className="neu-card mx-auto max-w-3xl overflow-hidden p-6 sm:p-9">
                <div className="flex flex-col justify-between gap-5 border-b border-[#c4d0c9]/70 pb-6 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <LogoCrest
                      logoUrl={settings.logo_ponpes_url}
                      fallbackUrl={OFFICIAL_PONPES_LOGO_URL}
                      sizeClass="h-12 sm:h-14 w-auto object-contain"
                      embossed
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
                        Kartu Bukti Pendaftaran 3D
                      </p>
                      <h2
                        id="bukti-heading"
                        className="font-serif text-xl font-bold tracking-tight text-[#063A29] sm:text-2xl"
                      >
                        {PESANTREN_INFO.namaResmi}
                      </h2>
                      <p className="text-xs text-slate-600">{settings.alamatLengkap}</p>
                    </div>
                  </div>

                  <div className="neu-surface-inset rounded-2xl px-4 py-3 text-left sm:text-right">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                      Nomor Pendaftaran
                    </p>
                    <p className="font-mono mt-0.5 text-base font-bold text-[#084B36] tabular-nums">
                      {submittedRecord.no_pendaftaran}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#084B36]">
                    <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Pendaftaran berhasil tercatat
                    {submittedRecord.synced_to_supabase
                      ? ' & tersinkron real-time ke Supabase (psb_pendaftar)'
                      : ' pada sistem portal pondok'}
                  </span>
                  <span className="font-mono text-slate-600 tabular-nums">
                    {new Date(submittedRecord.created_at).toLocaleString('id-ID')}
                  </span>
                </div>

                <dl className="neu-surface-inset mt-5 grid grid-cols-1 gap-x-6 gap-y-4 rounded-2xl p-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-600">Nama Lengkap</dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#063A29]">
                      {submittedRecord.nama_lengkap}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-600">NIK</dt>
                    <dd className="font-mono mt-0.5 text-sm font-medium text-slate-800 tabular-nums">
                      {submittedRecord.nik}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-600">Tempat, Tanggal Lahir</dt>
                    <dd className="mt-0.5 text-sm text-slate-800">
                      {submittedRecord.tempat_lahir},{' '}
                      <span className="font-mono tabular-nums">{submittedRecord.tanggal_lahir}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-600">Asal Sekolah</dt>
                    <dd className="mt-0.5 text-sm text-slate-800">{submittedRecord.asal_sekolah}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-600">Pilihan Kelas / Jenjang</dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#084B36]">
                      {submittedRecord.pilihan_kelas}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-600">Nama Wali & No. WhatsApp</dt>
                    <dd className="mt-0.5 text-sm text-slate-800">
                      {submittedRecord.nama_wali}{' '}
                      <span className="font-mono font-semibold text-[#0B5D43] tabular-nums">
                        ({submittedRecord.no_wa_wali})
                      </span>
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-600">Alamat Lengkap</dt>
                    <dd className="mt-0.5 text-sm text-slate-700">
                      {submittedRecord.alamat_lengkap}
                    </dd>
                  </div>
                </dl>

                <div className="no-print mt-6 space-y-4 border-t border-[#c4d0c9]/70 pt-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <label htmlFor="pilih-wa-panitia" className="text-xs font-semibold text-slate-700">
                      Pilih Tujuan WhatsApp Panitia PSB:
                    </label>
                    <select
                      id="pilih-wa-panitia"
                      value={selectedPanitiaWa}
                      onChange={(e) => setSelectedPanitiaWa(e.target.value)}
                      className="neu-input px-3.5 py-2 text-xs font-medium text-slate-800"
                    >
                      <option value={settings.waPanitiaPutra || KONTAK_PANITIA[0].nomorWa}>
                        Panitia PSB Putra ({KONTAK_PANITIA[0].penanggungJawab})
                      </option>
                      <option value={settings.waPanitiaPutri || KONTAK_PANITIA[1].nomorWa}>
                        Panitia PSB Putri ({KONTAK_PANITIA[1].penanggungJawab})
                      </option>
                      <option value={settings.waSekretariat || KONTAK_PANITIA[2].nomorWa}>
                        Sekretariat Pondok
                      </option>
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <motion.a
                      data-motion-btn="true"
                      whileHover={{ y: -2, scale: 1.015 }}
                      whileTap={{ scale: 0.96 }}
                      transition={FIGMA_SPRING}
                      href={buildWhatsAppProofUrl(submittedRecord)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-emerald-3d inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl px-6 py-3 text-sm font-bold sm:flex-initial"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Kirim Bukti Daftar ke WA Panitia</span>
                    </motion.a>

                    <motion.button
                      type="button"
                      data-motion-btn="true"
                      whileHover={{ y: -2, scale: 1.015 }}
                      whileTap={{ scale: 0.96 }}
                      transition={FIGMA_SPRING}
                      onClick={() => window.print()}
                      className="btn-neu-3d inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap px-5 py-3 text-sm"
                    >
                      <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Cetak Kartu</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      data-motion-btn="true"
                      whileHover={{ y: -2, scale: 1.015 }}
                      whileTap={{ scale: 0.96 }}
                      transition={FIGMA_SPRING}
                      onClick={() => {
                        setSubmittedRecord(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="btn-neu-3d inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap px-4 py-2 text-xs"
                    >
                      <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Daftarkan Santri Lain</span>
                    </motion.button>
                  </div>
                </div>
              </div>
              </CascadeCard>
            </EmeraldSectionPanel>
          )}
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}

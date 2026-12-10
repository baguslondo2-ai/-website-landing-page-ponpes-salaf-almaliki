import { useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  UserCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { KONTAK_PANITIA, PESANTREN_INFO } from '../data/pesantrenData';
import type { PortalSettings } from '../types/portal';
import { InlineEditButton } from './InlineEditorControls';
import {
  AmbientFloat,
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  MagneticTiltCard,
  SplitText,
} from './SlowMoCascade';

interface KontakSectionProps {
  settings: PortalSettings;
  adminToken: string | null;
  onSaveSettings: (partial: Partial<PortalSettings>) => Promise<void>;
}

function formatWaDisplay(raw: string, fallbackDisplay: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return fallbackDisplay;
  if (digits.startsWith('62')) {
    return `+62 ${digits.slice(2, 5)}-${digits.slice(5, 9)}-${digits.slice(9)}`;
  }
  return `+${digits}`;
}

export function KontakSection({
  settings,
  adminToken,
  onSaveSettings,
}: KontakSectionProps) {
  const [editingAddress, setEditingAddress] = useState(false);
  const [draftAlamat, setDraftAlamat] = useState(settings.alamatLengkap);
  const [draftMapsUrl, setDraftMapsUrl] = useState(settings.googleMapsUrl);

  const [editingWa, setEditingWa] = useState(false);
  const [draftWaPutra, setDraftWaPutra] = useState(settings.waPanitiaPutra);
  const [draftWaPutri, setDraftWaPutri] = useState(settings.waPanitiaPutri);
  const [draftWaSekretariat, setDraftWaSekretariat] = useState(settings.waSekretariat);

  const [saving, setSaving] = useState(false);

  const resolveWaNumber = (id: string, fallback: string) => {
    if (id === 'putra') return settings.waPanitiaPutra || fallback;
    if (id === 'putri') return settings.waPanitiaPutri || fallback;
    if (id === 'sekretariat') return settings.waSekretariat || fallback;
    return fallback;
  };

  const handleSaveAddress = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({
        alamatLengkap: draftAlamat,
        googleMapsUrl: draftMapsUrl,
      });
      setEditingAddress(false);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveWa = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({
        waPanitiaPutra: draftWaPutra,
        waPanitiaPutri: draftWaPutri,
        waSekretariat: draftWaSekretariat,
      });
      setEditingWa(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      <EmeraldSectionPanel step={0}>
        <CascadeCard step={0}>
          <header className="neu-card space-y-3 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0B5D43]">
              Pusat Informasi & Layanan Wali Santri
            </p>
            <h1
              className="font-serif text-balance font-bold tracking-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
            >
              <SplitText text="Contact Person & Alamat Resmi Pondok" variant="dark" />
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Silakan hubungi panitia penerimaan santri baru atau sekretariat Pondok Pesantren Salaf Al Maliki Pekalongan untuk konsultasi langsung.
            </p>
          </header>
        </CascadeCard>
      </EmeraldSectionPanel>

      {/* Kartu Alamat Resmi & Tombol Google Maps + Inline Edit */}
      <EmeraldSectionPanel step={1}>
        <CascadeCard step={0}>
          <div className="neu-card p-6 sm:p-8 lg:p-10">
        {!editingAddress ? (
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="neu-surface-inset flex h-11 w-11 items-center justify-center rounded-xl text-[#084B36]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#0B5D43]">
                      Alamat Resmi Pesantren
                    </p>
                    <h2 className="font-serif text-xl font-bold tracking-tight text-[#063A29] sm:text-2xl">
                      {PESANTREN_INFO.namaResmi}
                    </h2>
                  </div>
                </div>
                {adminToken && (
                  <InlineEditButton
                    onClick={() => {
                      setDraftAlamat(settings.alamatLengkap);
                      setDraftMapsUrl(settings.googleMapsUrl);
                      setEditingAddress(true);
                    }}
                  />
                )}
              </div>

              <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                {settings.alamatLengkap}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                <span>Kota Pekalongan, Jawa Tengah</span>
                <span aria-hidden="true">·</span>
                <span>Jam Kunjungan & Sekretariat: 08:00 – 16:30 WIB</span>
              </div>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              <motion.a
                data-motion-btn="true"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                href={settings.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-emerald-3d group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl px-6 py-3.5 text-sm font-bold sm:w-auto"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Buka Google Maps</span>
                <ExternalLink
                  className="h-4 w-4 shrink-0 opacity-85 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSaveAddress} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">
                Alamat Lengkap Pesantren
              </label>
              <input
                type="text"
                required
                value={draftAlamat}
                onChange={(e) => setDraftAlamat(e.target.value)}
                className="neu-input w-full px-4 py-2.5 text-sm text-slate-800"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">
                Link Google Maps
              </label>
              <input
                type="url"
                required
                value={draftMapsUrl}
                onChange={(e) => setDraftMapsUrl(e.target.value)}
                className="neu-input font-mono w-full px-4 py-2.5 text-xs text-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingAddress(false)}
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
                <span>Simpan Alamat & Maps</span>
              </button>
            </div>
          </form>
        )}
          </div>
        </CascadeCard>
      </EmeraldSectionPanel>

      {/* Kartu Kontak WhatsApp Panitia Putra, Putri, & Sekretariat + Inline Edit */}
      <EmeraldSectionPanel step={2} aria-labelledby="wa-cards-heading" className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-emerald-200">
              Konsultasi &amp; Verifikasi PSB
            </p>
            <h2 id="wa-cards-heading" className="mt-0.5 font-serif text-2xl font-bold tracking-tight">
              <SplitText
                text="Layanan WhatsApp Resmi"
                variant="light"
                highlightWords={['WhatsApp', 'Resmi']}
              />
            </h2>
          </div>
          {adminToken && !editingWa && (
            <InlineEditButton
              label="Edit Nomor WA"
              onClick={() => {
                setDraftWaPutra(settings.waPanitiaPutra);
                setDraftWaPutri(settings.waPanitiaPutri);
                setDraftWaSekretariat(settings.waSekretariat);
                setEditingWa(true);
              }}
            />
          )}
        </div>

        {editingWa && (
          <form
            onSubmit={handleSaveWa}
            className="neu-card grid grid-cols-1 gap-4 p-5 sm:grid-cols-3"
          >
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">
                WA Panitia Putra (628...)
              </label>
              <input
                type="text"
                value={draftWaPutra}
                onChange={(e) => setDraftWaPutra(e.target.value)}
                className="neu-input font-mono w-full px-3.5 py-2 text-xs text-slate-800"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">
                WA Panitia Putri (628...)
              </label>
              <input
                type="text"
                value={draftWaPutri}
                onChange={(e) => setDraftWaPutri(e.target.value)}
                className="neu-input font-mono w-full px-3.5 py-2 text-xs text-slate-800"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#063A29]">
                WA Sekretariat (628...)
              </label>
              <input
                type="text"
                value={draftWaSekretariat}
                onChange={(e) => setDraftWaSekretariat(e.target.value)}
                className="neu-input font-mono w-full px-3.5 py-2 text-xs text-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2 sm:col-span-3">
              <button
                type="button"
                onClick={() => setEditingWa(false)}
                className="btn-neu-3d rounded-xl px-3 py-1.5 text-xs"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn-emerald-3d inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Simpan Nomor WA</span>
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {KONTAK_PANITIA.map((kontak, idx) => {
            const targetWa = resolveWaNumber(kontak.id, kontak.nomorWa).replace(/\D/g, '');
            const defaultMsg = encodeURIComponent(
              `Assalamu'alaikum warahmatullahi wabarakatuh. Saya ingin bertanya mengenai informasi Pondok Pesantren Salaf Al Maliki Pekalongan (${kontak.peran}).`
            );
            const waLink = `https://wa.me/${targetWa}?text=${defaultMsg}`;

            return (
              <CascadeCard key={kontak.id} step={idx} className="h-full">
                <MagneticTiltCard className="h-full">
                  <article
                    data-magnetic="true"
                    className="neu-card-interactive flex h-full flex-col justify-between gap-6 p-6"
                  >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold tracking-wider uppercase text-[#0B5D43]">
                          {kontak.peran}
                        </p>
                        <h3 className="font-serif mt-1 text-xl font-bold tracking-tight text-[#063A29]">
                          {kontak.penanggungJawab}
                        </h3>
                      </div>
                      <AmbientFloat delay={idx * 0.5} duration={4.5}>
                        <div className="neu-surface-inset flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#084B36]">
                          <UserCheck className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </AmbientFloat>
                    </div>

                  <p className="text-sm leading-relaxed text-slate-700">
                    {kontak.keterangan}
                  </p>

                  <div className="neu-surface-inset space-y-2 rounded-2xl p-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600">WhatsApp</span>
                      <span className="font-mono font-bold text-[#063A29] tabular-nums">
                        {formatWaDisplay(targetWa, kontak.nomorDisplay)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-[#c4d0c9]/70 pt-2">
                      <span className="inline-flex items-center gap-1.5 text-slate-600">
                        <Clock className="h-3.5 w-3.5 text-[#0B5D43]" aria-hidden="true" />
                        Layanan
                      </span>
                      <span className="font-mono font-medium text-slate-700 tabular-nums">
                        {kontak.jamLayanan}
                      </span>
                    </div>
                  </div>
                </div>

                <motion.a
                  data-motion-btn="true"
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.96 }}
                  transition={FIGMA_SPRING}
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-emerald-3d inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-5 py-3 text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Hubungi via WhatsApp</span>
                </motion.a>
                  </article>
                </MagneticTiltCard>
              </CascadeCard>
            );
          })}
        </div>
      </EmeraldSectionPanel>
    </div>
  );
}

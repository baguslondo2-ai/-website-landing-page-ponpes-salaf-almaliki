import { useState } from 'react';
import { Camera, Check, Loader2, Plus, Trash2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_PESANTREN_PATH } from '../data/pesantrenData';
import type { GaleriItem } from '../types/portal';
import { InlineEditButton, InlinePhotoBadge } from './InlineEditorControls';
import {
  AmbientFloat,
  CascadeCard,
  EmeraldSectionPanel,
  FIGMA_SPRING,
  MagneticTiltCard,
  SplitText,
} from './SlowMoCascade';

interface ActivityGalleryBlockProps {
  title: string;
  subtitle: string;
  items: GaleriItem[];
  defaultPhotoUrl?: string;
  adminToken: string | null;
  sectionStep?: number;
  onUpdateItems: (nextItems: GaleriItem[]) => Promise<void>;
}

export function ActivityGalleryBlock({
  title,
  subtitle,
  items,
  defaultPhotoUrl = HERO_PESANTREN_PATH,
  adminToken,
  sectionStep = 1,
  onUpdateItems,
}: ActivityGalleryBlockProps) {
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [draftCaption, setDraftCaption] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAdd = async () => {
    setSaving(true);
    try {
      await onUpdateItems([
        ...items,
        {
          url: defaultPhotoUrl,
          caption: 'Dokumentasi kegiatan santri Pondok Pesantren Salaf Al Maliki',
        },
      ]);
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoChange = async (idx: number, newUrl: string) => {
    const next = items.map((item, i) => (i === idx ? { ...item, url: newUrl } : item));
    await onUpdateItems(next);
  };

  const handleSaveCaption = async (idx: number) => {
    setSaving(true);
    try {
      const next = items.map((item, i) =>
        i === idx ? { ...item, caption: draftCaption.trim() || item.caption } : item
      );
      await onUpdateItems(next);
      setEditingIdx(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (idx: number) => {
    const next = items.filter((_, i) => i !== idx);
    await onUpdateItems(next);
  };

  return (
    <EmeraldSectionPanel step={sectionStep}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-200/20 pb-5">
        <div className="flex items-center gap-3">
          <AmbientFloat delay={0.3} duration={4.5}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200/35 bg-[#042B1F] text-emerald-200">
              <Camera className="h-5 w-5" aria-hidden="true" />
            </div>
          </AmbientFloat>
          <div>
            <h2 className="font-serif text-xl font-bold tracking-tight sm:text-2xl">
              <SplitText
                text={title}
                variant="light"
                highlightWords={['Galeri', 'Kegiatan', 'Santri']}
              />
            </h2>
            <p className="text-xs text-emerald-100/90">{subtitle}</p>
          </div>
        </div>

        {adminToken && (
          <motion.button
            type="button"
            data-motion-btn="true"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={FIGMA_SPRING}
            disabled={saving}
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-100/80 bg-[#E8EFEA] px-4 py-2 text-xs font-bold text-[#063A29] shadow-[0_8px_18px_rgba(2,27,19,0.35)]"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0B5D43]" />
            ) : (
              <Plus className="h-3.5 w-3.5 text-[#0B5D43]" />
            )}
            <span>Tambah Foto Kegiatan</span>
          </motion.button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="mt-6 text-sm text-emerald-100/90">
          Belum ada foto kegiatan yang ditambahkan pada galeri ini.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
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
                      src={item.url || defaultPhotoUrl}
                      alt={item.caption}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = defaultPhotoUrl;
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <InlinePhotoBadge
                    currentUrl={item.url}
                    label={`Foto Kegiatan ${idx + 1}`}
                    adminToken={adminToken}
                    positionClass="top-3 right-3"
                    onSaveUrl={(url) => handlePhotoChange(idx, url)}
                  />
                </div>
              </div>

              <figcaption className="p-4">
                {editingIdx === idx ? (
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
                        onClick={() => setEditingIdx(null)}
                        className="btn-neu-3d inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px]"
                      >
                        <X className="h-3 w-3" />
                        <span>Batal</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveCaption(idx)}
                        disabled={saving}
                        className="btn-emerald-3d inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold"
                      >
                        <Check className="h-3 w-3" />
                        <span>Simpan</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs leading-relaxed text-slate-700">{item.caption}</p>
                    {adminToken && (
                      <div className="flex shrink-0 items-center gap-1">
                        <InlineEditButton
                          label="Edit"
                          onClick={() => {
                            setDraftCaption(item.caption);
                            setEditingIdx(idx);
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => handleDelete(idx)}
                          aria-label="Hapus foto kegiatan"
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
      )}
    </EmeraldSectionPanel>
  );
}

import { useState, type ChangeEvent } from 'react';
import { Check, Loader2, Pencil, Upload, X } from 'lucide-react';
import { motion } from 'motion/react';
import { FIGMA_SPRING } from './SlowMoCascade';

interface InlinePhotoBadgeProps {
  currentUrl: string;
  label: string;
  adminToken: string | null;
  onSaveUrl: (newUrl: string) => Promise<void>;
  positionClass?: string;
  popoverPlacement?: 'right-down' | 'left-down' | 'left-up';
  buttonLabel?: string;
}

export function InlinePhotoBadge({
  currentUrl,
  label,
  adminToken,
  onSaveUrl,
  positionClass = 'top-2.5 right-2.5',
  popoverPlacement = 'right-down',
  buttonLabel = '📷 Ganti Foto',
}: InlinePhotoBadgeProps) {
  const [editing, setEditing] = useState(false);
  const [draftUrl, setDraftUrl] = useState(currentUrl);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!adminToken) return null;

  const handleOpen = () => {
    setDraftUrl(currentUrl);
    setErrorMsg(null);
    setEditing(true);
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setErrorMsg('Gunakan file foto berformat JPG, PNG, atau WEBP.');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setErrorMsg('Ukuran foto maksimal 3 MB.');
      return;
    }

    setUploading(true);
    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Gagal membaca file foto.'));
        reader.readAsDataURL(file);
      });

      let uploadedUrl = base64Data;
      try {
        const res = await fetch('/api/upload-image', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({
            mimeType: file.type,
            base64Data,
          }),
        });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          const data = await res.json();
          if (data?.url) {
            uploadedUrl = data.url;
          }
        } else if (contentType.includes('application/json')) {
          const data = await res.json();
          if (data?.error) {
            throw new Error(data.error);
          }
        }
      } catch (uploadErr) {
        if (uploadErr instanceof Error && uploadErr.message !== 'Failed to fetch') {
          throw uploadErr;
        }
      }

      setDraftUrl(uploadedUrl);
      await onSaveUrl(uploadedUrl);
      setEditing(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal mengunggah foto.');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    const trimmed = draftUrl.trim();
    if (!trimmed) {
      setErrorMsg('URL foto tidak boleh kosong.');
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    try {
      await onSaveUrl(trimmed);
      setEditing(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menyimpan foto.');
    } finally {
      setSaving(false);
    }
  };

  const placementClass =
    popoverPlacement === 'left-up'
      ? 'left-0 bottom-full mb-2'
      : popoverPlacement === 'left-down'
        ? 'left-0 top-full mt-2'
        : 'right-2.5 top-11';

  return (
    <>
      <motion.button
        type="button"
        data-motion-btn="true"
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        transition={FIGMA_SPRING}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleOpen();
        }}
        title={`Ganti ${label}`}
        className={`btn-emerald-3d no-print absolute z-20 inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-2.5 py-1 text-[11px] font-semibold ${positionClass}`}
      >
        <span>{buttonLabel}</span>
      </motion.button>

      {editing && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`neu-card no-print absolute z-30 w-72 max-w-[85vw] p-3.5 ${placementClass}`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#063A29]">
              Ubah {label}
            </span>
            <button
              type="button"
              onClick={() => setEditing(false)}
              aria-label="Tutup editor foto"
              className="rounded p-0.5 text-slate-600 hover:text-[#063A29]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {errorMsg && (
            <p className="mb-2 rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-[11px] font-medium text-rose-800">
              {errorMsg}
            </p>
          )}

          <div className="space-y-2.5">
            <input
              type="text"
              value={draftUrl}
              onChange={(e) => setDraftUrl(e.target.value)}
              placeholder="Tempel URL foto (https://...)"
              className="neu-input font-mono w-full px-2.5 py-1.5 text-[11px] text-slate-800"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="btn-neu-3d inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px]">
                {uploading ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Upload className="h-3 w-3" />
                )}
                <span>{uploading ? 'Mengunggah...' : 'Upload Foto'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileUpload}
                  disabled={uploading || saving}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving || uploading}
                className="btn-emerald-3d inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-bold disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Check className="h-3 w-3" />
                )}
                <span>Simpan</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface InlineEditButtonProps {
  onClick: () => void;
  label?: string;
}

export function InlineEditButton({ onClick, label = 'Edit' }: InlineEditButtonProps) {
  return (
    <motion.button
      type="button"
      data-motion-btn="true"
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      transition={FIGMA_SPRING}
      onClick={onClick}
      className="btn-neu-3d no-print inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-[11px]"
    >
      <Pencil className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </motion.button>
  );
}

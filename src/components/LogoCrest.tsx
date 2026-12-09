import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { isLegacyOrEmptyLogoUrl, OFFICIAL_PONPES_LOGO_URL } from '../data/pesantrenData';

interface LogoCrestProps {
  logoUrl: string;
  fallbackUrl?: string;
  sizeClass?: string;
  alt?: string;
  embossed?: boolean;
  variant?: 'header' | 'light';
}

export function LogoCrest({
  logoUrl,
  fallbackUrl = OFFICIAL_PONPES_LOGO_URL,
  sizeClass = 'h-8 sm:h-10 w-auto',
  alt = 'Logo Resmi Pondok Pesantren Salaf Al Maliki Pekalongan',
  embossed = false,
  variant = 'light',
}: LogoCrestProps) {
  const resolveSrc = (candidate: string) =>
    isLegacyOrEmptyLogoUrl(candidate) ? fallbackUrl : candidate;

  const [src, setSrc] = useState<string>(() => resolveSrc(logoUrl));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    setSrc(resolveSrc(logoUrl));
  }, [logoUrl, fallbackUrl]);

  const handleError = () => {
    if (src !== fallbackUrl) {
      setSrc(fallbackUrl);
    } else {
      setFailed(true);
    }
  };

  if (variant === 'header') {
    return (
      <div className="relative flex shrink-0 items-center">
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={handleError}
            className={`${sizeClass} shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(2,27,19,0.45)]`}
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/35 bg-[#084B36] text-white">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl px-3 py-1.5 ${
        embossed
          ? 'border border-white/80 bg-[#E8EFEA] shadow-[8px_8px_16px_#c4d0c9,-8px_-8px_16px_#ffffff]'
          : 'border border-white/75 bg-[#E8EFEA] shadow-[4px_4px_10px_#c4d0c9,-4px_-4px_10px_#ffffff]'
      }`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={handleError}
          className={`${sizeClass} shrink-0 object-contain`}
        />
      ) : (
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0E7454] to-[#084B36] text-white">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

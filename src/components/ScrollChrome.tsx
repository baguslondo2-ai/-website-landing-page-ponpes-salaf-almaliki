import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollChromeProps {
  visible?: boolean;
}

export function ScrollChrome({ visible = true }: ScrollChromeProps) {
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollChrome = () => {
      rafId = null;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrollTop / maxScroll));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const shouldShow = scrollTop > 280;
      setShowBackToTop((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollChrome);
    };

    updateScrollChrome();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Indikator Progres Baca Hijau Emerald Tipis di Atas Layar */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#10B981] via-[#0E7454] to-[#053526] will-change-transform"
        />
      </div>

      {/* Tombol Melayang Neumorphism Back-to-Top di Sudut Kanan Bawah */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Kembali ke atas halaman"
        title="Kembali ke atas"
        className={`no-print neu-surface-raised fixed right-4 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full text-[#084B36] transition-[opacity,transform] duration-300 ease-out hover:-translate-y-1 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D43] sm:right-6 sm:bottom-6 ${
          showBackToTop
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-3 scale-90 opacity-0'
        }`}
      >
        <ArrowUp className="h-4.5 w-4.5" aria-hidden="true" />
      </button>
    </>
  );
}

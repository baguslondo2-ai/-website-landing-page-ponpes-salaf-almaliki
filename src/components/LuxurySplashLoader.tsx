import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react';
import { isLegacyOrEmptyLogoUrl, OFFICIAL_NAVBAR_LOGO_URL } from '../data/pesantrenData';
import { GoldBatikIslamicPattern } from './SlowMoCascade';

export type IntroStage = 'loading' | 'flying' | 'expanding' | 'ready';

interface LuxurySplashLoaderProps {
  logoUrl: string;
  stage: IntroStage;
  onAdvanceStage: (nextStage: IntroStage) => void;
}

const LOGO_FLIGHT_TRANSITION = {
  duration: 1.35,
  ease: [0.16, 1, 0.3, 1] as const,
};

function computeLogoFlightTarget(): { y: number; scale: number } {
  if (typeof window === 'undefined') {
    return { y: -400, scale: 0.2 };
  }
  const w = window.innerWidth;
  const h = window.innerHeight;
  // Breakpoint Tailwind: <640px (h-28 -> h-7), 640-767px (h-36 -> h-8), >=768px (h-40 -> h-8)
  const splashHeight = w >= 768 ? 160 : w >= 640 ? 144 : 112;
  const navLogoHeight = w >= 640 ? 32 : 28;
  const navPillCenterY = (w >= 640 ? 16 : 12) + 23;
  return {
    y: navPillCenterY - h / 2,
    scale: navLogoHeight / splashHeight,
  };
}

export function LuxurySplashLoader({
  logoUrl,
  stage,
  onAdvanceStage,
}: LuxurySplashLoaderProps) {
  const resolvedLogoSrc = isLegacyOrEmptyLogoUrl(logoUrl)
    ? OFFICIAL_NAVBAR_LOGO_URL
    : logoUrl;

  const [imgSrc, setImgSrc] = useState(resolvedLogoSrc);
  const [flightTarget, setFlightTarget] = useState<{ y: number; scale: number }>(() =>
    computeLogoFlightTarget()
  );

  const progress = useMotionValue(0);
  const scaleX = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    setImgSrc(resolvedLogoSrc);
  }, [resolvedLogoSrc]);

  useEffect(() => {
    if (stage === 'ready') return;
    const syncTarget = () => setFlightTarget(computeLogoFlightTarget());
    syncTarget();
    window.addEventListener('resize', syncTarget);
    return () => window.removeEventListener('resize', syncTarget);
  }, [stage]);

  // Tahap 1 ('loading', 0s – 1.2s): Garis putih bersih terisi penuh lalu masuk tahap 'flying'
  useEffect(() => {
    if (stage !== 'loading') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      progress.set(100);
      const fastTimer = window.setTimeout(() => onAdvanceStage('ready'), 40);
      return () => window.clearTimeout(fastTimer);
    }

    let stageTimer: number | undefined;
    const controls = animate(progress, 100, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
      onComplete: () => {
        stageTimer = window.setTimeout(() => onAdvanceStage('flying'), 50);
      },
    });

    return () => {
      controls.stop();
      if (stageTimer !== undefined) {
        window.clearTimeout(stageTimer);
      }
    };
  }, [stage, progress, onAdvanceStage]);

  // Tahap 2 ('flying', 1.2s – 2.55s): Tirai batik terbelah + logo besar mengecil meluncur ke kapsul navbar (1.35s)
  useEffect(() => {
    if (stage !== 'flying') return;
    const expandTimer = window.setTimeout(() => onAdvanceStage('expanding'), 1350);
    return () => window.clearTimeout(expandTimer);
  }, [stage, onAdvanceStage]);

  // Tahap 3 ('expanding', 2.55s – 4.4s): Navbar melebar (1.4s) + dashboard mekar lingkaran (1.85s) -> 'ready'
  useEffect(() => {
    if (stage !== 'expanding') return;
    const readyTimer = window.setTimeout(() => onAdvanceStage('ready'), 1850);
    return () => window.clearTimeout(readyTimer);
  }, [stage, onAdvanceStage]);

  // Kunci scroll selama intro agar pusat lingkaran (50% 34px) selalu tepat di posisi ikon navbar
  useEffect(() => {
    if (stage === 'ready') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [stage]);

  if (stage === 'ready') return null;

  const isCurtainOpen = stage !== 'loading';
  const showFloatingLogo = stage === 'loading' || stage === 'flying';

  return (
    <>
      {/* LAPISAN TIRAI PEMBUKA (z-[9990]): Di bawah Logo (z-[9999]), Hijau Emerald 3D + Batik Pekalongan Emas + Aurora 60 FPS */}
      <div
        aria-hidden="true"
        className={`no-print fixed inset-0 z-[9990] overflow-hidden ${
          stage === 'loading' ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Panel Tirai Atas */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isCurtainOpen ? '-100%' : '0%' }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-0 h-[calc(50%+1px)] overflow-hidden border-b-2 border-amber-300/70 bg-gradient-to-br from-[#0E7454] via-[#07422F] to-[#031F16] shadow-[inset_0_0_60px_rgba(0,0,0,0.6),0_4px_20px_rgba(251,191,36,0.28)] will-change-transform"
        >
          {/* Pendaran Aurora Emerald-Emas Bergerak Halus (60 FPS GPU Transform) */}
          <motion.div
            aria-hidden="true"
            animate={{
              x: ['-8%', '8%', '-8%'],
              y: ['-6%', '6%', '-6%'],
              scale: [0.96, 1.08, 0.96],
              opacity: [0.65, 1, 0.65],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-12 bg-[radial-gradient(ellipse_at_50%_65%,rgba(251,191,36,0.24)_0%,rgba(16,185,129,0.2)_42%,transparent_72%)] will-change-transform"
          />
          <GoldBatikIslamicPattern className="opacity-25" />
        </motion.div>

        {/* Panel Tirai Bawah */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isCurtainOpen ? '100%' : '0%' }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 bottom-0 h-[calc(50%+1px)] overflow-hidden border-t-2 border-amber-300/70 bg-gradient-to-br from-[#0E7454] via-[#07422F] to-[#031F16] shadow-[inset_0_0_60px_rgba(0,0,0,0.6),0_-4px_20px_rgba(251,191,36,0.28)] will-change-transform"
        >
          {/* Pendaran Aurora Emerald-Emas Bergerak Halus (60 FPS GPU Transform) */}
          <motion.div
            aria-hidden="true"
            animate={{
              x: ['8%', '-8%', '8%'],
              y: ['6%', '-6%', '6%'],
              scale: [1.06, 0.94, 1.06],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-12 bg-[radial-gradient(ellipse_at_50%_35%,rgba(251,191,36,0.24)_0%,rgba(16,185,129,0.2)_42%,transparent_72%)] will-change-transform"
          />
          <GoldBatikIslamicPattern className="opacity-25" />
        </motion.div>
      </div>

      {/* LAPISAN LOGO BEBAS PALING ATAS (z-[9999]): Sepenuhnya di luar DOM tirai atas/bawah dengan animasi transform langsung (tanpa layoutId) */}
      <div
        role="status"
        aria-live="polite"
        aria-label="Memuat portal pondok pesantren"
        className="no-print pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center overflow-visible px-6"
      >
        {showFloatingLogo && (
          <div className="relative flex items-center justify-center overflow-visible">
            {/* Pendaran Cahaya Emas di Belakang Logo (Hanya saat loading) */}
            <AnimatePresence>
              {stage === 'loading' && (
                <motion.div
                  key="splash-gold-halo"
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: [0.75, 1, 0.75], scale: [0.95, 1.08, 0.95] }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.42)_0%,rgba(245,158,11,0.16)_44%,transparent_72%)] will-change-transform"
                />
              )}
            </AnimatePresence>

            {/* Logo Besar 3D Hidup -> Mengecil & Meluncur via Transform Langsung (y & scale) */}
            <motion.div
              animate={
                stage === 'loading'
                  ? { scale: [0.96, 1.03, 1], y: [0, -6, 0] }
                  : { scale: 1, y: 0 }
              }
              transition={
                stage === 'loading'
                  ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative flex items-center justify-center overflow-visible will-change-transform"
            >
              <motion.img
                src={imgSrc}
                alt="Logo Pondok Pesantren Salaf Al Maliki"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (imgSrc !== OFFICIAL_NAVBAR_LOGO_URL) {
                    setImgSrc(OFFICIAL_NAVBAR_LOGO_URL);
                  }
                }}
                initial={{ y: 0, scale: 1 }}
                animate={
                  stage === 'flying'
                    ? { y: flightTarget.y, scale: flightTarget.scale }
                    : { y: 0, scale: 1 }
                }
                transition={LOGO_FLIGHT_TRANSITION}
                className="relative z-10 h-28 w-auto object-contain drop-shadow-[0_18px_35px_rgba(2,20,14,0.85)] will-change-transform sm:h-36 md:h-40"
              />

              {/* Kilauan Cahaya Tipis Melintas di Permukaan Logo saat loading */}
              {stage === 'loading' && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 z-20 overflow-hidden rounded-full"
                >
                  <motion.span
                    initial={{ x: '-140%' }}
                    animate={{ x: '160%' }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      repeatDelay: 1.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block h-full w-1/2 -skew-x-24 bg-gradient-to-r from-transparent via-amber-100/50 to-transparent will-change-transform"
                  />
                </span>
              )}
            </motion.div>

            {/* Garis Progress Bar Putih Bersih Menyala di Bawah Logo (Tanpa Menggeser Titik Tengah Logo) */}
            <AnimatePresence>
              {stage === 'loading' && (
                <motion.div
                  key="splash-white-track"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-full mt-7"
                >
                  <div className="h-1 w-52 overflow-hidden rounded-full bg-white/15 sm:w-72">
                    <motion.div
                      style={{ scaleX }}
                      className="h-full w-full origin-left rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.85)] will-change-transform"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </>
  );
}

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from 'motion/react';

export const FIGMA_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 24,
};

interface EmeraldSectionPanelProps extends Omit<HTMLMotionProps<'section'>, 'children'> {
  children: ReactNode;
  step?: number;
  index?: number;
  className?: string;
}

/**
 * Wadah Section Hijau Emerald 3D Berlapis (#084B36) dengan pendaran cahaya radial hidup
 * di lapisan belakang serta fisika pegas presisi Figma (60 FPS).
 */
export function EmeraldSectionPanel({
  children,
  step = 0,
  index,
  className = '',
  ...rest
}: EmeraldSectionPanelProps) {
  const prefersReduced = useReducedMotion();
  const effectiveIndex = Math.max(0, index ?? step);

  const tokens = className.split(/\s+/).filter(Boolean);
  const innerSpacingClasses = tokens.filter((t) => /^space-y-/.test(t)).join(' ');
  const outerClasses = tokens.filter((t) => !/^space-y-/.test(t)).join(' ');

  return (
    <motion.section
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        ...FIGMA_SPRING,
        delay: Math.min(effectiveIndex, 3) * 0.08,
      }}
      className={`relative overflow-hidden rounded-[2rem] border-t border-l border-emerald-300/35 border-b-[4px] border-b-[#021B13] bg-gradient-to-br from-[#0D6E4F] via-[#084B36] to-[#042B1F] p-4 shadow-[0_20px_50px_rgba(3,30,21,0.28)] sm:p-8 will-change-[transform,opacity] ${outerClasses}`}
      {...rest}
    >
      {/* Pendaran cahaya radial hijau zamrud terang/emas lembut yang bergeser perlahan */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                opacity: [0.35, 0.65, 0.35],
                scale: [1, 1.08, 1],
                x: ['-4%', '4%', '-4%'],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-28 left-1/2 z-0 h-80 w-[34rem] -translate-x-1/2 rounded-full will-change-[transform,opacity] sm:h-96 sm:w-[48rem]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(52, 211, 153, 0.34) 0%, rgba(251, 191, 36, 0.14) 46%, transparent 72%)',
        }}
      />

      <div className={`relative z-10 ${innerSpacingClasses}`}>{children}</div>
    </motion.section>
  );
}

interface CascadeCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  step?: number;
  index?: number;
  className?: string;
}

/**
 * Pembungkus Kartu Slow-Mo Stagger dengan Motion Spring Physics (stiffness: 260, damping: 24)
 * saat memasuki viewport.
 */
export function CascadeCard({
  children,
  step = 0,
  index,
  className = '',
  ...rest
}: CascadeCardProps) {
  const effectiveIndex = Math.max(0, index ?? step);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        ...FIGMA_SPRING,
        delay: Math.min(effectiveIndex, 8) * 0.08,
      }}
      className={`will-change-[transform,opacity] ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface AmbientFloatProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Efek Melayang Bernapas (Ambient Floating) 60 FPS menggunakan GPU transform Y.
 */
export function AmbientFloat({
  children,
  delay = 0,
  duration = 4.5,
  className = '',
}: AmbientFloatProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface MagneticTiltCardProps {
  children: ReactNode;
  className?: string;
  radiusClass?: string;
}

/**
 * Wrapper Interaktif 3D Magnetic Tilt (rotateX/Y maks ±4deg) + Cursor Emerald Spotlight
 * + Tactile Touch Tap (whileTap scale 0.97) berbasis MotionValue (zero re-render, 60 FPS).
 */
export function MagneticTiltCard({
  children,
  className = '',
  radiusClass = 'rounded-2xl',
}: MagneticTiltCardProps) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });
  const smoothOpacity = useSpring(spotOpacity, { stiffness: 260, damping: 24 });

  const spotlightBackground = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, rgba(16, 185, 129, 0.2), rgba(52, 211, 153, 0.06) 45%, transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5; // -0.5 .. 0.5
    const ny = y / rect.height - 0.5; // -0.5 .. 0.5

    rawRotateY.set(Math.max(-4, Math.min(4, nx * 8)));
    rawRotateX.set(Math.max(-4, Math.min(4, -ny * 8)));
    spotX.set(x);
    spotY.set(y);
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    spotOpacity.set(0);
  };

  return (
    <div style={{ perspective: 950 }} className={className}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={prefersReduced ? undefined : { y: -6 }}
        whileTap={{ scale: 0.97 }}
        transition={FIGMA_SPRING}
        className={`relative h-full will-change-transform ${radiusClass}`}
      >
        {children}

        {/* Kilauan Cahaya Emerald Lembut Mengikuti Kursor */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{
              opacity: smoothOpacity,
              background: spotlightBackground,
            }}
            className={`pointer-events-none absolute inset-0 z-20 ring-1 ring-inset ring-emerald-400/35 ${radiusClass}`}
          />
        )}
      </motion.div>
    </div>
  );
}

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/**
 * Angka Statistik Berhitung Otomatis (0 -> angka target) saat terlihat di layar.
 */
export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  className = '',
}: AnimatedCounterProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState<number>(() => (prefersReduced ? value : 0));

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (!inView) return;

    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {displayValue.toLocaleString('id-ID')}
      {suffix}
    </span>
  );
}

interface LivePulseBadgeProps {
  label: string;
  variant?: 'emerald' | 'light';
  className?: string;
}

/**
 * Lencana status aktif dengan titik indikator hijau berdenyut lembut (animate-ping).
 */
export function LivePulseBadge({
  label,
  variant = 'emerald',
  className = '',
}: LivePulseBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase shadow-sm ${
        variant === 'light'
          ? 'border border-emerald-300/60 bg-emerald-50 text-[#064E3B]'
          : 'bg-[#064E3B] text-white'
      } ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </span>
      <span>{label}</span>
    </span>
  );
}

/**
 * Indikator progres gulir tipis di puncak layar (GPU transform scaleX, 60 FPS).
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const scrollable = Math.max(0, doc.scrollHeight - window.innerHeight);
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-[#064E3B]/10"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#064E3B] via-[#10B981] to-amber-300 shadow-[0_0_8px_rgba(16,185,129,0.5)] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

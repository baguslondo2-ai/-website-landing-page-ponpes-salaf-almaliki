import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import Tilt from 'react-parallax-tilt';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from 'motion/react';

export const FIGMA_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 24,
};

interface GoldBatikIslamicPatternProps {
  className?: string;
}

/**
 * Pola Ornamen Motif Batik Pekalongan (Kawung, Jlamprang, Sulur) & Bintang Geometris Islami
 * berwarna emas cerah (#FBBF24 / #FDE68A) dengan ketebalan garis presisi (strokeWidth="1.4", 60 FPS).
 */
export function GoldBatikIslamicPattern({
  className = 'opacity-[0.14]',
}: GoldBatikIslamicPatternProps) {
  const uid = useId();
  const patternId = `islamic-batik-${uid.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={patternId}
          width="112"
          height="112"
          patternUnits="userSpaceOnUse"
        >
          {/* Bintang Segi Delapan Islami (Rub el Hizb) Emas Cerah */}
          <rect
            x="33"
            y="33"
            width="46"
            height="46"
            fill="#FBBF24"
            fillOpacity="0.1"
            stroke="#FBBF24"
            strokeWidth="1.5"
          />
          <rect
            x="33"
            y="33"
            width="46"
            height="46"
            transform="rotate(45 56 56)"
            fill="#FDE68A"
            fillOpacity="0.08"
            stroke="#FDE68A"
            strokeWidth="1.4"
          />

          {/* Bingkai Oktagonal Halus di Sekeliling Bintang */}
          <circle
            cx="56"
            cy="56"
            r="34"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.4"
            strokeDasharray="3 4"
          />

          {/* Kembang Kawung Batik Pekalongan di Pusat Bintang */}
          <ellipse
            cx="56"
            cy="45"
            rx="3.8"
            ry="8"
            fill="#FDE68A"
            fillOpacity="0.28"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <ellipse
            cx="56"
            cy="67"
            rx="3.8"
            ry="8"
            fill="#FDE68A"
            fillOpacity="0.28"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <ellipse
            cx="45"
            cy="56"
            rx="8"
            ry="3.8"
            fill="#FDE68A"
            fillOpacity="0.28"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <ellipse
            cx="67"
            cy="56"
            rx="8"
            ry="3.8"
            fill="#FDE68A"
            fillOpacity="0.28"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <circle cx="56" cy="56" r="3.8" fill="#FDE68A" stroke="#FBBF24" strokeWidth="1.4" />

          {/* Sulur & Lengkungan Arabesque Batik Pekalongan */}
          <path
            d="M0 56 Q28 28 56 0 Q84 28 112 56 Q84 84 56 112 Q28 84 0 56 Z"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <path
            d="M12 12 C28 8, 38 20, 29 33 M100 12 C84 8, 74 20, 83 33 M12 100 C28 104, 38 92, 29 79 M100 100 C84 104, 74 92, 83 79"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Kisi Jlamprang Batik di Sudut Ubin */}
          <circle
            cx="0"
            cy="0"
            r="19"
            fill="#FBBF24"
            fillOpacity="0.08"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <circle
            cx="112"
            cy="0"
            r="19"
            fill="#FBBF24"
            fillOpacity="0.08"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <circle
            cx="0"
            cy="112"
            r="19"
            fill="#FBBF24"
            fillOpacity="0.08"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <circle
            cx="112"
            cy="112"
            r="19"
            fill="#FBBF24"
            fillOpacity="0.08"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <circle cx="56" cy="10" r="2.6" fill="#FDE68A" />
          <circle cx="56" cy="102" r="2.6" fill="#FDE68A" />
          <circle cx="10" cy="56" r="2.6" fill="#FDE68A" />
          <circle cx="102" cy="56" r="2.6" fill="#FDE68A" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

interface EmeraldSectionPanelProps extends Omit<HTMLMotionProps<'section'>, 'children'> {
  children: ReactNode;
  step?: number;
  index?: number;
  className?: string;
}

/**
 * Wadah Section Hijau Emerald 3D Berlapis (#084B36) dengan paduan ukiran bingkai emas,
 * motif batik Pekalongan & geometris Islami emas cerah, serta bayangan 3D mendalam.
 */
export function EmeraldSectionPanel({
  children,
  step = 0,
  index,
  className = '',
  ...rest
}: EmeraldSectionPanelProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const batikY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-25, 25]
  );

  const effectiveIndex = Math.max(0, index ?? step);

  const tokens = className.split(/\s+/).filter(Boolean);
  const innerSpacingClasses = tokens.filter((t) => /^space-y-/.test(t)).join(' ');
  const outerClasses = tokens.filter((t) => !/^space-y-/.test(t)).join(' ');

  return (
    <motion.section
      ref={sectionRef}
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        ...FIGMA_SPRING,
        delay: Math.min(effectiveIndex, 3) * 0.08,
      }}
      className={`group/panel relative overflow-hidden rounded-[2.25rem] border-t-2 border-t-amber-300/70 border-l border-l-amber-300/60 border-r border-r-emerald-400/30 border-b-[7px] border-b-[#01100B] bg-gradient-to-br from-[#0F7A57] via-[#084B36] to-[#032218] p-4 ring-1 ring-inset ring-amber-300/25 shadow-[inset_0_2px_12px_rgba(255,255,255,0.12),0_35px_70px_-12px_rgba(2,20,14,0.82),0_18px_35px_-8px_rgba(217,119,6,0.24)] sm:p-8 will-change-[transform,opacity] ${outerClasses}`}
      {...rest}
    >
      {/* Animated Border Beam Emas Metalik Ramping (1.5px) di Pinggir Wadah Section Saat Hover */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="gold-beam-ring pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[2.25rem] p-[1.5px] opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100 group-focus-within/panel:opacity-100"
        >
          <div className="gold-beam-gradient bg-[conic-gradient(from_0deg,transparent_0%,transparent_72%,#F59E0B_84%,#FEF08A_92%,#D97706_97%,transparent_100%)]" />
        </div>
      )}

      {/* Lapisan Paralaks Ornamen Batik Pekalongan & Geometris Islami Emas (60 FPS) */}
      <motion.div
        aria-hidden="true"
        style={{ y: batikY }}
        className="pointer-events-none absolute -inset-y-8 inset-x-0 z-0 will-change-transform"
      >
        <GoldBatikIslamicPattern className="opacity-[0.14]" />
      </motion.div>

      {/* Ukiran Bingkai Garis Emas Tipis di Bagian Dalam Wadah */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 z-0 rounded-[1.65rem] ring-1 ring-inset ring-amber-300/25 sm:inset-3.5"
      />

      {/* Pendaran Cahaya Emas-Emerald Lembut di Sudut Kanan Atas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.16),transparent_60%)]"
      />

      {/* Kilauan Cahaya Radial Emas-Emerald Bernapas Halus */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                opacity: [0.42, 0.74, 0.42],
                scale: [1, 1.07, 1],
              }
        }
        transition={{
          duration: 7.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-24 -right-24 z-0 h-80 w-80 rounded-full will-change-[transform,opacity] sm:h-[26rem] sm:w-[26rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(252, 211, 77, 0.22) 0%, rgba(16, 185, 129, 0.18) 45%, transparent 72%)',
        }}
      />

      {/* Pendaran cahaya radial hijau zamrud lembut di bagian tengah atas */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                opacity: [0.28, 0.54, 0.28],
                scale: [1, 1.06, 1],
                x: ['-3%', '3%', '-3%'],
              }
        }
        transition={{
          duration: 8.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-28 left-1/2 z-0 h-72 w-[32rem] -translate-x-1/2 rounded-full will-change-[transform,opacity] sm:h-88 sm:w-[44rem]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(52, 211, 153, 0.24) 0%, rgba(251, 191, 36, 0.12) 48%, transparent 74%)',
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
  maxAngle?: number;
  scale?: number;
  glareMaxOpacity?: number;
  disabled?: boolean;
  showGoldBeam?: boolean;
}

/**
 * Wrapper Interaktif 3D Parallax Tilt (react-parallax-tilt) + Kilauan Emas Hangat (#FDE68A)
 * + Animated Gold Border Beam (#F59E0B -> #FEF08A -> #D97706) 60 FPS saat hover + Tactile Tap.
 */
export function MagneticTiltCard({
  children,
  className = '',
  radiusClass = 'rounded-2xl',
  maxAngle = 5,
  scale = 1.015,
  glareMaxOpacity = 0.28,
  disabled = false,
  showGoldBeam = true,
}: MagneticTiltCardProps) {
  const prefersReduced = useReducedMotion();
  const isInteractive = !prefersReduced && !disabled;

  const glareBorderRadius =
    radiusClass === 'rounded-[1.5rem]'
      ? '1.5rem'
      : radiusClass === 'rounded-[1.75rem]'
        ? '1.75rem'
        : radiusClass === 'rounded-xl'
          ? '0.75rem'
          : '1rem';

  return (
    <Tilt
      tiltEnable={isInteractive}
      tiltMaxAngleX={maxAngle}
      tiltMaxAngleY={maxAngle}
      perspective={1000}
      scale={isInteractive ? scale : 1}
      transitionSpeed={1100}
      transitionEasing="cubic-bezier(0.16, 1, 0.3, 1)"
      glareEnable={isInteractive}
      glareMaxOpacity={glareMaxOpacity}
      glareColor="#FDE68A"
      glarePosition="all"
      glareBorderRadius={glareBorderRadius}
      className={className}
    >
      <motion.div
        whileTap={disabled ? undefined : { scale: 0.98 }}
        transition={FIGMA_SPRING}
        className={`group/tilt relative h-full will-change-transform ${radiusClass}`}
      >
        {children}

        {/* Animated Border Beam Emas Metalik Ramping (1px) di Pinggir Kartu Saat Hover (60 FPS) */}
        {isInteractive && showGoldBeam && (
          <div
            aria-hidden="true"
            className={`gold-beam-ring pointer-events-none absolute inset-0 z-20 overflow-hidden p-[1px] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100 group-focus-within/tilt:opacity-100 ${radiusClass}`}
          >
            <div className="gold-beam-gradient bg-[conic-gradient(from_0deg,transparent_0%,transparent_72%,#F59E0B_84%,#FEF08A_92%,#D97706_97%,transparent_100%)]" />
          </div>
        )}
      </motion.div>
    </Tilt>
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

interface SplitTextProps {
  text: string;
  variant?: 'light' | 'dark';
  highlightWords?: string[];
  className?: string;
}

/**
 * Efek Split Text Muncul Per Kata Secara Tenang & Sinematik (Playfair Display font-serif, Anti-Transparan, 60 FPS).
 * - variant="light" (di atas Wadah Hijau Emerald 3D): text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] + aksen emas text-amber-300
 * - variant="dark" (di atas Kartu/Latar Neumorphism Terang #E8EFEA): text-[#053526]
 */
export function SplitText({
  text,
  variant = 'dark',
  highlightWords = [],
  className = '',
}: SplitTextProps) {
  const prefersReduced = useReducedMotion();
  const words = text.trim().split(/\s+/).filter(Boolean);
  const normalizedHighlights = new Set(
    highlightWords.map((w) => w.trim().toLowerCase()).filter(Boolean)
  );

  if (words.length === 0) return null;

  return (
    <span className={`font-serif font-bold tracking-tight ${className}`}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,:;!?()'"&]/g, '').toLowerCase();
        const isHighlighted =
          variant === 'light' &&
          (normalizedHighlights.has(cleanWord) || normalizedHighlights.has(word.toLowerCase()));

        const colorClass =
          variant === 'light'
            ? isHighlighted
              ? 'text-amber-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]'
              : 'text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]'
            : 'text-[#053526]';

        return (
          <motion.span
            key={`${index}-${word}`}
            initial={prefersReduced ? { y: 0, opacity: 1 } : { y: 26, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: prefersReduced ? 0 : 0.85,
              delay: prefersReduced ? 0 : 0.25 + index * 0.11,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`relative z-20 mr-2 inline-block pb-1 will-change-transform ${colorClass}`}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}

interface ParallaxLayerProps {
  children: ReactNode;
  offsetRange?: [number, number];
  className?: string;
}

/**
 * Lapisan Paralaks 3D Ringan (useScroll + useTransform GPU translate3d, zero re-render).
 */
export function ParallaxLayer({
  children,
  offsetRange = [15, -15],
  className = '',
}: ParallaxLayerProps) {
  const prefersReduced = useReducedMotion();
  const layerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: layerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : offsetRange
  );

  return (
    <div ref={layerRef} className={className}>
      <motion.div style={{ y }} className="flex h-full flex-col will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Indikator Garis Progres Scroll Emas-Emerald di puncak layar (useScroll + useSpring scaleX, 60 FPS).
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-[#064E3B]/15"
    >
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-[#084B36] via-[#F59E0B] to-[#FEF08A] shadow-[0_0_10px_rgba(245,158,11,0.55)] will-change-transform"
        style={{ scaleX: prefersReduced ? scrollYProgress : smoothScaleX }}
      />
    </div>
  );
}

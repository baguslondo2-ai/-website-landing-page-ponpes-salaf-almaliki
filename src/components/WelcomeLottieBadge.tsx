import { Lottie } from 'lottie-react';
import { useReducedMotion } from 'motion/react';

/**
 * Data animasi vektor Lottie ringan (Bintang Geometris Islami & Emas Al-Maliki, 60 FPS)
 * Disimpan inline agar instan tanpa ketergantungan jaringan eksternal.
 */
const WELCOME_LOTTIE_DATA = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 180,
  w: 64,
  h: 64,
  nm: 'AlMalikiWelcomeOrnament',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'OuterGoldStar',
      sr: 1,
      ks: {
        o: { a: 0, k: 92 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [90] },
            { t: 180, s: [90] },
          ],
        },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [94, 94, 100], e: [104, 104, 100] },
            { t: 90, s: [104, 104, 100], e: [94, 94, 100] },
            { t: 180, s: [94, 94, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          it: [
            {
              ty: 'sr',
              sy: 1,
              d: 1,
              pt: { a: 0, k: 8 },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 0 },
              ir: { a: 0, k: 18 },
              is: { a: 0, k: 0 },
              or: { a: 0, k: 27 },
              os: { a: 0, k: 0 },
              nm: 'Star8',
            },
            {
              ty: 'st',
              c: { a: 0, k: [0.96, 0.62, 0.04, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.2 },
              lc: 2,
              lj: 2,
              nm: 'GoldStroke',
            },
            {
              ty: 'fl',
              c: { a: 0, k: [0.99, 0.9, 0.54, 1] },
              o: { a: 0, k: 22 },
              nm: 'GoldSoftFill',
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
            },
          ],
          nm: 'StarGroup',
        },
      ],
      ip: 0,
      op: 180,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'InnerEmeraldDiamond',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [45], e: [-45] },
            { t: 180, s: [-45] },
          ],
        },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          it: [
            {
              ty: 'rc',
              d: 1,
              s: { a: 0, k: [20, 20] },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 3 },
              nm: 'DiamondRect',
            },
            {
              ty: 'st',
              c: { a: 0, k: [0.043, 0.365, 0.263, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.2 },
              lc: 2,
              lj: 2,
              nm: 'EmeraldStroke',
            },
            {
              ty: 'fl',
              c: { a: 0, k: [0.043, 0.365, 0.263, 1] },
              o: { a: 0, k: 16 },
              nm: 'EmeraldFill',
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
            },
          ],
          nm: 'DiamondGroup',
        },
      ],
      ip: 0,
      op: 180,
      st: 0,
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'CenterGoldOrb',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [75], e: [100] },
            { t: 90, s: [100], e: [75] },
            { t: 180, s: [75] },
          ],
        },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [82, 82, 100], e: [115, 115, 100] },
            { t: 90, s: [115, 115, 100], e: [82, 82, 100] },
            { t: 180, s: [82, 82, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          it: [
            {
              ty: 'el',
              d: 1,
              s: { a: 0, k: [9, 9] },
              p: { a: 0, k: [0, 0] },
              nm: 'CoreDot',
            },
            {
              ty: 'fl',
              c: { a: 0, k: [0.98, 0.75, 0.14, 1] },
              o: { a: 0, k: 100 },
              nm: 'GoldDotFill',
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
            },
          ],
          nm: 'OrbGroup',
        },
      ],
      ip: 0,
      op: 180,
      st: 0,
    },
  ],
};

interface WelcomeLottieBadgeProps {
  className?: string;
}

/**
 * Animasi vektor ringan (lottie-react) untuk bagian sambutan pengasuh pesantren.
 */
export function WelcomeLottieBadge({ className = 'h-11 w-11' }: WelcomeLottieBadgeProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`neu-surface-raised flex shrink-0 items-center justify-center rounded-xl p-1 ${className}`}
    >
      <Lottie
        src={WELCOME_LOTTIE_DATA}
        loop={false}
        autoplay={!prefersReduced}
        className="h-full w-full"
      />
    </div>
  );
}

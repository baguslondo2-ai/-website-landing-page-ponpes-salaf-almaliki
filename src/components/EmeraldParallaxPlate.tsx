import { useEffect, useRef } from 'react';

const registeredPlates = new Set<HTMLElement>();
let rafId: number | null = null;
let listenersAttached = false;

function updateAllPlates() {
  rafId = null;

  if (typeof window === 'undefined') return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const viewportCenter = window.innerHeight * 0.5;

  // 1. Batch all DOM geometry reads before writing transforms (zero layout thrashing)
  const measurements: Array<{ el: HTMLElement; offsetY: number }> = [];

  registeredPlates.forEach((el) => {
    if (reducedMotion) {
      measurements.push({ el, offsetY: 0 });
      return;
    }

    const host = el.parentElement;
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const elementCenter = rect.top + rect.height * 0.5;
    const delta = elementCenter - viewportCenter;
    const offsetY = Math.max(-18, Math.min(18, delta * 0.08));
    measurements.push({ el, offsetY });
  });

  // 2. Batch all GPU-composited transform writes
  for (const { el, offsetY } of measurements) {
    el.style.transform = `translate3d(8px, ${(8 + offsetY).toFixed(2)}px, 0)`;
  }
}

function scheduleUpdate() {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(updateAllPlates);
}

function attachListeners() {
  if (listenersAttached || typeof window === 'undefined') return;
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  listenersAttached = true;
}

function detachListenersIfEmpty() {
  if (!listenersAttached || registeredPlates.size > 0 || typeof window === 'undefined') return;
  window.removeEventListener('scroll', scheduleUpdate);
  window.removeEventListener('resize', scheduleUpdate);
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  listenersAttached = false;
}

interface EmeraldParallaxPlateProps {
  roundedClass?: string;
}

export function EmeraldParallaxPlate({
  roundedClass = 'rounded-[1.85rem]',
}: EmeraldParallaxPlateProps) {
  const plateRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = plateRef.current;
    if (!el) return;

    registeredPlates.add(el);
    attachListeners();
    scheduleUpdate();

    return () => {
      registeredPlates.delete(el);
      detachListenersIfEmpty();
    };
  }, []);

  return (
    <div
      ref={plateRef}
      aria-hidden="true"
      style={{ transform: 'translate3d(8px, 8px, 0)' }}
      className={`no-print pointer-events-none absolute -inset-1.5 -z-10 ${roundedClass} bg-gradient-to-br from-[#0E7454] to-[#053526] shadow-[0_14px_28px_rgba(5,53,38,0.2)] will-change-transform`}
    />
  );
}

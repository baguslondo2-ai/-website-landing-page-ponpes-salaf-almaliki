import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { Building2, Box, Image as ImageIcon } from 'lucide-react';
import { InlinePhotoBadge } from './InlineEditorControls';

const Spline = lazy(() => import('@splinetool/react-spline'));

export const DEFAULT_SPLINE_HERO_URL =
  'https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode';

interface SplineErrorBoundaryProps {
  children: ReactNode;
  onError: () => void;
}

interface SplineErrorBoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<SplineErrorBoundaryProps, SplineErrorBoundaryState> {
  constructor(props: SplineErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SplineErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function hasWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface HeroSplineSceneProps {
  sceneUrl?: string;
  fallbackPhotoUrl: string;
  adminToken: string | null;
  onSaveFallbackPhotoUrl: (url: string) => Promise<void>;
}

/**
 * Panggung Hero 3D Interaktif berbasis @splinetool/react-spline (lazy-loaded 60 FPS)
 * dengan fallback otomatis ke foto kompleks Pondok Pesantren jika WebGL/jaringan tidak tersedia.
 */
export function HeroSplineScene({
  sceneUrl = DEFAULT_SPLINE_HERO_URL,
  fallbackPhotoUrl,
  adminToken,
  onSaveFallbackPhotoUrl,
}: HeroSplineSceneProps) {
  const prefersReduced = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineFailed, setSplineFailed] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [showPhotoMode, setShowPhotoMode] = useState(false);

  useEffect(() => {
    setWebglReady(hasWebGLSupport());
  }, []);

  useEffect(() => {
    setHeroImgFailed(false);
  }, [fallbackPhotoUrl]);

  useEffect(() => {
    setSplineFailed(false);
    setSplineLoaded(false);
  }, [sceneUrl]);

  const canRenderSpline = Boolean(!prefersReduced && webglReady && !splineFailed && !showPhotoMode);

  return (
    <>
      {/* Foto Resmi Pesantren (Fallback Instan saat 3D loading / mode foto) */}
      {!heroImgFailed ? (
        <img
          src={fallbackPhotoUrl}
          alt="Kompleks Masjid dan Asrama Pondok Pesantren Salaf Al Maliki Pekalongan"
          referrerPolicy="no-referrer"
          onError={() => setHeroImgFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            canRenderSpline && splineLoaded ? 'opacity-25' : 'opacity-100'
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0B5D43] to-[#063A29]">
          <Building2 className="h-20 w-20 text-white/30" aria-hidden="true" />
        </div>
      )}

      {/* Gradien Latar Hijau Emerald Lembut agar Scene 3D Menyatu Harmonis */}
      {canRenderSpline && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B5D43]/45 via-[#063A29]/25 to-[#032218]/65"
        />
      )}

      {/* Kanvas 3D Interaktif Spline */}
      {canRenderSpline && (
        <SplineErrorBoundary onError={() => setSplineFailed(true)}>
          <Suspense fallback={null}>
            <div className="absolute inset-0 z-[2] h-full w-full">
              <Spline
                scene={sceneUrl}
                onLoad={() => setSplineLoaded(true)}
                className="h-full w-full"
              />
            </div>
          </Suspense>
        </SplineErrorBoundary>
      )}

      {/* Tombol Ganti Mode Tampilan Ringkas (3D Interaktif / Foto Pondok) */}
      {!prefersReduced && webglReady && !splineFailed && (
        <button
          type="button"
          onClick={() => setShowPhotoMode((prev) => !prev)}
          className="no-print absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-amber-300/45 bg-[#063A29]/85 px-3 py-1 text-[11px] font-semibold text-amber-100 shadow-md transition-colors duration-200 hover:bg-[#084B36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          title={showPhotoMode ? 'Tampilkan Scene 3D Interaktif' : 'Tampilkan Foto Pesantren'}
        >
          {showPhotoMode ? (
            <>
              <Box className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span>Lihat 3D</span>
            </>
          ) : (
            <>
              <ImageIcon className="h-3.5 w-3.5 text-emerald-200" aria-hidden="true" />
              <span>Foto Pondok</span>
            </>
          )}
        </button>
      )}

      <InlinePhotoBadge
        currentUrl={fallbackPhotoUrl}
        label="Foto Panggung Utama Hero"
        adminToken={adminToken}
        positionClass="top-3 right-3"
        onSaveUrl={onSaveFallbackPhotoUrl}
      />
    </>
  );
}

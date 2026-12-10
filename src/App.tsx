import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';
import { AdminLoginPage } from './components/AdminLoginPage';
import { BerandaSection } from './components/BerandaSection';
import { BeritaSection, NewsArticleReader } from './components/BeritaSection';
import { InlinePhotoBadge } from './components/InlineEditorControls';
import { KontakSection } from './components/KontakSection';
import { LogoCrest } from './components/LogoCrest';
import { type IntroStage, LuxurySplashLoader } from './components/LuxurySplashLoader';
import { Navbar } from './components/Navbar';
import { PendidikanSubPages } from './components/PendidikanSubPages';
import { PendaftaranSection } from './components/PendaftaranSection';
import { ProfilSection } from './components/ProfilSection';
import { ProfilSubPages } from './components/ProfilSubPages';
import { FIGMA_SPRING, GoldBatikIslamicPattern, ScrollProgressBar } from './components/SlowMoCascade';
import {
  DEFAULT_PORTAL_SETTINGS,
  OFFICIAL_PONPES_LOGO_URL,
  PESANTREN_INFO,
  isLegacyOrEmptyLogoUrl,
  mergePortalSettings,
} from './data/pesantrenData';
import {
  fetchPortalSettingsFromSupabase,
  isSupabaseConfigured,
  savePortalSettingsToSupabase,
  subscribePortalSettingsRealtime,
} from './lib/supabaseClient';
import type { MainTab, PortalSettings } from './types/portal';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('beranda');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [articleReturnTab, setArticleReturnTab] = useState<MainTab>('berita');
  const [settings, setSettings] = useState<PortalSettings>(DEFAULT_PORTAL_SETTINGS);
  const [totalPendaftar, setTotalPendaftar] = useState<number>(0);

  // RBAC state (token held strictly in React memory)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  // Koreografi 4 Tahap: 'loading' -> 'flying' -> 'expanding' -> 'ready'
  const [introStage, setIntroStage] = useState<IntroStage>('loading');

  const lenisRef = useRef<Lenis | null>(null);

  // Inisialisasi Lenis Silky Smooth Scroll (60 FPS)
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll otomatis ke puncak halaman menggunakan Lenis saat berpindah tab/artikel
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [activeTab, selectedArticleId]);

  const loadStats = useCallback(async () => {
    try {
      const res = await fetch('/api/pendaftar/stats');
      if (res.ok) {
        const data = await res.json();
        if (typeof data.totalPendaftar === 'number') {
          setTotalPendaftar(data.totalPendaftar);
        }
      }
    } catch {
      // Abaikan bila server sedang restart
    }
  }, []);

  useEffect(() => {
    let active = true;

    try {
      const legacyCacheKeys = [
        'logoUrl',
        'logoMadrasahUrl',
        'navbar_logo_url',
        'logo_ponpes_url',
        'logo_banom_url',
        'almaliki_portal_settings',
      ];
      for (const key of legacyCacheKeys) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Abaikan bila localStorage diblokir
    }

    fetch('/api/portal-settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Partial<PortalSettings> | null) => {
        if (active && data) {
          setSettings((prev) => mergePortalSettings(prev, data));
        }
      })
      .catch(() => {});

    fetchPortalSettingsFromSupabase().then((supaData) => {
      if (!active || !supaData) return;
      const rawSupa = supaData as Record<string, unknown>;
      const needsUpgrade =
        'logoUrl' in rawSupa ||
        'logoMadrasahUrl' in rawSupa ||
        isLegacyOrEmptyLogoUrl(supaData.navbar_logo_url) ||
        isLegacyOrEmptyLogoUrl(supaData.logo_ponpes_url) ||
        isLegacyOrEmptyLogoUrl(supaData.logo_banom_url);

      const upgraded = mergePortalSettings(DEFAULT_PORTAL_SETTINGS, supaData);
      setSettings(upgraded);

      if (needsUpgrade && isSupabaseConfigured()) {
        void savePortalSettingsToSupabase(upgraded);
      }
    });

    loadStats();

    const sse = new EventSource('/api/portal-settings/stream');
    sse.onmessage = (event) => {
      try {
        const incoming = JSON.parse(event.data) as Partial<PortalSettings>;
        if (active && incoming) {
          setSettings((prev) => mergePortalSettings(prev, incoming));
        }
      } catch {
        // Abaikan event non-JSON
      }
    };

    const unsubSupa = subscribePortalSettingsRealtime((incoming) => {
      if (active && incoming) {
        setSettings((prev) => mergePortalSettings(prev, incoming));
      }
    });

    return () => {
      active = false;
      sse.close();
      unsubSupa();
    };
  }, [loadStats]);

  const handleSelectTab = (tab: MainTab) => {
    setSelectedArticleId(null);
    setActiveTab(tab);
  };

  const handleOpenArticle = (articleId: string, fromTab: MainTab) => {
    setArticleReturnTab(fromTab);
    setSelectedArticleId(articleId);
    setActiveTab('berita');
  };

  const handleAuthenticated = (token: string) => {
    setAdminToken(token);
    setSelectedArticleId(null);
    setActiveTab('beranda');
  };

  const handleLogoutAdmin = () => {
    setAdminToken(null);
    if (activeTab === 'login') {
      setActiveTab('beranda');
    }
  };

  const handleSaveSettings = useCallback(
    async (partial: Partial<PortalSettings>) => {
      if (!adminToken) return;
      const merged: PortalSettings = mergePortalSettings(settings, partial);

      const res = await fetch('/api/portal-settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(merged),
      });

      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          setAdminToken(null);
          setActiveTab('login');
        }
        throw new Error(data?.error || 'Gagal menyimpan perubahan.');
      }

      const updated: PortalSettings = mergePortalSettings(DEFAULT_PORTAL_SETTINGS, data.settings);
      setSettings(updated);

      if (isSupabaseConfigured()) {
        await savePortalSettingsToSupabase(updated);
      }

      setSaveNotice('Perubahan tersimpan real-time.');
      setTimeout(() => setSaveNotice(null), 2500);
    },
    [adminToken, settings]
  );

  const activeArticle =
    selectedArticleId !== null
      ? settings.beritaItems.find((b) => b.id === selectedArticleId) || null
      : null;

  const pageKey = activeArticle ? `article-${activeArticle.id}` : `tab-${activeTab}`;

  const isWebsiteVisible = introStage === 'expanding' || introStage === 'ready';

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="relative flex min-h-screen flex-col bg-[#E8EFEA] text-slate-800">
          <LuxurySplashLoader
            logoUrl={settings.navbar_logo_url}
            stage={introStage}
            onAdvanceStage={setIntroStage}
          />

          {introStage === 'ready' && <ScrollProgressBar />}

          <Navbar
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            settings={settings}
            isAdmin={Boolean(adminToken)}
            adminToken={adminToken}
            introStage={introStage}
            onSaveNavbarLogo={(url) => handleSaveSettings({ navbar_logo_url: url })}
            onLogoutAdmin={handleLogoutAdmin}
          />

          <motion.div
            initial={{ clipPath: 'circle(0px at 50% 34px)', opacity: 0.4, scale: 0.98 }}
            animate={
              isWebsiteVisible
                ? {
                    clipPath: 'circle(160vmax at 50% 34px)',
                    opacity: 1,
                    scale: 1,
                    transitionEnd: { clipPath: 'none' },
                  }
                : { clipPath: 'circle(0px at 50% 34px)', opacity: 0.4, scale: 0.98 }
            }
            transition={{
              duration: 1.85,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="origin-top flex flex-1 flex-col will-change-[clip-path,transform,opacity]"
          >
            <AnimatePresence mode="wait">
              {activeTab === 'login' ? (
                <motion.div
                  key="view-login"
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={FIGMA_SPRING}
                  className="flex flex-1 flex-col"
                >
                  <AdminLoginPage
                    onAuthenticated={handleAuthenticated}
                    onCancel={() => handleSelectTab('beranda')}
                  />
                </motion.div>
              ) : (
            <motion.div
              key="view-portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={FIGMA_SPRING}
              className="flex flex-1 flex-col"
            >
              <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-24 pb-16 sm:px-6 sm:pt-28">
                <AnimatePresence>
                  {saveNotice && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={FIGMA_SPRING}
                      role="status"
                      className="neu-surface-raised no-print mb-6 rounded-2xl border border-[#0B5D43]/30 px-4 py-2.5 text-xs font-semibold text-[#063A29]"
                    >
                      {saveNotice}
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={pageKey}
                    initial={{ opacity: 0, y: 18, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.985 }}
                    transition={FIGMA_SPRING}
                  >
                    {activeArticle ? (
                      <NewsArticleReader
                        article={activeArticle}
                        relatedArticles={settings.beritaItems.filter(
                          (b) => b.id !== activeArticle.id
                        )}
                        returnLabel={
                          articleReturnTab === 'beranda'
                            ? 'Kembali ke Beranda'
                            : 'Kembali ke Daftar Berita'
                        }
                        onBack={() => {
                          setSelectedArticleId(null);
                          setActiveTab(articleReturnTab);
                        }}
                        onSelectArticle={(id) => {
                          setSelectedArticleId(id);
                        }}
                      />
                    ) : (
                      <>
                        {activeTab === 'beranda' && (
                          <BerandaSection
                            settings={settings}
                            totalPendaftar={totalPendaftar}
                            adminToken={adminToken}
                            onNavigateTab={handleSelectTab}
                            onOpenArticle={(id) => handleOpenArticle(id, 'beranda')}
                            onSaveSettings={handleSaveSettings}
                          />
                        )}

                        {activeTab === 'profil' && (
                          <ProfilSection
                            settings={settings}
                            adminToken={adminToken}
                            onSaveSettings={handleSaveSettings}
                          />
                        )}

                        {(activeTab === 'profil-sejarah' ||
                          activeTab === 'profil-latar-belakang' ||
                          activeTab === 'profil-visi-misi' ||
                          activeTab === 'banom-lbm') && (
                          <ProfilSubPages
                            mode={activeTab}
                            settings={settings}
                            adminToken={adminToken}
                            onNavigateTab={handleSelectTab}
                            onSaveSettings={handleSaveSettings}
                          />
                        )}

                        {activeTab === 'banom-murotil' && (
                          <PendidikanSubPages
                            mode="pendidikan-murotil"
                            badgeContext="Badan Otonom Pesantren"
                            settings={settings}
                            adminToken={adminToken}
                            onSaveSettings={handleSaveSettings}
                          />
                        )}

                        {activeTab === 'banom-pkbm' && (
                          <PendidikanSubPages
                            mode="pendidikan-pkbm"
                            badgeContext="Badan Otonom Pesantren"
                            settings={settings}
                            adminToken={adminToken}
                            onSaveSettings={handleSaveSettings}
                          />
                        )}

                        {(activeTab === 'pendidikan-tsanawiyah' ||
                          activeTab === 'pendidikan-aliyah' ||
                          activeTab === 'pendidikan-pkbm' ||
                          activeTab === 'pendidikan-murotil' ||
                          activeTab === 'pendidikan-keasramaan') && (
                          <PendidikanSubPages
                            mode={activeTab}
                            badgeContext="Bidang Pendidikan"
                            settings={settings}
                            adminToken={adminToken}
                            onSaveSettings={handleSaveSettings}
                          />
                        )}

                        {activeTab === 'berita' && (
                          <BeritaSection
                            settings={settings}
                            adminToken={adminToken}
                            onOpenArticle={(id) => handleOpenArticle(id, 'berita')}
                            onSaveSettings={handleSaveSettings}
                          />
                        )}

                        {activeTab === 'pendaftaran' && (
                          <PendaftaranSection
                            settings={settings}
                            adminToken={adminToken}
                            onRegistrationSuccess={loadStats}
                            onSaveSettings={handleSaveSettings}
                          />
                        )}

                        {activeTab === 'kontak' && (
                          <KontakSection
                            settings={settings}
                            adminToken={adminToken}
                            onSaveSettings={handleSaveSettings}
                          />
                        )}
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </main>

              {/* Footer Hijau Emerald 3D dengan Ornamen Batik Emas Pekalongan & Geometris Islami */}
              <footer className="no-print relative overflow-hidden border-t-2 border-t-amber-300/70 border-b-[7px] border-b-[#01100B] bg-gradient-to-br from-[#0F7A57] via-[#084B36] to-[#032218] text-white ring-1 ring-inset ring-amber-300/25 shadow-[inset_0_2px_12px_rgba(255,255,255,0.10),0_-20px_50px_rgba(2,20,14,0.55)]">
                <GoldBatikIslamicPattern className="opacity-[0.14]" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.16),transparent_60%)]"
                />
                <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-7 sm:px-6 md:flex-row md:items-center">
                  <div className="flex items-center gap-3.5">
                    <div className="relative">
                      <LogoCrest
                        logoUrl={settings.logo_ponpes_url}
                        fallbackUrl={OFFICIAL_PONPES_LOGO_URL}
                        sizeClass="h-11 sm:h-14 w-auto object-contain shrink-0"
                        variant="header"
                      />
                      <InlinePhotoBadge
                        currentUrl={settings.logo_ponpes_url}
                        label="Logo Pesantren"
                        adminToken={adminToken}
                        positionClass="-top-2 -right-2"
                        popoverPlacement="left-up"
                        onSaveUrl={(url) => handleSaveSettings({ logo_ponpes_url: url })}
                      />
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-serif text-sm font-bold tracking-tight text-white sm:text-base">
                        {PESANTREN_INFO.namaResmi}
                      </p>
                      <p className="text-xs text-emerald-100/90">{settings.alamatLengkap}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <p className="text-xs text-emerald-100/85">
                      {PESANTREN_INFO.tahunAjaran} <span aria-hidden="true">·</span> Kota Pekalongan
                    </p>
                  </div>
                </div>
              </footer>
            </motion.div>
          )}
            </AnimatePresence>
          </motion.div>
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}

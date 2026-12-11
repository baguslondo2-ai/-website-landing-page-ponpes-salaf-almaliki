import { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { OFFICIAL_NAVBAR_LOGO_URL } from '../data/pesantrenData';
import type { MainTab, PortalSettings } from '../types/portal';
import { InlinePhotoBadge } from './InlineEditorControls';
import { LogoCrest } from './LogoCrest';
import type { IntroStage } from './LuxurySplashLoader';
import { FIGMA_SPRING } from './SlowMoCascade';

interface NavbarProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  settings: PortalSettings;
  isAdmin: boolean;
  adminToken: string | null;
  introStage?: IntroStage;
  onSaveNavbarLogo: (url: string) => Promise<void>;
  onLogoutAdmin: () => void;
}

const PROFIL_TABS: MainTab[] = [
  'profil',
  'profil-sejarah',
  'profil-latar-belakang',
  'profil-visi-misi',
  'banom-murotil',
  'banom-lbm',
  'banom-pkbm',
];

const PENDIDIKAN_TABS: MainTab[] = [
  'pendidikan-tsanawiyah',
  'pendidikan-aliyah',
  'pendidikan-pkbm',
  'pendidikan-murotil',
  'pendidikan-keasramaan',
];

function ActiveTabPill() {
  return (
    <motion.span
      layoutId="navbar-active-pill"
      transition={FIGMA_SPRING}
      className="pointer-events-none absolute inset-0 rounded-full bg-white/22 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)]"
    />
  );
}

export function Navbar({
  activeTab,
  onSelectTab,
  settings,
  isAdmin,
  adminToken,
  introStage = 'ready',
  onSaveNavbarLogo,
  onLogoutAdmin,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Desktop multi-level dropdown states
  const [openDropdown, setOpenDropdown] = useState<'profil' | 'pendidikan' | null>(null);
  const [openSubmenu, setOpenSubmenu] = useState<'banom' | 'madrasah' | null>(null);

  // Mobile vertical accordion states
  const [mobileProfilOpen, setMobileProfilOpen] = useState(false);
  const [mobileBanomOpen, setMobileBanomOpen] = useState(false);
  const [mobilePendidikanOpen, setMobilePendidikanOpen] = useState(false);
  const [mobileMadrasahOpen, setMobileMadrasahOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY >= 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isSplashLoading = introStage === 'loading';
  const isCompactLanding = introStage === 'loading' || introStage === 'flying';
  const isExpandedDesktop = !isCompactLanding && (!isScrolled || isHovered || openDropdown !== null);

  const handleSelect = (tab: MainTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setOpenSubmenu(null);
  };

  const isProfilActive = PROFIL_TABS.includes(activeTab);
  const isPendidikanActive = PENDIDIKAN_TABS.includes(activeTab);

  const tabClass = (isActive: boolean) =>
    `relative inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-full px-2 xl:px-2.5 2xl:px-3 py-1 text-[11px] xl:text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
      isActive
        ? 'text-white font-semibold'
        : 'text-white/90 hover:bg-white/10 hover:text-white'
    }`;

  const dropdownItemClass = (isActive: boolean) =>
    `flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors duration-150 whitespace-nowrap ${
      isActive
        ? 'bg-white/15 font-semibold text-white'
        : 'text-emerald-50/90 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <header
      className={`no-print fixed top-3 left-1/2 flex w-max max-w-[97vw] -translate-x-1/2 flex-col items-center overflow-visible transition-opacity duration-300 sm:top-4 ${
        introStage !== 'ready' ? 'z-[9990]' : 'z-50'
      } ${isSplashLoading ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <div className="relative flex items-center gap-2 overflow-visible">
        {/* DESKTOP FLOATING PILL NAVBAR (>= 1024px / lg+): Slow-Mo Smooth Morphing */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setOpenDropdown(null);
            setOpenSubmenu(null);
          }}
          className={`hidden items-center rounded-full text-white transition-[max-width,width,height,padding,transform,box-shadow] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[max-width,padding,transform] lg:flex ${
            isCompactLanding
              ? 'h-[46px] w-fit max-w-[72px] overflow-visible border-x border-t border-emerald-200/60 border-x-emerald-400/25 border-b-[3px] border-b-[#021B13] bg-gradient-to-b from-[#117D5A] via-[#09523B] to-[#053526] px-3.5 py-1.5 shadow-[0_14px_30px_rgba(3,30,21,0.35)]'
              : isExpandedDesktop
                ? 'h-[46px] max-w-[min(97vw,1380px)] overflow-visible border-x border-t border-emerald-200/60 border-x-emerald-400/25 border-b-[3px] border-b-[#021B13] bg-gradient-to-b from-[#117D5A] via-[#09523B] to-[#053526] px-3.5 xl:px-4 py-1.5 shadow-[0_14px_30px_rgba(3,30,21,0.35)]'
                : 'h-[46px] max-w-[230px] cursor-pointer overflow-hidden border-x border-t border-emerald-200/60 border-x-emerald-400/25 border-b-[3px] border-b-[#021B13] bg-gradient-to-b from-[#117D5A] via-[#09523B] to-[#053526] px-3.5 py-1.5 shadow-[0_14px_30px_rgba(3,30,21,0.35)] hover:scale-[1.01]'
          }`}
        >
          {/* Logo Icon Navbar Independen (navbar_logo_url) */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={FIGMA_SPRING}
            onClick={() => handleSelect('beranda')}
            className="flex shrink-0 items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className={isCompactLanding ? 'opacity-0' : 'opacity-100'}>
              <LogoCrest
                logoUrl={settings.navbar_logo_url}
                fallbackUrl={OFFICIAL_NAVBAR_LOGO_URL}
                sizeClass="h-7 sm:h-8 w-auto shrink-0 object-contain"
                variant="header"
              />
            </span>
            {!isExpandedDesktop && !isCompactLanding && (
              <span className="font-serif whitespace-nowrap text-xs font-bold tracking-tight text-white">
                Al-Maliki
              </span>
            )}
          </motion.button>

          {!isExpandedDesktop && !isCompactLanding && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={FIGMA_SPRING}
              onClick={() => setIsHovered(true)}
              aria-label="Perluas menu navigasi"
              className="ml-2 inline-flex shrink-0 items-center justify-center rounded-full bg-white/10 p-1 text-white hover:bg-white/20"
            >
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>
          )}

          {/* Menu Tab Dengan Shared Layout Indicator (layoutId) */}
          <nav
            aria-label="Navigasi Utama Portal"
            aria-hidden={!isExpandedDesktop}
            className={`flex items-center whitespace-nowrap transition-[max-width,margin] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[max-width] ${
              isExpandedDesktop
                ? `ml-2 max-w-[1440px] xl:ml-3 ${
                    introStage === 'ready' ? 'overflow-visible' : 'overflow-hidden'
                  }`
                : 'pointer-events-none ml-0 max-w-0 overflow-hidden'
            }`}
          >
            <div
              className={`flex items-center gap-0.5 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] xl:gap-1 ${
                isExpandedDesktop
                  ? 'translate-x-0 opacity-100 delay-300'
                  : '-translate-x-2 opacity-0 delay-0'
              }`}
            >
            {/* 1. Beranda */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={FIGMA_SPRING}
              onClick={() => handleSelect('beranda')}
              aria-current={activeTab === 'beranda' ? 'page' : undefined}
              className={tabClass(activeTab === 'beranda')}
            >
              {activeTab === 'beranda' && <ActiveTabPill />}
              <span className="relative z-10">Beranda</span>
            </motion.button>

            {/* 2. Profil Pondok (Multi-Level Hover Dropdown) */}
            <div
              className="relative"
              onMouseEnter={() => {
                setOpenDropdown('profil');
                setOpenSubmenu(null);
              }}
              onMouseLeave={() => {
                setOpenDropdown(null);
                setOpenSubmenu(null);
              }}
            >
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={FIGMA_SPRING}
                onClick={() => {
                  setOpenDropdown((prev) => (prev === 'profil' ? null : 'profil'));
                  setOpenSubmenu(null);
                }}
                aria-expanded={openDropdown === 'profil'}
                className={tabClass(isProfilActive)}
              >
                {isProfilActive && <ActiveTabPill />}
                <span className="relative z-10 inline-flex items-center gap-1">
                  <span>Profil Pondok</span>
                  <ChevronDown
                    className={`h-3 w-3 shrink-0 transition-transform duration-150 ${
                      openDropdown === 'profil' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </motion.button>

              <AnimatePresence>
                {openDropdown === 'profil' && isExpandedDesktop && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={FIGMA_SPRING}
                    className="absolute top-full left-0 z-50 pt-3"
                  >
                    <div className="w-60 rounded-2xl border border-emerald-200/35 bg-[#063E2C] p-1.5 shadow-[0_18px_38px_rgba(2,27,19,0.58)]">
                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={FIGMA_SPRING}
                        onClick={() => handleSelect('profil-sejarah')}
                        className={dropdownItemClass(activeTab === 'profil-sejarah')}
                      >
                        <span>1. Sejarah Pondok</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={FIGMA_SPRING}
                        onClick={() => handleSelect('profil-latar-belakang')}
                        className={dropdownItemClass(activeTab === 'profil-latar-belakang')}
                      >
                        <span>2. Latar Belakang</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={FIGMA_SPRING}
                        onClick={() => handleSelect('profil-visi-misi')}
                        className={dropdownItemClass(activeTab === 'profil-visi-misi')}
                      >
                        <span>3. Visi dan Misi</span>
                      </motion.button>

                      {/* 4. Badan Otonom (Sub-dropdown tingkat ke-2 ke samping) */}
                      <div
                        className="relative"
                        onMouseEnter={() => setOpenSubmenu('banom')}
                        onMouseLeave={() => setOpenSubmenu(null)}
                      >
                        <motion.button
                          type="button"
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.97 }}
                          transition={FIGMA_SPRING}
                          onClick={() =>
                            setOpenSubmenu((prev) => (prev === 'banom' ? null : 'banom'))
                          }
                          aria-expanded={openSubmenu === 'banom'}
                          className={dropdownItemClass(
                            ['banom-murotil', 'banom-lbm', 'banom-pkbm'].includes(activeTab)
                          )}
                        >
                          <span>4. Badan Otonom</span>
                          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </motion.button>

                        <AnimatePresence>
                          {openSubmenu === 'banom' && (
                            <motion.div
                              initial={{ opacity: 0, x: -6, scale: 0.96 }}
                              animate={{ opacity: 1, x: 0, scale: 1 }}
                              exit={{ opacity: 0, x: -4, scale: 0.96 }}
                              transition={FIGMA_SPRING}
                              className="absolute top-0 left-full z-50 pl-1.5"
                            >
                              <div className="w-56 rounded-2xl border border-emerald-200/35 bg-[#053526] p-1.5 shadow-[0_18px_38px_rgba(2,27,19,0.65)]">
                                <motion.button
                                  type="button"
                                  whileHover={{ x: 2 }}
                                  whileTap={{ scale: 0.97 }}
                                  transition={FIGMA_SPRING}
                                  onClick={() => handleSelect('banom-murotil')}
                                  className={dropdownItemClass(activeTab === 'banom-murotil')}
                                >
                                  <span>Murotilil Qur’an</span>
                                </motion.button>
                                <motion.button
                                  type="button"
                                  whileHover={{ x: 2 }}
                                  whileTap={{ scale: 0.97 }}
                                  transition={FIGMA_SPRING}
                                  onClick={() => handleSelect('banom-lbm')}
                                  className={dropdownItemClass(activeTab === 'banom-lbm')}
                                >
                                  <span>Lajnah Bahtsul Masail</span>
                                </motion.button>
                                <motion.button
                                  type="button"
                                  whileHover={{ x: 2 }}
                                  whileTap={{ scale: 0.97 }}
                                  transition={FIGMA_SPRING}
                                  onClick={() => handleSelect('banom-pkbm')}
                                  className={dropdownItemClass(activeTab === 'banom-pkbm')}
                                >
                                  <span>PKBM (Kejar Paket)</span>
                                </motion.button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={FIGMA_SPRING}
                        onClick={() => handleSelect('struktur-organisasi')}
                        className={dropdownItemClass(activeTab === 'struktur-organisasi')}
                      >
                        <span>5. Struktur Organisasi</span>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Bidang Pendidikan (Multi-Level Hover Dropdown) */}
            <div
              className="relative"
              onMouseEnter={() => {
                setOpenDropdown('pendidikan');
                setOpenSubmenu(null);
              }}
              onMouseLeave={() => {
                setOpenDropdown(null);
                setOpenSubmenu(null);
              }}
            >
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={FIGMA_SPRING}
                onClick={() => {
                  setOpenDropdown((prev) => (prev === 'pendidikan' ? null : 'pendidikan'));
                  setOpenSubmenu(null);
                }}
                aria-expanded={openDropdown === 'pendidikan'}
                className={tabClass(isPendidikanActive)}
              >
                {isPendidikanActive && <ActiveTabPill />}
                <span className="relative z-10 inline-flex items-center gap-1">
                  <span>Bidang Pendidikan</span>
                  <ChevronDown
                    className={`h-3 w-3 shrink-0 transition-transform duration-150 ${
                      openDropdown === 'pendidikan' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </motion.button>

              <AnimatePresence>
                {openDropdown === 'pendidikan' && isExpandedDesktop && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={FIGMA_SPRING}
                    className="absolute top-full left-0 z-50 pt-3"
                  >
                    <div className="w-60 rounded-2xl border border-emerald-200/35 bg-[#063E2C] p-1.5 shadow-[0_18px_38px_rgba(2,27,19,0.58)]">
                      {/* 1. Madrasah Diniyah (Sub-dropdown tingkat ke-2) */}
                      <div
                        className="relative"
                        onMouseEnter={() => setOpenSubmenu('madrasah')}
                        onMouseLeave={() => setOpenSubmenu(null)}
                      >
                        <motion.button
                          type="button"
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.97 }}
                          transition={FIGMA_SPRING}
                          onClick={() =>
                            setOpenSubmenu((prev) => (prev === 'madrasah' ? null : 'madrasah'))
                          }
                          aria-expanded={openSubmenu === 'madrasah'}
                          className={dropdownItemClass(
                            ['pendidikan-tsanawiyah', 'pendidikan-aliyah'].includes(activeTab)
                          )}
                        >
                          <span>1. Madrasah Diniyah</span>
                          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </motion.button>

                        <AnimatePresence>
                          {openSubmenu === 'madrasah' && (
                            <motion.div
                              initial={{ opacity: 0, x: -6, scale: 0.96 }}
                              animate={{ opacity: 1, x: 0, scale: 1 }}
                              exit={{ opacity: 0, x: -4, scale: 0.96 }}
                              transition={FIGMA_SPRING}
                              className="absolute top-0 left-full z-50 pl-1.5"
                            >
                              <div className="w-48 rounded-2xl border border-emerald-200/35 bg-[#053526] p-1.5 shadow-[0_18px_38px_rgba(2,27,19,0.65)]">
                                <motion.button
                                  type="button"
                                  whileHover={{ x: 2 }}
                                  whileTap={{ scale: 0.97 }}
                                  transition={FIGMA_SPRING}
                                  onClick={() => handleSelect('pendidikan-tsanawiyah')}
                                  className={dropdownItemClass(activeTab === 'pendidikan-tsanawiyah')}
                                >
                                  <span>Tsanawiyah</span>
                                </motion.button>
                                <motion.button
                                  type="button"
                                  whileHover={{ x: 2 }}
                                  whileTap={{ scale: 0.97 }}
                                  transition={FIGMA_SPRING}
                                  onClick={() => handleSelect('pendidikan-aliyah')}
                                  className={dropdownItemClass(activeTab === 'pendidikan-aliyah')}
                                >
                                  <span>Aliyah</span>
                                </motion.button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={FIGMA_SPRING}
                        onClick={() => handleSelect('pendidikan-pkbm')}
                        className={dropdownItemClass(activeTab === 'pendidikan-pkbm')}
                      >
                        <span>2. PKBM (Kejar Paket)</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={FIGMA_SPRING}
                        onClick={() => handleSelect('pendidikan-murotil')}
                        className={dropdownItemClass(activeTab === 'pendidikan-murotil')}
                      >
                        <span>3. Murotilil Qur’an</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={FIGMA_SPRING}
                        onClick={() => handleSelect('pendidikan-keasramaan')}
                        className={dropdownItemClass(activeTab === 'pendidikan-keasramaan')}
                      >
                        <span>4. Keasramaan</span>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. Berita */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={FIGMA_SPRING}
              onClick={() => handleSelect('berita')}
              aria-current={activeTab === 'berita' ? 'page' : undefined}
              className={tabClass(activeTab === 'berita')}
            >
              {activeTab === 'berita' && <ActiveTabPill />}
              <span className="relative z-10">Berita</span>
            </motion.button>

            {/* 5. Foto Kegiatan */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={FIGMA_SPRING}
              onClick={() => handleSelect('foto-kegiatan')}
              aria-current={activeTab === 'foto-kegiatan' ? 'page' : undefined}
              className={tabClass(activeTab === 'foto-kegiatan')}
            >
              {activeTab === 'foto-kegiatan' && <ActiveTabPill />}
              <span className="relative z-10">Foto Kegiatan</span>
            </motion.button>

            {/* 6. Struktur Organisasi */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={FIGMA_SPRING}
              onClick={() => handleSelect('struktur-organisasi')}
              aria-current={activeTab === 'struktur-organisasi' ? 'page' : undefined}
              className={tabClass(activeTab === 'struktur-organisasi')}
            >
              {activeTab === 'struktur-organisasi' && <ActiveTabPill />}
              <span className="relative z-10 hidden xl:inline">Struktur Organisasi</span>
              <span className="relative z-10 xl:hidden">Struktur</span>
            </motion.button>

            {/* 7. Pendaftaran Online */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={FIGMA_SPRING}
              onClick={() => handleSelect('pendaftaran')}
              aria-current={activeTab === 'pendaftaran' ? 'page' : undefined}
              className={tabClass(activeTab === 'pendaftaran')}
            >
              {activeTab === 'pendaftaran' && <ActiveTabPill />}
              <span className="relative z-10 hidden xl:inline">Pendaftaran Online</span>
              <span className="relative z-10 xl:hidden">PSB Online</span>
            </motion.button>

            {/* 8. Contact Person */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={FIGMA_SPRING}
              onClick={() => handleSelect('kontak')}
              aria-current={activeTab === 'kontak' ? 'page' : undefined}
              className={tabClass(activeTab === 'kontak')}
            >
              {activeTab === 'kontak' && <ActiveTabPill />}
              <span className="relative z-10 hidden xl:inline">Contact Person</span>
              <span className="relative z-10 xl:hidden">Kontak</span>
            </motion.button>

            {/* 7. Pengurus */}
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={FIGMA_SPRING}
              href={settings.pengurusUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={tabClass(false)}
            >
              <span className="relative z-10">Pengurus</span>
            </motion.a>

            {/* 8. Sistem Informasi Madrasah */}
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={FIGMA_SPRING}
              href={settings.simMadrasahUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={tabClass(false)}
            >
              <span className="relative z-10 hidden 2xl:inline">Sistem Informasi Madrasah</span>
              <span className="relative z-10 2xl:hidden">SIM Madrasah</span>
            </motion.a>

            {/* 9. Login Admin / Keluar Admin */}
            {isAdmin ? (
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={FIGMA_SPRING}
                onClick={onLogoutAdmin}
                className={tabClass(false)}
              >
                <span className="relative z-10">Keluar Admin</span>
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={FIGMA_SPRING}
                onClick={() => handleSelect('login')}
                aria-current={activeTab === 'login' ? 'page' : undefined}
                className={tabClass(activeTab === 'login')}
              >
                {activeTab === 'login' && <ActiveTabPill />}
                <span className="relative z-10">Login Admin</span>
              </motion.button>
            )}
            </div>
          </nav>
        </div>

        {/* MOBILE FLOATING PILL NAVBAR (< 1024px) */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          transition={FIGMA_SPRING}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className={`flex items-center rounded-full text-white transition-[max-width,width,height,padding,box-shadow] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[max-width,padding] lg:hidden ${
            isCompactLanding
              ? 'h-[46px] w-fit max-w-[72px] gap-0 overflow-visible border-x border-t border-emerald-200/60 border-x-emerald-400/25 border-b-[3px] border-b-[#021B13] bg-gradient-to-b from-[#117D5A] via-[#09523B] to-[#053526] px-3.5 py-1.5 shadow-[0_14px_30px_rgba(3,30,21,0.35)]'
              : isScrolled && !mobileMenuOpen
                ? 'h-[46px] max-w-[230px] gap-0 overflow-hidden border-x border-t border-emerald-200/60 border-x-emerald-400/25 border-b-[3px] border-b-[#021B13] bg-gradient-to-b from-[#117D5A] via-[#09523B] to-[#053526] px-3.5 py-1.5 shadow-[0_14px_30px_rgba(3,30,21,0.35)]'
                : 'h-[46px] max-w-[94vw] gap-0 overflow-visible border-x border-t border-emerald-200/60 border-x-emerald-400/25 border-b-[3px] border-b-[#021B13] bg-gradient-to-b from-[#117D5A] via-[#09523B] to-[#053526] px-4 py-1.5 shadow-[0_14px_30px_rgba(3,30,21,0.35)]'
          }`}
        >
          <span className={isCompactLanding ? 'opacity-0' : 'opacity-100'}>
            <LogoCrest
              logoUrl={settings.navbar_logo_url}
              fallbackUrl={OFFICIAL_NAVBAR_LOGO_URL}
              sizeClass="h-7 sm:h-8 w-auto shrink-0 object-contain"
              variant="header"
            />
          </span>
          <span
            className={`flex items-center gap-2.5 overflow-hidden transition-[max-width,opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isCompactLanding
                ? 'max-w-0 -translate-x-1 opacity-0 delay-0'
                : 'max-w-[180px] translate-x-0 opacity-100 delay-300'
            }`}
          >
            <span className="ml-2.5 font-serif whitespace-nowrap text-xs font-bold tracking-tight text-white">
              Al-Maliki
            </span>
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
              {mobileMenuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </span>
          </span>
        </motion.button>

        {/* Tombol Independen Edit Ikon Navbar Khusus Admin (Tidak mengubah logo Beranda) */}
        {adminToken && !isCompactLanding && (
          <div className="relative h-8 w-24 shrink-0">
            <InlinePhotoBadge
              currentUrl={settings.navbar_logo_url}
              label="Ikon Navbar"
              buttonLabel="📷 Ikon Navbar"
              adminToken={adminToken}
              positionClass="top-0.5 left-0"
              popoverPlacement="right-down"
              onSaveUrl={onSaveNavbarLogo}
            />
          </div>
        )}
      </div>

      {/* Panel Menu Melayang Vertikal di HP Mobile (< 1024px) dengan Spring Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={FIGMA_SPRING}
            aria-label="Menu Mobile Melayang"
            className="mt-2.5 max-h-[75vh] w-[92vw] max-w-sm overflow-y-auto rounded-3xl border border-emerald-200/35 border-b-[4px] border-b-[#021B13] bg-gradient-to-b from-[#0C6548] via-[#074531] to-[#053526] p-4 text-white shadow-[0_22px_45px_rgba(2,27,19,0.55)] lg:hidden"
          >
            <div className="flex flex-col divide-y divide-white/15">
              <button
                type="button"
                onClick={() => handleSelect('beranda')}
                className={`py-3 text-left text-sm font-medium ${
                  activeTab === 'beranda' ? 'font-bold text-white' : 'text-white/90'
                }`}
              >
                Beranda
              </button>

              {/* Accordion 1: Profil Pondok */}
              <div className="py-1">
                <button
                  type="button"
                  onClick={() => setMobileProfilOpen((prev) => !prev)}
                  aria-expanded={mobileProfilOpen}
                  className="flex w-full items-center justify-between py-2.5 text-left text-sm font-medium text-white"
                >
                  <span className={isProfilActive ? 'font-bold' : ''}>Profil Pondok</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${
                      mobileProfilOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {mobileProfilOpen && (
                  <div className="mb-2 ml-3 flex flex-col space-y-1 border-l border-emerald-300/35 pl-3">
                    <button
                      type="button"
                      onClick={() => handleSelect('profil-sejarah')}
                      className="py-2 text-left text-xs font-medium text-emerald-100 hover:text-white"
                    >
                      1. Sejarah Pondok
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelect('profil-latar-belakang')}
                      className="py-2 text-left text-xs font-medium text-emerald-100 hover:text-white"
                    >
                      2. Latar Belakang
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelect('profil-visi-misi')}
                      className="py-2 text-left text-xs font-medium text-emerald-100 hover:text-white"
                    >
                      3. Visi dan Misi
                    </button>

                    <div>
                      <button
                        type="button"
                        onClick={() => setMobileBanomOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between py-2 text-left text-xs font-semibold text-white"
                      >
                        <span>4. Badan Otonom</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-150 ${
                            mobileBanomOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {mobileBanomOpen && (
                        <div className="ml-3 flex flex-col space-y-1 border-l border-emerald-300/25 pl-3">
                          <button
                            type="button"
                            onClick={() => handleSelect('banom-murotil')}
                            className="py-1.5 text-left text-xs text-emerald-100/90 hover:text-white"
                          >
                            Murotilil Qur’an
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSelect('banom-lbm')}
                            className="py-1.5 text-left text-xs text-emerald-100/90 hover:text-white"
                          >
                            Lajnah Bahtsul Masail
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSelect('banom-pkbm')}
                            className="py-1.5 text-left text-xs text-emerald-100/90 hover:text-white"
                          >
                            PKBM (Kejar Paket)
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelect('struktur-organisasi')}
                      className="py-2 text-left text-xs font-medium text-emerald-100 hover:text-white"
                    >
                      5. Struktur Organisasi
                    </button>
                  </div>
                )}
              </div>

              {/* Accordion 2: Bidang Pendidikan */}
              <div className="py-1">
                <button
                  type="button"
                  onClick={() => setMobilePendidikanOpen((prev) => !prev)}
                  aria-expanded={mobilePendidikanOpen}
                  className="flex w-full items-center justify-between py-2.5 text-left text-sm font-medium text-white"
                >
                  <span className={isPendidikanActive ? 'font-bold' : ''}>Bidang Pendidikan</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${
                      mobilePendidikanOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {mobilePendidikanOpen && (
                  <div className="mb-2 ml-3 flex flex-col space-y-1 border-l border-emerald-300/35 pl-3">
                    <div>
                      <button
                        type="button"
                        onClick={() => setMobileMadrasahOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between py-2 text-left text-xs font-semibold text-white"
                      >
                        <span>1. Madrasah Diniyah</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-150 ${
                            mobileMadrasahOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {mobileMadrasahOpen && (
                        <div className="ml-3 flex flex-col space-y-1 border-l border-emerald-300/25 pl-3">
                          <button
                            type="button"
                            onClick={() => handleSelect('pendidikan-tsanawiyah')}
                            className="py-1.5 text-left text-xs text-emerald-100/90 hover:text-white"
                          >
                            Tsanawiyah
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSelect('pendidikan-aliyah')}
                            className="py-1.5 text-left text-xs text-emerald-100/90 hover:text-white"
                          >
                            Aliyah
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelect('pendidikan-pkbm')}
                      className="py-2 text-left text-xs font-medium text-emerald-100 hover:text-white"
                    >
                      2. PKBM (Kejar Paket)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelect('pendidikan-murotil')}
                      className="py-2 text-left text-xs font-medium text-emerald-100 hover:text-white"
                    >
                      3. Murotilil Qur’an
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelect('pendidikan-keasramaan')}
                      className="py-2 text-left text-xs font-medium text-emerald-100 hover:text-white"
                    >
                      4. Keasramaan
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleSelect('berita')}
                className={`py-3 text-left text-sm font-medium ${
                  activeTab === 'berita' ? 'font-bold text-white' : 'text-white/90'
                }`}
              >
                Berita
              </button>

              <button
                type="button"
                onClick={() => handleSelect('foto-kegiatan')}
                className={`py-3 text-left text-sm font-medium ${
                  activeTab === 'foto-kegiatan' ? 'font-bold text-white' : 'text-white/90'
                }`}
              >
                Foto Kegiatan
              </button>

              <button
                type="button"
                onClick={() => handleSelect('struktur-organisasi')}
                className={`py-3 text-left text-sm font-medium ${
                  activeTab === 'struktur-organisasi' ? 'font-bold text-white' : 'text-white/90'
                }`}
              >
                Struktur Organisasi
              </button>

              <button
                type="button"
                onClick={() => handleSelect('pendaftaran')}
                className={`py-3 text-left text-sm font-medium ${
                  activeTab === 'pendaftaran' ? 'font-bold text-white' : 'text-white/90'
                }`}
              >
                Pendaftaran Online
              </button>

              <button
                type="button"
                onClick={() => handleSelect('kontak')}
                className={`py-3 text-left text-sm font-medium ${
                  activeTab === 'kontak' ? 'font-bold text-white' : 'text-white/90'
                }`}
              >
                Contact Person
              </button>

              <a
                href={settings.pengurusUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-left text-sm font-medium text-white/90 hover:text-white"
              >
                Pengurus
              </a>

              <a
                href={settings.simMadrasahUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-left text-sm font-medium text-white/90 hover:text-white"
              >
                Sistem Informasi Madrasah
              </a>

              {isAdmin ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogoutAdmin();
                  }}
                  className="py-3 text-left text-sm font-semibold text-white"
                >
                  Keluar Admin
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSelect('login')}
                  className={`py-3 text-left text-sm font-medium ${
                    activeTab === 'login' ? 'font-bold text-white' : 'text-white/90'
                  }`}
                >
                  Login Admin
                </button>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

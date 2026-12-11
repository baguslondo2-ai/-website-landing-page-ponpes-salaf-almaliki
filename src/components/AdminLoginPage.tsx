import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, KeyRound, Lock, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CascadeCard, EmeraldSectionPanel, FIGMA_SPRING } from './SlowMoCascade';

const ADMIN_AUTH_STORAGE_KEY = 'almaliki_admin_auth';
const EXPECTED_USERNAME_LOWER = 'bagus danial';
const EXPECTED_PASSWORD = 'BagusDanial210703';
const DEFAULT_ADMIN_PIN = '210703';

interface AdminLoginPageProps {
  onAuthenticated: (token: string) => void;
  onCancel: () => void;
}

export function AdminLoginPage({ onAuthenticated, onCancel }: AdminLoginPageProps) {
  const [authMode, setAuthMode] = useState<'password' | 'pin'>('password');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [pin, setPin] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const completeClientLogin = () => {
    try {
      window.localStorage.setItem(ADMIN_AUTH_STORAGE_KEY, 'true');
    } catch {
      // Abaikan bila localStorage dibatasi oleh mode privat browser
    }
    onAuthenticated(ADMIN_AUTH_STORAGE_KEY);
  };

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const normalizedUser = username.trim().toLowerCase();
    if (!normalizedUser) {
      setErrorMsg('Username Admin wajib diisi.');
      return;
    }

    if (normalizedUser !== EXPECTED_USERNAME_LOWER || password !== EXPECTED_PASSWORD) {
      setErrorMsg('Username atau Kata Sandi Admin tidak sesuai.');
      return;
    }

    completeClientLogin();
  };

  const handlePinSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!/^\d{6}$/.test(pin)) {
      setErrorMsg('PIN Admin wajib terdiri dari tepat 6 digit angka.');
      return;
    }

    const envPin = (import.meta.env.VITE_ADMIN_PIN as string | undefined)?.trim();
    const expectedPin = envPin && /^\d{6}$/.test(envPin) ? envPin : DEFAULT_ADMIN_PIN;

    if (pin !== expectedPin) {
      setErrorMsg('PIN Admin 6 digit tidak sesuai.');
      return;
    }

    completeClientLogin();
  };

  return (
    <main className="flex min-h-[100dvh] w-full items-center justify-center bg-[#E8EFEA] px-4 pt-24 pb-10">
      <EmeraldSectionPanel step={0} className="w-full max-w-lg">
        <CascadeCard step={0}>
          <div className="neu-card w-full p-6 sm:p-8">
            {/* Header Kartu Login */}
            <div className="flex items-center gap-3.5 border-b border-[#c4d0c9]/70 pb-5">
              <div className="neu-surface-inset flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#084B36]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-serif text-xl font-bold tracking-tight text-[#063A29]">
                  Login Admin Portal
                </h1>
                <p className="text-xs text-slate-600">
                  Masuk untuk mengaktifkan mode edit langsung pada halaman portal.
                </p>
              </div>
            </div>

            {/* Pilihan 2 Metode Login Admin */}
            <div
              role="tablist"
              aria-label="Pilih Metode Login Admin"
              className="neu-surface-inset mt-6 grid grid-cols-2 gap-2 rounded-2xl p-1.5"
            >
              <motion.button
                type="button"
                role="tab"
                whileTap={{ scale: 0.97 }}
                transition={FIGMA_SPRING}
                aria-selected={authMode === 'password'}
                onClick={() => {
                  setAuthMode('password');
                  setErrorMsg(null);
                }}
                className={`relative flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
                  authMode === 'password'
                    ? 'text-white'
                    : 'text-slate-700 hover:text-[#063A29]'
                }`}
              >
                {authMode === 'password' && (
                  <motion.span
                    layoutId="login-auth-tab-pill"
                    transition={FIGMA_SPRING}
                    className="btn-emerald-3d pointer-events-none absolute inset-0 rounded-xl"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Username &amp; Sandi</span>
                </span>
              </motion.button>

              <motion.button
                type="button"
                role="tab"
                whileTap={{ scale: 0.97 }}
                transition={FIGMA_SPRING}
                aria-selected={authMode === 'pin'}
                onClick={() => {
                  setAuthMode('pin');
                  setErrorMsg(null);
                }}
                className={`relative flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
                  authMode === 'pin'
                    ? 'text-white'
                    : 'text-slate-700 hover:text-[#063A29]'
                }`}
              >
                {authMode === 'pin' && (
                  <motion.span
                    layoutId="login-auth-tab-pill"
                    transition={FIGMA_SPRING}
                    className="btn-emerald-3d pointer-events-none absolute inset-0 rounded-xl"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <KeyRound className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>PIN 6 Digit</span>
                </span>
              </motion.button>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
              >
                {errorMsg}
              </div>
            )}

            {authMode === 'password' ? (
              <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="login-username"
                    className="block text-xs font-semibold text-[#063A29]"
                  >
                    Username Admin
                  </label>
                  <input
                    id="login-username"
                    type="text"
                    required
                    autoFocus
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Masukkan username admin"
                    className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-semibold text-[#063A29]"
                  >
                    Kata Sandi
                  </label>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan kata sandi admin"
                      className="neu-input w-full py-3 pr-11 pl-4 text-sm text-slate-800"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                      className="absolute inset-y-0 right-2.5 inline-flex items-center justify-center rounded-lg px-2 text-slate-500 transition-colors hover:text-[#063A29]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <motion.button
                  type="submit"
                  data-motion-btn="true"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  transition={FIGMA_SPRING}
                  className="btn-emerald-3d inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold"
                >
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Masuk sebagai Admin</span>
                </motion.button>
              </form>
            ) : (
              <form onSubmit={handlePinSubmit} className="mt-5 space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="login-pin" className="block text-xs font-semibold text-[#063A29]">
                    Masukkan 6 Digit PIN Admin
                  </label>
                  <input
                    id="login-pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    autoFocus
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="••••••"
                    className="neu-input font-mono w-full px-4 py-3 text-center text-lg tracking-[0.45em] text-slate-800 tabular-nums"
                  />
                </div>

                <motion.button
                  type="submit"
                  data-motion-btn="true"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  transition={FIGMA_SPRING}
                  className="btn-emerald-3d inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Masuk dengan PIN Admin</span>
                </motion.button>
              </form>
            )}

            <div className="mt-6 border-t border-[#c4d0c9]/70 pt-4 text-center">
              <motion.button
                type="button"
                data-motion-btn="true"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_SPRING}
                onClick={onCancel}
                className="btn-neu-3d px-4 py-2 text-xs"
              >
                Kembali ke Halaman Beranda
              </motion.button>
            </div>
          </div>
        </CascadeCard>
      </EmeraldSectionPanel>
    </main>
  );
}

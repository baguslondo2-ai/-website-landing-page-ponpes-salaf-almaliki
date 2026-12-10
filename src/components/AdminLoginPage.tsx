import { useEffect, useState, type FormEvent } from 'react';
import { KeyRound, Loader2, Lock, ShieldAlert, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import type { AdminStatus } from '../types/portal';
import { CascadeCard, EmeraldSectionPanel, FIGMA_SPRING } from './SlowMoCascade';

interface AdminLoginPageProps {
  onAuthenticated: (token: string) => void;
  onCancel: () => void;
}

export function AdminLoginPage({ onAuthenticated, onCancel }: AdminLoginPageProps) {
  const [authMode, setAuthMode] = useState<'password' | 'pin'>('password');
  const [status, setStatus] = useState<AdminStatus | null>(null);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/status')
      .then((res) => res.json())
      .then((data: AdminStatus) => setStatus(data))
      .catch(() =>
        setStatus({
          pinConfigured: true,
          pinSource: 'env',
          passwordConfigured: true,
          passwordSource: 'env',
        })
      );
  }, []);

  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (username.trim().length < 3) {
      setErrorMsg('Username Admin minimal 3 karakter.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Kata sandi Admin minimal 6 karakter.');
      return;
    }

    const isBootstrap = status?.passwordSource === 'unclaimed';
    if (isBootstrap && password !== confirmPassword) {
      setErrorMsg('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    setLoading(true);
    try {
      const endpoint = isBootstrap
        ? '/api/admin/bootstrap-credentials'
        : '/api/admin/verify-password';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Login Username & Kata Sandi gagal.');
      }
      onAuthenticated(data.token);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Gagal masuk dengan Username & Kata Sandi.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!/^\d{6}$/.test(pin)) {
      setErrorMsg('PIN Admin wajib terdiri dari tepat 6 digit angka.');
      return;
    }

    const isBootstrap = status?.pinSource === 'unclaimed';
    if (isBootstrap && pin !== confirmPin) {
      setErrorMsg('Konfirmasi 6 digit PIN Admin tidak sama.');
      return;
    }

    setLoading(true);
    try {
      const endpoint = isBootstrap ? '/api/admin/bootstrap-pin' : '/api/admin/verify-pin';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Autentikasi PIN Admin gagal.');
      }
      onAuthenticated(data.token);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal masuk dengan PIN Admin.');
    } finally {
      setLoading(false);
    }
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

        {/* Pilihan Metode Autentikasi (Figma layoutId Shared Pill) */}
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
              <span>Username & Sandi</span>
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
              <span>PIN Admin (6 Digit)</span>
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
            {status?.passwordSource === 'unclaimed' && (
              <div className="neu-surface-inset flex items-start gap-2.5 rounded-2xl p-3.5 text-xs leading-relaxed text-slate-700">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D43]" aria-hidden="true" />
                <span>
                  Akun Admin belum ditetapkan. Buat Username & Kata Sandi Admin pertama Anda untuk mengaktifkan akses edit langsung.
                </span>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="login-username" className="block text-xs font-semibold text-[#063A29]">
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
              <label htmlFor="login-password" className="block text-xs font-semibold text-[#063A29]">
                Kata Sandi
              </label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete={
                  status?.passwordSource === 'unclaimed' ? 'new-password' : 'current-password'
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="neu-input w-full px-4 py-3 text-sm text-slate-800"
              />
            </div>

            {status?.passwordSource === 'unclaimed' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="login-password-confirm"
                  className="block text-xs font-semibold text-[#063A29]"
                >
                  Konfirmasi Kata Sandi
                </label>
                <input
                  id="login-password-confirm"
                  type="password"
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ketik ulang kata sandi"
                  className="neu-input w-full px-4 py-3 text-sm text-slate-800"
                />
              </div>
            )}

            <motion.button
              type="submit"
              data-motion-btn="true"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              transition={FIGMA_SPRING}
              disabled={loading}
              className="btn-emerald-3d inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <UserCheck className="h-4 w-4" />
              )}
              <span>
                {status?.passwordSource === 'unclaimed'
                  ? 'Tetapkan Akun & Masuk Admin'
                  : 'Masuk sebagai Admin'}
              </span>
            </motion.button>
          </form>
        ) : (
          <form onSubmit={handlePinSubmit} className="mt-5 space-y-4">
            {status?.pinSource === 'unclaimed' && (
              <div className="neu-surface-inset flex items-start gap-2.5 rounded-2xl p-3.5 text-xs leading-relaxed text-slate-700">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D43]" aria-hidden="true" />
                <span>
                  PIN Admin belum disetel. Tetapkan <strong>6 digit PIN Admin</strong> pertama Anda di bawah ini.
                </span>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="login-pin" className="block text-xs font-semibold text-[#063A29]">
                {status?.pinSource === 'unclaimed'
                  ? 'Buat 6 Digit PIN Admin'
                  : 'Masukkan 6 Digit PIN Admin'}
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

            {status?.pinSource === 'unclaimed' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="login-pin-confirm"
                  className="block text-xs font-semibold text-[#063A29]"
                >
                  Konfirmasi 6 Digit PIN Admin
                </label>
                <input
                  id="login-pin-confirm"
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={confirmPin}
                  onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="••••••"
                  className="neu-input font-mono w-full px-4 py-3 text-center text-lg tracking-[0.45em] text-slate-800 tabular-nums"
                />
              </div>
            )}

            <motion.button
              type="submit"
              data-motion-btn="true"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              transition={FIGMA_SPRING}
              disabled={loading}
              className="btn-emerald-3d inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <KeyRound className="h-4 w-4" />
              )}
              <span>
                {status?.pinSource === 'unclaimed'
                  ? 'Tetapkan PIN & Masuk Admin'
                  : 'Masuk dengan PIN Admin'}
              </span>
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

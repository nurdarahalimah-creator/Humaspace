import React, { useState } from 'react';
import {
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  CalendarDays,
  BarChart3,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { HumaspaceLogo } from './HumaspaceLogo';
import { TeamUser } from '../types/humaspace';
import { UserAvatar } from './UiHelpers';

interface LoginPageProps {
  users: TeamUser[];
  onLogin: (user: TeamUser) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ users, onLogin }) => {
  const [email, setEmail] = useState('dara.nur@humaspace.id');
  const [password, setPassword] = useState('humaspace123');
  const [showPassword, setShowPassword] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Mohon lengkapi alamat email dan kata sandi akun Anda.');
      return;
    }

    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!found) {
      setError('Email tidak terdaftar dalam sistem HUMASPACE.');
      return;
    }

    if (!found.active) {
      setError('Akun ini sedang dinonaktifkan oleh Kepala Divisi Kehumasan.');
      return;
    }

    const expectedPassword = found.password || 'humaspace123';
    if (password !== expectedPassword) {
      setError('Kata sandi salah. Periksa kembali kata sandi akun Anda.');
      return;
    }

    onLogin(found);
  };

  return (
    <div className="min-h-screen humas-canvas flex flex-col justify-between p-4 sm:p-8 lg:p-12">
      {/* Top minimal identity bar */}
      <header className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <HumaspaceLogo variant="header" />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-900">HUMASPACE</p>
            <p className="text-xs text-slate-500">Manajemen Konten &amp; Komunikasi Publik</p>
          </div>
        </div>
        <span className="text-xs font-medium text-indigo-700 bg-indigo-50/90 border border-indigo-200/80 px-3 py-1.5 rounded-xl">
          Periode Operasional Q4 · Okt–Des 2026
        </span>
      </header>

      {/* Main Split Card */}
      <main className="max-w-6xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Brand Showcase */}
        <section className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#F0EDFF] via-[#E8EEFF] to-[#DDD6FE] text-slate-900 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-[0_20px_44px_-16px_rgba(91,61,245,0.22)] border border-white/90">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-violet-400/20 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-blue-400/20 blur-3xl pointer-events-none"
          />

          <div className="relative z-10 space-y-6">
            <div className="flex justify-center sm:justify-start">
              <HumaspaceLogo variant="login" />
            </div>

            <div className="space-y-3 pt-2">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Pusat Kendali Konten Kehumasan yang Terstruktur
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
                Rencanakan kalender publikasi Oktober–Desember 2026, kelola alur persetujuan berjenjang, pantau performa lintas kanal, dan susun laporan evaluasi secara terintegrasi.
              </p>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-8 border-t border-indigo-200/70">
            <div className="space-y-1.5">
              <CalendarDays className="w-5 h-5 text-violet-700" />
              <p className="text-sm font-semibold text-slate-900">Kalender Q4 2026</p>
              <p className="text-xs text-slate-600">Penjadwalan 5 kanal media sosial</p>
            </div>
            <div className="space-y-1.5">
              <ShieldCheck className="w-5 h-5 text-blue-700" />
              <p className="text-sm font-semibold text-slate-900">Alur Persetujuan</p>
              <p className="text-xs text-slate-600">Validasi pimpinan sebelum tayang</p>
            </div>
            <div className="space-y-1.5">
              <BarChart3 className="w-5 h-5 text-indigo-700" />
              <p className="text-sm font-semibold text-slate-900">Evaluasi Real-Time</p>
              <p className="text-xs text-slate-600">Ekspor laporan capaian publik</p>
            </div>
          </div>
        </section>

        {/* Right Sign-in Form */}
        <section className="lg:col-span-6 humas-glass rounded-3xl p-7 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Masuk ke HUMASPACE</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Gunakan akun tim kehumasan Anda untuk mengakses ruang kerja.
                </p>
              </div>
              <HumaspaceLogo variant="mobile" className="lg:hidden" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email Kedinasan
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@humaspace.id"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
                    Kata Sandi
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-xs font-semibold text-violet-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showPassword ? 'Sembunyikan Sandi' : 'Perlihatkan Sandi'}</span>
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 font-mono-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Perlihatkan kata sandi'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full humas-primary-btn text-white font-semibold text-sm py-3 px-5 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Masuk ke Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Account Credentials & Quick Fill */}
          <div className="mt-8 pt-6 border-t border-indigo-100">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="text-xs font-semibold text-slate-600">
                Daftar Akun Tim Humas
              </p>
              <span className="text-xs font-mono-nums font-semibold text-violet-700 bg-violet-50 border border-violet-200/80 px-2.5 py-0.5 rounded-lg">
                Kata sandi semua akun: humaspace123
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {users.slice(0, 4).map((u) => {
                const isSelected = email.trim().toLowerCase() === u.email.toLowerCase();
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      setEmail(u.email);
                      setPassword(u.password || 'humaspace123');
                      setError('');
                    }}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition cursor-pointer group ${
                      isSelected
                        ? 'bg-indigo-50/95 border-violet-400'
                        : 'bg-white/75 hover:bg-indigo-50/90 border-indigo-100'
                    }`}
                  >
                    <UserAvatar name={u.name} avatar={u.avatar} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-900 truncate group-hover:text-violet-700">
                        {u.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {u.role} · {u.email}
                      </p>
                    </div>
                    <CheckCircle2
                      className={`w-3.5 h-3.5 text-violet-600 shrink-0 transition ${
                        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-6xl w-full mx-auto text-center sm:text-left text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>HUMASPACE · Sistem Manajemen Konten Kehumasan</span>
        <span>Seluruh aset merek &amp; identitas visual resmi HUMASPACE dilindungi</span>
      </footer>
    </div>
  );
};

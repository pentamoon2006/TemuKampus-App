import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { User } from '../types';
import {
  authenticateUser,
  validateRegisterForm,
  type RegisterErrors,
} from '../utils/logic';

interface LoginViewProps {
  users: readonly User[];
  onBack: () => void;
  onGoRegister: () => void;
  onSuccess: (user: User) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  users,
  onBack,
  onGoRegister,
  onSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = authenticateUser(email, password, users);
    if (res.error || !res.user) {
      setError(res.error ?? 'Gagal masuk.');
      return;
    }
    setError(null);
    onSuccess(res.user);
  };

  return (
    <main className="min-h-screen bg-white px-6 py-6 flex flex-col">
      <header className="flex items-center gap-3 mb-6">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke halaman utama"
          className="min-w-[44px] min-h-[44px] -ml-2 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <ArrowLeft size={20} strokeWidth={2.2} />
        </button>
        <BrandLogo size="sm" />
      </header>

      <div className="space-y-1.5 mb-6">
        <h1 className="text-2xl font-display font-bold text-slate-900">
          Masuk ke Akun
        </h1>
        <p className="text-sm text-slate-600">
          Gunakan email dan kata sandi yang terdaftar di TemuKampus.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
        >
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 flex-1" noValidate>
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Email Kampus / Pribadi
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            placeholder="nama@unj.ac.id"
            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Kata Sandi
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Masukkan kata sandi"
              className="w-full min-h-[46px] pl-3.5 pr-12 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
              }
              className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-500 hover:text-slate-800 rounded-lg"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors shadow-sm shadow-blue-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
          >
            Masuk Sekarang
          </button>
        </div>

        <p className="text-center text-xs text-slate-500 pt-2">
          Akun demo tersedia: <span className="font-mono">raka.pratama@unj.ac.id</span> /{' '}
          <span className="font-mono">mahasiswa123</span>
        </p>
      </form>

      <div className="pt-6 border-t border-slate-100 text-center">
        <p className="text-sm text-slate-600">
          Belum punya akun?{' '}
          <button
            type="button"
            onClick={onGoRegister}
            className="font-semibold text-[#2563EB] hover:underline py-2 px-1"
          >
            Daftar Akun
          </button>
        </p>
      </div>
    </main>
  );
};

interface RegisterViewProps {
  users: readonly User[];
  onBack: () => void;
  onGoLogin: () => void;
  onRegister: (user: User) => void;
}

export const RegisterView: React.FC<RegisterViewProps> = ({
  users,
  onBack,
  onGoLogin,
  onRegister,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nim, setNim] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateRegisterForm(
      { name, email, nim, whatsapp, password },
      users
    );
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      nim: nim.trim(),
      whatsapp: whatsapp.trim(),
      password,
      createdAt: new Date().toISOString(),
    };
    onRegister(newUser);
  };

  return (
    <main className="min-h-screen bg-white px-6 py-6 flex flex-col">
      <header className="flex items-center gap-3 mb-6">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke halaman utama"
          className="min-w-[44px] min-h-[44px] -ml-2 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <ArrowLeft size={20} strokeWidth={2.2} />
        </button>
        <BrandLogo size="sm" />
      </header>

      <div className="space-y-1.5 mb-6">
        <h1 className="text-2xl font-display font-bold text-slate-900">
          Daftar Akun Baru
        </h1>
        <p className="text-sm text-slate-600">
          Lengkapi profil agar penemu atau pemilik barang mudah menghubungi Anda.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 flex-1" noValidate>
        <div>
          <label
            htmlFor="reg-name"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Nama Lengkap <span className="text-red-600">*</span>
          </label>
          <input
            id="reg-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Contoh: Nadia Putri Maharani"
            className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.name
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-email"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="nama@unj.ac.id"
            className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.email
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-nim"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            NIM <span className="text-slate-400 font-normal">(opsional)</span>
          </label>
          <input
            id="reg-nim"
            type="text"
            inputMode="numeric"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
            placeholder="Contoh: 1512622014"
            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="reg-whatsapp"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Nomor WhatsApp <span className="text-red-600">*</span>
          </label>
          <input
            id="reg-whatsapp"
            type="tel"
            value={whatsapp}
            onChange={(e) => {
              setWhatsapp(e.target.value);
              setErrors((prev) => ({ ...prev, whatsapp: undefined }));
            }}
            placeholder="081234567890"
            className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.whatsapp
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
            }`}
          />
          {errors.whatsapp && (
            <p className="mt-1 text-xs text-red-600">{errors.whatsapp}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-password"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Kata Sandi <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              placeholder="Minimal 6 karakter"
              className={`w-full min-h-[46px] pl-3.5 pr-12 py-2.5 rounded-xl border text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.password
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
              }
              className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-500 hover:text-slate-800 rounded-lg"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-600">{errors.password}</p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors shadow-sm shadow-blue-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
          >
            Buat Akun
          </button>
        </div>
      </form>

      <div className="pt-6 border-t border-slate-100 text-center">
        <p className="text-sm text-slate-600">
          Sudah punya akun?{' '}
          <button
            type="button"
            onClick={onGoLogin}
            className="font-semibold text-[#2563EB] hover:underline py-2 px-1"
          >
            Masuk
          </button>
        </p>
      </div>
    </main>
  );
};

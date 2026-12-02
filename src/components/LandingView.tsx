import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, ShieldCheck, Zap } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface LandingViewProps {
  onGoLogin: () => void;
  onGoRegister: () => void;
  onInstantDemo: () => void;
  onReplayWelcome?: () => void;
  activeItemsCount: number;
}

export const LandingView: React.FC<LandingViewProps> = ({
  onGoLogin,
  onGoRegister,
  onInstantDemo,
  onReplayWelcome,
  activeItemsCount,
}) => {
  return (
    <main className="min-h-screen flex flex-col justify-between bg-white px-6 py-7">
      <div className="space-y-6">
        <header className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <BrandLogo size="md" />
            <span className="text-xs font-semibold text-[#059669] tabular-nums whitespace-nowrap">
              {activeItemsCount} barang aktif
            </span>
          </div>
          <div
            className="w-full h-1 rounded-full overflow-hidden flex"
            aria-hidden="true"
          >
            <div className="flex-1 bg-[#10B981]" />
            <div className="flex-1 bg-[#FACC15]" />
            <div className="flex-1 bg-[#2563EB]" />
          </div>
        </header>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#059669]">
              Selamat Datang di TemuKampus
            </p>
            {onReplayWelcome && (
              <button
                type="button"
                onClick={onReplayWelcome}
                className="text-xs font-medium text-[#2563EB] hover:underline whitespace-nowrap"
              >
                Putar Animasi
              </button>
            )}
          </div>
          <h1 className="text-[26px] leading-[1.2] font-display font-extrabold text-slate-900 tracking-tight text-balance">
            Temukan Kembali Barang Hilang di Lingkungan Kampus
          </h1>
          <p className="text-[14px] leading-relaxed text-slate-600">
            TemuKampus menghubungkan mahasiswa yang menemukan barang tercecer di
            fakultas, perpustakaan, kantin, hingga area parkir langsung dengan
            pemiliknya secara cepat dan terverifikasi.
          </p>
        </motion.section>

        <section
          aria-label="Keunggulan platform"
          className="space-y-3.5 pt-3 border-t border-slate-100"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] border border-blue-100 flex items-center justify-center shrink-0">
              <MapPin size={18} strokeWidth={2.2} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                16 Titik Lokasi Resmi Kampus
              </h2>
              <p className="text-xs leading-relaxed text-slate-600 mt-0.5">
                Pelaporan terstruktur berdasarkan Zona Fakultas, Gedung &amp;
                Perpustakaan, Kantin, dan Area Parkir.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-yellow-50 text-yellow-700 border border-yellow-200 flex items-center justify-center shrink-0">
              <ShieldCheck size={18} strokeWidth={2.2} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Verifikasi Ciri Khusus Sebelum Serah Terima
              </h2>
              <p className="text-xs leading-relaxed text-slate-600 mt-0.5">
                Hubungi penemu langsung via WhatsApp dan pastikan kecocokan ciri
                barang demi keamanan bersama.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="space-y-3 pt-7">
        <button
          type="button"
          onClick={onInstantDemo}
          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#059669] hover:bg-[#047857] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-sm shadow-emerald-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#10B981]"
        >
          <Zap size={18} strokeWidth={2.3} aria-hidden="true" />
          <span>Masuk Instan (Demo Mahasiswa)</span>
        </button>

        <button
          type="button"
          onClick={onGoLogin}
          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-sm shadow-blue-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
        >
          <span>Masuk</span>
          <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onGoRegister}
          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] active:scale-[0.99] text-slate-950 font-semibold text-sm flex items-center justify-center transition-all shadow-sm shadow-yellow-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EAB308]"
        >
          Daftar Akun
        </button>
      </div>
    </main>
  );
};

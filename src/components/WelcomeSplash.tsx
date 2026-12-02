import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface WelcomeSplashProps {
  onComplete: () => void;
  activeItemsCount: number;
}

export const WelcomeSplash: React.FC<WelcomeSplashProps> = ({
  onComplete,
  activeItemsCount,
}) => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <main
      aria-label="Sambutan TemuKampus"
      className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-white via-blue-50/40 to-emerald-50/50 px-6 py-8 relative overflow-hidden"
    >
      {/* Top tri-color geometric bar (Hijau - Kuning - Biru) */}
      <div
        className="w-full h-1.5 rounded-full overflow-hidden flex shrink-0"
        aria-hidden="true"
      >
        <div className="flex-1 bg-[#10B981]" />
        <div className="flex-1 bg-[#FACC15]" />
        <div className="flex-1 bg-[#2563EB]" />
      </div>

      {/* Center Animated Logo & Welcome Message */}
      <div className="flex-1 flex flex-col items-center justify-center text-center py-6 space-y-5">
        <div className="relative w-52 h-52 flex items-center justify-center shrink-0">
          {/* Outer pulsing rings in Kuning & Biru contained cleanly inside w-52 h-52 */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.65, 0.25, 0.65] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-36 h-36 rounded-[34px] border-2 border-[#FACC15]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: [1.0, 1.14, 1.0], opacity: [0.45, 0.12, 0.45] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.35,
            }}
            className="absolute w-44 h-44 rounded-[40px] border-2 border-[#2563EB]/45"
          />

          {/* Main Logo Animation */}
          <motion.div
            initial={{ scale: 0.55, opacity: 0, y: 20, rotate: -4 }}
            animate={{ scale: 1, opacity: 1, y: 0, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 220,
              damping: 18,
              duration: 0.7,
            }}
            className="relative z-10"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.7,
              }}
              className="w-28 h-28 rounded-[26px] overflow-hidden shadow-xl shadow-emerald-950/15 ring-4 ring-white bg-[#163D2D]"
            >
              <img
                src="/assets/aistudio/image_e0c37241.png"
                alt="Logo TemuKampus"
                className="w-full h-full object-cover scale-[1.18]"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Welcome Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="space-y-3 max-w-[340px]"
        >
          <p className="text-xs font-semibold tracking-wide text-[#059669]">
            Selamat Datang di
          </p>
          <h1 className="text-3xl font-display font-extrabold tracking-tight text-slate-900">
            Temu<span className="text-[#2563EB]">Kampus</span>
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Platform pelaporan dan pencarian barang hilang lingkungan kampus.
            Saat ini terdapat{' '}
            <span className="font-semibold text-[#059669] tabular-nums">
              {activeItemsCount} barang temuan
            </span>{' '}
            yang siap dikembalikan ke pemiliknya.
          </p>
        </motion.div>

        {/* Animated loading/entry bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-44 h-1.5 bg-slate-200/80 rounded-full overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 3.0, ease: 'linear' }}
            className="h-full origin-left bg-gradient-to-r from-[#10B981] via-[#FACC15] to-[#2563EB]"
          />
        </motion.div>
      </div>

      {/* Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.45 }}
        className="space-y-2.5"
      >
        <button
          type="button"
          onClick={onComplete}
          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm shadow-blue-600/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
        >
          <span>Mulai Sekarang</span>
          <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </motion.div>
    </main>
  );
};

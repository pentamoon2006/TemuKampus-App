import React from 'react';
import {
  ArrowLeft,
  CalendarClock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
  Tag,
  User as UserIcon,
} from 'lucide-react';
import type { FoundItem } from '../types';
import { buildWhatsAppUrl, formatIndonesianDateTime } from '../utils/logic';
import { ItemImage } from './ItemImage';
import { StatusBadge } from './StatusBadge';

interface DetailViewProps {
  item: FoundItem | undefined;
  onBack: () => void;
}

export const DetailView: React.FC<DetailViewProps> = ({ item, onBack }) => {
  if (!item) {
    return (
      <div className="min-h-screen bg-white p-6 flex flex-col items-center justify-center text-center space-y-3">
        <p className="text-sm font-semibold text-slate-800">
          Data barang tidak ditemukan.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
        >
          Kembali
        </button>
      </div>
    );
  }

  const whatsappUrl = buildWhatsAppUrl(
    item.finderWhatsapp,
    item.name,
    item.location
  );

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <header className="sticky top-0 z-30 h-[54px] bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3 flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali"
          className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <ArrowLeft size={20} strokeWidth={2.2} />
        </button>
        <h1 className="text-base font-display font-bold text-slate-900 truncate">
          Detail Penemuan Barang
        </h1>
      </header>

      <div className="bg-white border-b border-slate-200/80">
        <div className="w-full bg-slate-100 max-h-[360px] overflow-hidden">
          <ItemImage
            src={item.imageUrl}
            alt={item.name}
            className="w-full max-h-[360px] object-cover"
          />
        </div>

        <div className="p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80 px-2.5 py-1 text-xs font-medium">
              <Tag size={12} aria-hidden="true" />
              <span>{item.category}</span>
            </span>
            <StatusBadge status={item.status} />
          </div>

          <h2 className="text-xl font-display font-bold text-slate-900 leading-snug">
            {item.name}
          </h2>

          <p className="text-sm leading-relaxed text-slate-700">
            {item.description}
          </p>
        </div>
      </div>

      <div className="p-4 space-y-3.5">
        {/* Lokasi & Waktu */}
        <section
          aria-label="Informasi lokasi dan waktu penemuan"
          className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3.5"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
              <MapPin size={18} strokeWidth={2.1} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-500">
                Lokasi Penemuan Utama
              </p>
              <p className="text-sm font-semibold text-slate-900 mt-0.5">
                {item.location}
              </p>
              {item.specificPoint && (
                <p className="text-xs text-slate-600 mt-1">
                  Titik spesifik: {item.specificPoint}
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-yellow-50 text-yellow-700 border border-yellow-200 flex items-center justify-center shrink-0">
              <CalendarClock size={18} strokeWidth={2.1} aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500">
                Tanggal &amp; Waktu Ditemukan
              </p>
              <p className="text-sm font-semibold text-slate-900 mt-0.5 tabular-nums">
                {formatIndonesianDateTime(item.foundAt)} WIB
              </p>
            </div>
          </div>
        </section>

        {/* Kartu Penemu */}
        <section
          aria-label="Informasi penemu"
          className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3"
        >
          <h3 className="text-xs font-semibold text-slate-500">
            Informasi Penemu
          </h3>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-[#059669] border border-emerald-200 flex items-center justify-center shrink-0">
                <UserIcon size={19} strokeWidth={2.1} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {item.finderName}
                </p>
                <p className="text-xs text-slate-600 flex items-center gap-1 mt-0.5 font-mono tabular-nums">
                  <Phone size={11} aria-hidden="true" />
                  <span>{item.finderWhatsapp}</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Kotak Peringatan Keamanan */}
        <aside
          aria-label="Peringatan keamanan verifikasi"
          className="rounded-2xl bg-yellow-50/90 border border-yellow-300 p-3.5 flex items-start gap-3"
        >
          <ShieldAlert
            size={18}
            className="text-yellow-800 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="text-xs leading-relaxed text-yellow-950">
            <p className="font-semibold mb-0.5">
              Verifikasi Keamanan Serah Terima
            </p>
            <p className="text-yellow-900">
              Demi mencegah salah klaim, penemu berhak meminta pemilik
              menyebutkan ciri khusus barang (isi, stiker, atau bukti foto)
              sebelum barang diserahkan di area kampus.
            </p>
          </div>
        </aside>

        {/* CTA WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[50px] px-4 py-3.5 rounded-xl bg-[#059669] hover:bg-[#047857] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm shadow-emerald-600/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#10B981]"
        >
          <MessageCircle size={19} strokeWidth={2.2} aria-hidden="true" />
          <span>Hubungi Penemu via WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

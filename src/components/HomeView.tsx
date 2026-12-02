import React from 'react';
import { MapPin, CheckCircle2, X, Search } from 'lucide-react';
import type { CategoryFilter, FoundItem, User } from '../types';
import { FILTER_CATEGORIES } from '../constants/locations';
import { ItemImage } from './ItemImage';
import { StatusBadge } from './StatusBadge';

interface HomeViewProps {
  user: User;
  items: readonly FoundItem[];
  selectedCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  onSelectItem: (itemId: string) => void;
  onGoSearch: () => void;
  successMessage: string | null;
  onDismissSuccess: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  items,
  selectedCategory,
  onSelectCategory,
  onSelectItem,
  onGoSearch,
  successMessage,
  onDismissSuccess,
}) => {
  const firstName = user.name.trim().split(/\s+/)[0] || 'Mahasiswa';

  const visibleItems = items.filter((item) => {
    const isActive =
      item.status === 'Menunggu' || item.status === 'Sedang Diklaim';
    if (!isActive) return false;
    if (selectedCategory !== 'Semua' && item.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  // Sort newest first so newly reported items appear at the top immediately
  const sortedItems = [...visibleItems].sort(
    (a, b) => new Date(b.foundAt).getTime() - new Date(a.foundAt).getTime()
  );

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="h-[52px] px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg overflow-hidden ring-1 ring-emerald-900/15 bg-[#163D2D] shrink-0">
              <img
                src="/assets/aistudio/image_e0c37241.png"
                alt="Logo TemuKampus"
                className="w-full h-full object-cover scale-[1.18]"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#059669] leading-none">
                TemuKampus
              </p>
              <h1 className="text-base font-display font-bold text-slate-900 truncate mt-0.5">
                Halo, {firstName}
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoSearch}
            aria-label="Cari barang temuan"
            className="min-w-[44px] min-h-[44px] -mr-2 rounded-xl flex items-center justify-center text-[#2563EB] hover:bg-blue-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <Search size={20} strokeWidth={2.2} />
          </button>
        </div>
        <div className="h-0.5 w-full flex" aria-hidden="true">
          <div className="flex-1 bg-[#10B981]" />
          <div className="flex-1 bg-[#FACC15]" />
          <div className="flex-1 bg-[#2563EB]" />
        </div>
      </header>

      <div className="px-4 pt-3.5 space-y-3.5">
        {successMessage && (
          <div
            role="status"
            className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2
                size={16}
                className="text-[#059669] shrink-0"
                aria-hidden="true"
              />
              <span>{successMessage}</span>
            </div>
            <button
              type="button"
              onClick={onDismissSuccess}
              aria-label="Tutup notifikasi"
              className="min-w-[32px] min-h-[32px] rounded-lg flex items-center justify-center text-emerald-700 hover:bg-emerald-100 shrink-0"
            >
              <X size={15} />
            </button>
          </div>
        )}

        <div
          role="tablist"
          aria-label="Filter kategori barang"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {FILTER_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  active
                    ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/15'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-display font-bold text-slate-900">
            Barang Temuan Terbaru
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {sortedItems.length} barang
          </span>
        </div>

        {sortedItems.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800">
              Belum ada barang di kategori {selectedCategory}
            </p>
            <p className="text-xs text-slate-500">
              Coba pilih kategori lain atau gunakan menu Pencarian untuk cek
              lokasi kampus.
            </p>
            {selectedCategory !== 'Semua' && (
              <button
                type="button"
                onClick={() => onSelectCategory('Semua')}
                className="mt-2 inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-blue-50 text-[#2563EB] text-xs font-semibold hover:bg-blue-100 transition-colors"
              >
                Lihat Semua Kategori
              </button>
            )}
          </div>
        ) : (
          <div
            data-testid="masonry-grid"
            className="columns-2 gap-3 space-y-3"
          >
            {sortedItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item.id)}
                className="break-inside-avoid w-full text-left block bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-blue-300 hover:shadow-md transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <div className="w-full overflow-hidden bg-slate-100">
                  <ItemImage
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-auto max-h-60 object-cover block"
                  />
                </div>
                <div className="p-2.5 space-y-2">
                  <h3 className="text-[13px] font-display font-semibold text-slate-900 leading-snug line-clamp-2">
                    {item.name}
                  </h3>
                  <div className="flex items-start gap-1 text-[11px] text-slate-600 leading-tight">
                    <MapPin
                      size={12}
                      className="text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="line-clamp-2">{item.location}</span>
                  </div>
                  <div>
                    <StatusBadge status={item.status} compact />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

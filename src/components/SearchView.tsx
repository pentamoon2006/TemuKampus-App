import React from 'react';
import { MapPin, RotateCcw, Search, X } from 'lucide-react';
import type {
  CategoryFilter,
  FoundItem,
  SearchFilterState,
  SortOrder,
} from '../types';
import { CAMPUS_ZONES, FILTER_CATEGORIES } from '../constants/locations';
import { filterPublicItems, formatShortDate } from '../utils/logic';
import { ItemImage } from './ItemImage';
import { StatusBadge } from './StatusBadge';

interface SearchViewProps {
  items: readonly FoundItem[];
  filters: SearchFilterState;
  onChangeFilters: (next: SearchFilterState) => void;
  onResetFilters: () => void;
  onSelectItem: (itemId: string) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  items,
  filters,
  onChangeFilters,
  onResetFilters,
  onSelectItem,
}) => {
  const results = filterPublicItems(items, filters);
  const hasActiveFilter =
    filters.query.trim() !== '' ||
    filters.category !== 'Semua' ||
    filters.location !== '' ||
    filters.sortOrder !== 'terbaru';

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 h-[54px] bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 flex items-center">
        <h1 className="text-base font-display font-bold text-slate-900">
          Cari Barang Temuan
        </h1>
      </header>

      <div className="px-4 pt-3.5 space-y-3">
        {/* Search Input */}
        <div className="relative">
          <label htmlFor="search-keyword" className="sr-only">
            Cari nama barang, deskripsi, atau lokasi gedung
          </label>
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="search-keyword"
            type="search"
            value={filters.query}
            onChange={(e) =>
              onChangeFilters({ ...filters, query: e.target.value })
            }
            placeholder="Cari nama barang, ciri, atau gedung..."
            className="w-full min-h-[46px] pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, query: '' })}
              aria-label="Hapus kata kunci"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-lg"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor="search-category"
              className="block text-[11px] font-semibold text-slate-600 mb-1"
            >
              Kategori
            </label>
            <select
              id="search-category"
              value={filters.category}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  category: e.target.value as CategoryFilter,
                })
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
            >
              {FILTER_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="search-sort"
              className="block text-[11px] font-semibold text-slate-600 mb-1"
            >
              Urutan Waktu
            </label>
            <select
              id="search-sort"
              value={filters.sortOrder}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  sortOrder: e.target.value as SortOrder,
                })
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="terbaru">Terbaru</option>
              <option value="terlama">Terlama</option>
            </select>
          </div>
        </div>

        {/* Campus Location Filter with <optgroup> */}
        <div>
          <label
            htmlFor="search-location"
            className="block text-[11px] font-semibold text-slate-600 mb-1"
          >
            Lokasi Kampus
          </label>
          <select
            id="search-location"
            value={filters.location}
            onChange={(e) =>
              onChangeFilters({ ...filters, location: e.target.value })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">Semua Lokasi Kampus (16 Area)</option>
            {CAMPUS_ZONES.map((group) => (
              <optgroup key={group.zone} label={group.zone}>
                {group.locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        {/* Result Count & Reset Bar */}
        <div className="flex items-center justify-between pt-1 pb-0.5">
          <p className="text-xs font-medium text-slate-600 tabular-nums">
            Ditemukan{' '}
            <span className="font-bold text-slate-900">{results.length}</span>{' '}
            barang
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            disabled={!hasActiveFilter}
            className="text-xs font-semibold text-[#2563EB] disabled:text-slate-400 hover:underline py-1"
          >
            Reset Filter
          </button>
        </div>

        {/* Search Results */}
        {results.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2.5">
            <p className="text-sm font-semibold text-slate-800">
              Tidak ada barang yang cocok
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Coba ubah kata kunci pencarian atau pilih opsi Reset Filter untuk
              melihat semua temuan aktif.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-1 inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          </div>
        ) : (
          <div className="space-y-2.5" data-testid="search-results">
            {results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item.id)}
                className="w-full text-left bg-white rounded-2xl border border-slate-200/90 p-2.5 flex gap-3 items-stretch hover:border-blue-300 hover:shadow-sm transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <ItemImage
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <span className="truncate">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums shrink-0">
                        {formatShortDate(item.foundAt)}
                      </span>
                    </div>
                    <h3 className="text-sm font-display font-semibold text-slate-900 line-clamp-1">
                      {item.name}
                    </h3>
                    <div className="flex items-start gap-1 text-xs text-slate-600">
                      <MapPin
                        size={13}
                        className="text-[#2563EB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="line-clamp-1">{item.location}</span>
                    </div>
                  </div>
                  <div className="pt-1">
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

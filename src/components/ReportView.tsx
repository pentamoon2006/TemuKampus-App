import React, { useRef, useState } from 'react';
import { Camera, Check, AlertCircle, Upload } from 'lucide-react';
import type { FoundItem, ItemCategory, User } from '../types';
import {
  CAMPUS_ZONES,
  ITEM_CATEGORIES,
  QUICK_SAMPLE_PHOTOS,
} from '../constants/locations';
import { validateReportForm, type ReportFormErrors } from '../utils/logic';

interface ReportViewProps {
  user: User;
  onSubmitReport: (item: FoundItem) => void;
}

function getDefaultLocalDateTime(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  const local = new Date(now.getTime() - offsetMs);
  return local.toISOString().slice(0, 16);
}

export const ReportView: React.FC<ReportViewProps> = ({
  user,
  onSubmitReport,
}) => {
  const [imageUrl, setImageUrl] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ItemCategory | ''>('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [specificPoint, setSpecificPoint] = useState('');
  const [foundAt, setFoundAt] = useState(getDefaultLocalDateTime);
  const [finderWhatsapp, setFinderWhatsapp] = useState(user.whatsapp);
  const [errors, setErrors] = useState<ReportFormErrors>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        imageUrl: 'File harus berupa gambar (JPG, PNG, WEBP).',
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setErrors((prev) => ({ ...prev, imageUrl: undefined }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateReportForm({
      name,
      category,
      description,
      location,
      specificPoint,
      foundAt,
      finderWhatsapp,
      imageUrl,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const newItem: FoundItem = {
      id: `item-${Date.now()}`,
      name: name.trim(),
      category: category as ItemCategory,
      description: description.trim(),
      location,
      specificPoint: specificPoint.trim() || undefined,
      foundAt,
      imageUrl,
      status: 'Menunggu',
      finderId: user.id,
      finderName: user.name,
      finderWhatsapp: finderWhatsapp.trim(),
      createdAt: new Date().toISOString(),
    };

    onSubmitReport(newItem);
  };

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 h-[54px] bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 flex items-center">
        <h1 className="text-base font-display font-bold text-slate-900">
          Laporkan Barang Temuan
        </h1>
      </header>

      <form onSubmit={handleSubmit} className="p-4 space-y-4" noValidate>
        {Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2"
          >
            <AlertCircle
              size={16}
              className="shrink-0 mt-0.5 text-red-600"
              aria-hidden="true"
            />
            <span>
              Mohon lengkapi seluruh kolom wajib yang ditandai sebelum mengirim
              laporan.
            </span>
          </div>
        )}

        {/* Photo Upload & Quick Samples */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-800">
              Foto Barang <span className="text-red-600">*</span>
            </span>
            <span className="text-[11px] text-slate-500">
              Unggah atau pilih sampel
            </span>
          </div>

          {imageUrl ? (
            <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={imageUrl}
                alt="Preview foto barang temuan"
                className="w-full max-h-56 object-cover"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-2.5 right-2.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900/85 text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-900 transition-colors"
              >
                <Camera size={14} aria-hidden="true" />
                <span>Ganti Foto</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`w-full flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                errors.imageUrl
                  ? 'border-red-300 bg-red-50/40'
                  : 'border-slate-300 bg-slate-50 hover:border-[#2563EB] hover:bg-blue-50/30'
              }`}
            >
              <Upload
                size={24}
                className="text-[#2563EB] mb-2"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold text-slate-800">
                Unggah Foto dari Perangkat
              </span>
              <span className="text-[11px] text-slate-500 mt-0.5">
                Format JPG atau PNG, otomatis tersimpan
              </span>
            </button>
          )}

          <input
            ref={fileInputRef}
            id="report-photo-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            hidden
          />

          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-slate-600">
              Atau pilih foto sampel cepat:
            </p>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_SAMPLE_PHOTOS.map((sample) => {
                const selected = imageUrl === sample.url;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setImageUrl(sample.url);
                      setErrors((prev) => ({ ...prev, imageUrl: undefined }));
                    }}
                    className={`relative rounded-xl overflow-hidden border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      selected
                        ? 'border-[#2563EB] ring-2 ring-blue-500/25'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img
                      src={sample.url}
                      alt={sample.label}
                      className="w-full h-14 object-cover"
                    />
                    <span className="block px-1.5 py-1 text-[10px] font-medium text-slate-700 truncate bg-white">
                      {sample.label}
                    </span>
                    {selected && (
                      <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center">
                        <Check size={12} strokeWidth={2.8} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {errors.imageUrl && (
            <p className="text-xs text-red-600">{errors.imageUrl}</p>
          )}
        </section>

        {/* Form Fields */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-3.5 space-y-3.5">
          <div>
            <label
              htmlFor="report-name"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Nama Barang <span className="text-red-600">*</span>
            </label>
            <input
              id="report-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Contoh: Botol Minum Stainless Navy"
              className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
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
              htmlFor="report-category"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Kategori <span className="text-red-600">*</span>
            </label>
            <select
              id="report-category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as ItemCategory | '');
                setErrors((prev) => ({ ...prev, category: undefined }));
              }}
              className={`w-full min-h-[44px] px-3 py-2 rounded-xl border bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                errors.category
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
              }`}
            >
              <option value="">Pilih kategori barang</option>
              {ITEM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs text-red-600">{errors.category}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="report-description"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Deskripsi Ciri Fisik <span className="text-red-600">*</span>
            </label>
            <textarea
              id="report-description"
              rows={3}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setErrors((prev) => ({ ...prev, description: undefined }));
              }}
              placeholder="Jelaskan warna, ukuran, merek, atau kondisi barang saat ditemukan..."
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.description
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
              }`}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-600">{errors.description}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="report-location"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Lokasi Penemuan (Gedung / Area Kampus){' '}
              <span className="text-red-600">*</span>
            </label>
            <select
              id="report-location"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setErrors((prev) => ({ ...prev, location: undefined }));
              }}
              className={`w-full min-h-[44px] px-3 py-2 rounded-xl border bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                errors.location
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
              }`}
            >
              <option value="">Pilih lokasi penemuan resmi</option>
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
            {errors.location && (
              <p className="mt-1 text-xs text-red-600">{errors.location}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="report-specific-point"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Detail Titik Lokasi{' '}
              <span className="text-slate-400 font-normal">(opsional)</span>
            </label>
            <input
              id="report-specific-point"
              type="text"
              value={specificPoint}
              onChange={(e) => setSpecificPoint(e.target.value)}
              placeholder="Contoh: Lantai 3 dekat tangga, Meja pojok kantin"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="report-found-at"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Tanggal &amp; Waktu Ditemukan{' '}
              <span className="text-red-600">*</span>
            </label>
            <input
              id="report-found-at"
              type="datetime-local"
              value={foundAt}
              onChange={(e) => {
                setFoundAt(e.target.value);
                setErrors((prev) => ({ ...prev, foundAt: undefined }));
              }}
              className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                errors.foundAt
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
              }`}
            />
            {errors.foundAt && (
              <p className="mt-1 text-xs text-red-600">{errors.foundAt}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="report-whatsapp"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Nomor WhatsApp Penemu <span className="text-red-600">*</span>
            </label>
            <input
              id="report-whatsapp"
              type="tel"
              value={finderWhatsapp}
              onChange={(e) => {
                setFinderWhatsapp(e.target.value);
                setErrors((prev) => ({ ...prev, finderWhatsapp: undefined }));
              }}
              placeholder="081234567890"
              className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.finderWhatsapp
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
              }`}
            />
            {errors.finderWhatsapp && (
              <p className="mt-1 text-xs text-red-600">
                {errors.finderWhatsapp}
              </p>
            )}
          </div>
        </section>

        <button
          type="submit"
          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-semibold text-sm shadow-sm shadow-blue-600/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
        >
          Publikasikan Laporan Temuan
        </button>
      </form>
    </div>
  );
};

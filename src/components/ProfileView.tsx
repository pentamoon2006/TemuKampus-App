import React, { useState } from 'react';
import {
  Check,
  Edit3,
  LogOut,
  MapPin,
  RefreshCw,
  User as UserIcon,
} from 'lucide-react';
import type { FoundItem, ItemStatus, User } from '../types';
import { formatShortDate, getNextStatus } from '../utils/logic';
import { ItemImage } from './ItemImage';
import { StatusBadge } from './StatusBadge';

interface ProfileViewProps {
  user: User;
  userItems: readonly FoundItem[];
  onUpdateProfile: (updates: {
    name: string;
    nim: string;
    whatsapp: string;
  }) => void;
  onChangeItemStatus: (itemId: string, nextStatus: ItemStatus) => void;
  onSelectItem: (itemId: string) => void;
  onLogout: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  userItems,
  onUpdateProfile,
  onChangeItemStatus,
  onSelectItem,
  onLogout,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [nim, setNim] = useState(user.nim);
  const [whatsapp, setWhatsapp] = useState(user.whatsapp);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);

  const sortedMyItems = [...userItems].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = whatsapp.replace(/\D/g, '');
    if (!name.trim()) {
      setProfileError('Nama lengkap tidak boleh kosong.');
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setProfileError('Nomor WhatsApp harus valid (10–15 digit).');
      return;
    }
    setProfileError(null);
    onUpdateProfile({
      name: name.trim(),
      nim: nim.trim(),
      whatsapp: whatsapp.trim(),
    });
    setIsEditing(false);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 h-[54px] bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 flex items-center justify-between">
        <h1 className="text-base font-display font-bold text-slate-900">
          Profil Pengguna
        </h1>
        {!isEditing && (
          <button
            type="button"
            onClick={() => {
              setName(user.name);
              setNim(user.nim);
              setWhatsapp(user.whatsapp);
              setProfileError(null);
              setIsEditing(true);
            }}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#2563EB] hover:bg-blue-50 transition-colors"
          >
            <Edit3 size={14} aria-hidden="true" />
            <span>Edit Profil</span>
          </button>
        )}
      </header>

      <div className="p-4 space-y-5">
        {profileSaved && (
          <div
            role="status"
            className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center gap-2"
          >
            <Check size={15} className="text-[#059669]" aria-hidden="true" />
            <span>Profil berhasil diperbarui.</span>
          </div>
        )}

        {/* User Profile Card */}
        <section
          aria-label="Informasi akun"
          className="bg-white rounded-2xl border border-slate-200/90 p-4"
        >
          {!isEditing ? (
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                <UserIcon size={24} strokeWidth={2} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <h2 className="text-base font-display font-bold text-slate-900 truncate">
                  {user.name}
                </h2>
                <p className="text-xs text-slate-600 truncate">{user.email}</p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 pt-1">
                  <span className="font-mono tabular-nums">
                    NIM: {user.nim || 'Belum diisi'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    WA: {user.whatsapp}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="space-y-3" noValidate>
              <h2 className="text-sm font-display font-bold text-slate-900">
                Edit Profil
              </h2>
              {profileError && (
                <p role="alert" className="text-xs text-red-600">
                  {profileError}
                </p>
              )}
              <div>
                <label
                  htmlFor="profile-name"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Nama Lengkap
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label
                  htmlFor="profile-nim"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  NIM
                </label>
                <input
                  id="profile-nim"
                  type="text"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  placeholder="Opsional"
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label
                  htmlFor="profile-whatsapp"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Nomor WhatsApp
                </label>
                <input
                  id="profile-whatsapp"
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
                >
                  Simpan Perubahan
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors"
                >
                  Batal
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Riwayat Laporan Saya */}
        <section aria-label="Riwayat Laporan Saya" className="space-y-3">
          <div className="flex items-baseline justify-between">
            <h2 className="text-sm font-display font-bold text-slate-900">
              Riwayat Laporan Saya
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {sortedMyItems.length} laporan
            </span>
          </div>

          {sortedMyItems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 text-center space-y-1.5">
              <p className="text-sm font-semibold text-slate-800">
                Belum ada riwayat laporan
              </p>
              <p className="text-xs text-slate-500">
                Barang temuan yang Anda laporkan akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="space-y-3" data-testid="my-reports-list">
              {sortedMyItems.map((item) => {
                const nextStatus = getNextStatus(item.status);
                const isDone = item.status === 'Selesai/Dikembalikan';
                return (
                  <article
                    key={item.id}
                    className={`bg-white rounded-2xl border p-3 space-y-3 transition-colors ${
                      isDone
                        ? 'border-emerald-200/80 bg-emerald-50/20'
                        : 'border-slate-200/90'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectItem(item.id)}
                      className="w-full text-left flex gap-3 items-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                        <ItemImage
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-display font-semibold text-slate-900 truncate">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-600 flex items-center gap-1 truncate">
                          <MapPin
                            size={12}
                            className="text-[#2563EB] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.location}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums shrink-0">
                            {formatShortDate(item.foundAt)}
                          </span>
                        </p>
                        <div className="pt-0.5">
                          <StatusBadge status={item.status} compact />
                        </div>
                      </div>
                    </button>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-500 whitespace-nowrap truncate">
                        {isDone ? 'Selesai (arsip pribadi)' : 'Tampil di beranda'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeItemStatus(item.id, nextStatus)}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-[#2563EB] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        <RefreshCw size={12} aria-hidden="true" />
                        <span>Ubah ke {nextStatus}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Logout */}
        <div className="pt-2">
          <button
            type="button"
            onClick={onLogout}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border border-red-200 text-red-700 hover:bg-red-50 font-semibold text-sm flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <LogOut size={17} strokeWidth={2.2} aria-hidden="true" />
            <span>Keluar dari Akun</span>
          </button>
        </div>
      </div>
    </div>
  );
};

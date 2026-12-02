import type {
  FoundItem,
  ItemStatus,
  ReportFormInput,
  SearchFilterState,
  User,
} from '../types';

export function isPublicItem(item: FoundItem): boolean {
  return item.status === 'Menunggu' || item.status === 'Sedang Diklaim';
}

export function filterPublicItems(
  items: readonly FoundItem[],
  filters: SearchFilterState
): FoundItem[] {
  const q = filters.query.trim().toLowerCase();

  const matched = items.filter((item) => {
    if (!isPublicItem(item)) return false;

    if (filters.category !== 'Semua' && item.category !== filters.category) {
      return false;
    }

    if (filters.location && item.location !== filters.location) {
      return false;
    }

    if (q) {
      const haystack = [
        item.name,
        item.description,
        item.location,
        item.specificPoint ?? '',
        item.category,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  return [...matched].sort((a, b) => {
    const timeA = new Date(a.foundAt).getTime();
    const timeB = new Date(b.foundAt).getTime();
    if (filters.sortOrder === 'terlama') {
      return timeA - timeB;
    }
    return timeB - timeA;
  });
}

export function getNextStatus(current: ItemStatus): ItemStatus {
  if (current === 'Menunggu') return 'Sedang Diklaim';
  if (current === 'Sedang Diklaim') return 'Selesai/Dikembalikan';
  return 'Menunggu';
}

export function formatWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('8')) {
    return `62${digits}`;
  }
  return digits;
}

export function buildWhatsAppUrl(
  phone: string,
  itemName: string,
  location: string
): string {
  const formatted = formatWhatsAppNumber(phone);
  const message = `Halo, saya melihat laporan temuan "${itemName}" di ${location} melalui TemuKampus. Saya ingin mengonfirmasi ciri-ciri barang tersebut karena kemungkinan milik saya.`;
  return `https://wa.me/${formatted}?text=${encodeURIComponent(message)}`;
}

export function formatIndonesianDateTime(dateValue: string): string {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatShortDate(dateValue: string): string {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
  }).format(date);
}

export type ReportFormErrors = Partial<Record<keyof ReportFormInput, string>>;

export function validateReportForm(input: ReportFormInput): ReportFormErrors {
  const errors: ReportFormErrors = {};

  if (!input.imageUrl.trim()) {
    errors.imageUrl = 'Unggah foto barang atau pilih salah satu foto sampel.';
  }
  if (!input.name.trim()) {
    errors.name = 'Nama barang wajib diisi.';
  } else if (input.name.trim().length < 3) {
    errors.name = 'Nama barang minimal 3 karakter.';
  }
  if (!input.category) {
    errors.category = 'Pilih kategori barang.';
  }
  if (!input.description.trim()) {
    errors.description = 'Deskripsi ciri fisik wajib diisi.';
  } else if (input.description.trim().length < 10) {
    errors.description = 'Jelaskan ciri fisik minimal 10 karakter.';
  }
  if (!input.location) {
    errors.location = 'Pilih lokasi penemuan di area kampus.';
  }
  if (!input.foundAt) {
    errors.foundAt = 'Tanggal dan waktu ditemukan wajib diisi.';
  }

  const digits = input.finderWhatsapp.replace(/\D/g, '');
  if (!digits) {
    errors.finderWhatsapp = 'Nomor WhatsApp wajib diisi.';
  } else if (digits.length < 10 || digits.length > 15) {
    errors.finderWhatsapp = 'Masukkan nomor WhatsApp yang valid (10–15 digit).';
  }

  return errors;
}

export interface RegisterInput {
  name: string;
  email: string;
  nim: string;
  whatsapp: string;
  password: string;
}

export type RegisterErrors = Partial<Record<keyof RegisterInput, string>>;

export function validateRegisterForm(
  input: RegisterInput,
  existingUsers: readonly User[]
): RegisterErrors {
  const errors: RegisterErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Nama lengkap wajib diisi.';
  }
  const emailNorm = input.email.trim().toLowerCase();
  if (!emailNorm) {
    errors.email = 'Email wajib diisi.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
    errors.email = 'Format email tidak valid.';
  } else if (existingUsers.some((u) => u.email.toLowerCase() === emailNorm)) {
    errors.email = 'Email sudah terdaftar. Silakan masuk ke akun Anda.';
  }

  const waDigits = input.whatsapp.replace(/\D/g, '');
  if (!waDigits) {
    errors.whatsapp = 'Nomor WhatsApp wajib diisi.';
  } else if (waDigits.length < 10 || waDigits.length > 15) {
    errors.whatsapp = 'Nomor WhatsApp harus terdiri dari 10–15 digit.';
  }

  if (!input.password) {
    errors.password = 'Kata sandi wajib diisi.';
  } else if (input.password.length < 6) {
    errors.password = 'Kata sandi minimal 6 karakter.';
  }

  return errors;
}

export function authenticateUser(
  email: string,
  password: string,
  users: readonly User[]
): { user: User | null; error: string | null } {
  const emailNorm = email.trim().toLowerCase();
  if (!emailNorm || !password) {
    return { user: null, error: 'Masukkan email dan kata sandi Anda.' };
  }

  const found = users.find(
    (u) => u.email.toLowerCase() === emailNorm && u.password === password
  );

  if (!found) {
    return {
      user: null,
      error: 'Email atau kata sandi salah. Periksa kembali kredensial Anda.',
    };
  }

  return { user: found, error: null };
}

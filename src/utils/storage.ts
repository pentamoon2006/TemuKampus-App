import type { FoundItem, User } from '../types';
import cardholderSvg from '../assets/illustrations/cardholder_ktm.svg';
import payungSvg from '../assets/illustrations/payung_lipat.svg';

const USERS_KEY = 'temukampus_users_v1';
const ITEMS_KEY = 'temukampus_items_v1';
const SESSION_KEY = 'temukampus_session_v1';

export const DEMO_USER: User = {
  id: 'user-demo-01',
  name: 'Raka Pratama',
  email: 'raka.pratama@unj.ac.id',
  nim: '1512622014',
  whatsapp: '081288445566',
  password: 'mahasiswa123',
  createdAt: '2026-11-28T08:00:00.000Z',
};

const SEED_OTHER_USERS: User[] = [
  DEMO_USER,
  {
    id: 'user-siti-02',
    name: 'Siti Aisyah',
    email: 'siti.aisyah@unj.ac.id',
    nim: '1401622045',
    whatsapp: '085711223344',
    password: 'password123',
    createdAt: '2026-11-25T09:30:00.000Z',
  },
  {
    id: 'user-bagas-03',
    name: 'Bagas Wijaya',
    email: 'bagas.wijaya@unj.ac.id',
    nim: '1203621088',
    whatsapp: '081399001122',
    password: 'password123',
    createdAt: '2026-11-26T11:15:00.000Z',
  },
];

export const INITIAL_SAMPLE_ITEMS: FoundItem[] = [
  {
    id: 'item-01',
    name: 'Tumbler Stainless Navy 600ml',
    category: 'Barang Pribadi',
    description:
      'Botol minum stainless warna biru dongker matte dengan tutup ulir hitam. Kondisi masih penuh air dan terdapat goresan tipis di bagian bawah.',
    location: 'UPT Perpustakaan UNJ',
    specificPoint: 'Lantai 2, meja baca pojok dekat jendela timur',
    foundAt: '2026-12-02T11:30',
    imageUrl: '/src/assets/images/item_tumbler_biru_1796250395751.jpg',
    status: 'Menunggu',
    finderId: DEMO_USER.id,
    finderName: DEMO_USER.name,
    finderWhatsapp: DEMO_USER.whatsapp,
    createdAt: '2026-12-02T11:35:00.000Z',
  },
  {
    id: 'item-02',
    name: 'Earbuds TWS Putih (Charging Case)',
    category: 'Elektronik',
    description:
      'Casing pengisi daya TWS warna putih glossy berisi kedua earbud di dalamnya. Lampu indikator masih menyala hijau saat dibuka.',
    location: 'Kantin Blok M',
    specificPoint: 'Meja beton tengah dekat konter minuman',
    foundAt: '2026-12-02T10:15',
    imageUrl: '/src/assets/images/item_tws_earbuds_1796250395657.jpg',
    status: 'Sedang Diklaim',
    finderId: 'user-siti-02',
    finderName: 'Siti Aisyah',
    finderWhatsapp: '085711223344',
    createdAt: '2026-12-02T10:20:00.000Z',
  },
  {
    id: 'item-03',
    name: 'Kalkulator Ilmiah Casio FX-991EX',
    category: 'Perlengkapan Kuliah',
    description:
      'Kalkulator scientific warna abu-abu gelap tertinggal di atas meja kuliah setelah jam mata kuliah Kalkulus berakhir.',
    location: 'Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA)',
    specificPoint: 'Gedung Hasjim Asjarie Lt. 4, Ruang 405 baris depan',
    foundAt: '2026-12-02T09:10',
    imageUrl: '/src/assets/images/item_kalkulator_ilmiah_1796250396491.jpg',
    status: 'Menunggu',
    finderId: 'user-bagas-03',
    finderName: 'Bagas Wijaya',
    finderWhatsapp: '081399001122',
    createdAt: '2026-12-02T09:18:00.000Z',
  },
  {
    id: 'item-04',
    name: 'Kacamata Frame Bulat Emas & Hardcase',
    category: 'Aksesoris',
    description:
      'Kacamata minus bingkai kawat tipis warna emas beserta kotak keras berlapis kain krem. Ditemukan tergeletak di bangku taman.',
    location: 'Gedung Raden Dewi Sartika',
    specificPoint: 'Bangku batu taman sisi utara lobi utama',
    foundAt: '2026-12-01T16:40',
    imageUrl: '/src/assets/images/item_kacamata_bulat_1796250396653.jpg',
    status: 'Menunggu',
    finderId: 'user-siti-02',
    finderName: 'Siti Aisyah',
    finderWhatsapp: '085711223344',
    createdAt: '2026-12-01T16:45:00.000Z',
  },
  {
    id: 'item-05',
    name: 'Smart Key Motor Honda + Lanyard Biru',
    category: 'Barang Pribadi',
    description:
      'Kunci keyless motor warna hitam dengan tali gantungan kain biru royal. Sudah dititipkan sementara ke pos satpam dekat area parkir.',
    location: 'Parkir Spiral',
    specificPoint: 'Selasar lantai dasar dekat tangga keluar sisi barat',
    foundAt: '2026-12-01T15:05',
    imageUrl: '/src/assets/images/item_kunci_motor_1796250396791.jpg',
    status: 'Sedang Diklaim',
    finderId: DEMO_USER.id,
    finderName: DEMO_USER.name,
    finderWhatsapp: DEMO_USER.whatsapp,
    createdAt: '2026-12-01T15:10:00.000Z',
  },
  {
    id: 'item-06',
    name: 'Powerbank Putih 10.000mAh + Kabel Type-C',
    category: 'Elektronik',
    description:
      'Powerbank tipis warna putih bersih lengkap dengan kabel pendek USB-C abu-abu model braided yang masih terpasang.',
    location: 'Gedung SFD Tower A',
    specificPoint: 'Area duduk komunal Lantai 3 dekat colokan dinding',
    foundAt: '2026-12-01T13:20',
    imageUrl: '/src/assets/images/item_powerbank_putih_1796250397892.jpg',
    status: 'Menunggu',
    finderId: 'user-bagas-03',
    finderName: 'Bagas Wijaya',
    finderWhatsapp: '081399001122',
    createdAt: '2026-12-01T13:25:00.000Z',
  },
  {
    id: 'item-07',
    name: 'Card Holder Kulit Coklat & KTM Fakultas Teknik',
    category: 'Dokumen',
    description:
      'Dompet kartu kulit sintetis warna coklat tua berisi Kartu Tanda Mahasiswa dan 1 kartu e-money. Nama pemilik akan dikonfirmasi via chat.',
    location: 'Fakultas Teknik (FT)',
    specificPoint: 'Koridor Lantai 1 depan ruang administrasi',
    foundAt: '2026-11-30T14:50',
    imageUrl: cardholderSvg,
    status: 'Menunggu',
    finderId: 'user-siti-02',
    finderName: 'Siti Aisyah',
    finderWhatsapp: '085711223344',
    createdAt: '2026-11-30T14:55:00.000Z',
  },
  {
    id: 'item-08',
    name: 'Payung Lipat Otomatis Biru Tua',
    category: 'Barang Pribadi',
    description:
      'Payung lipat ringkas warna biru navy dengan sarung kain senada dan gagang hitam. Tertinggal di dekat rak penitipan tas kantin.',
    location: 'Kantin Daksinapati',
    specificPoint: 'Meja paling kanan dekat pintu masuk sisi parkiran',
    foundAt: '2026-11-30T12:15',
    imageUrl: payungSvg,
    status: 'Menunggu',
    finderId: 'user-bagas-03',
    finderName: 'Bagas Wijaya',
    finderWhatsapp: '081399001122',
    createdAt: '2026-11-30T12:20:00.000Z',
  },
];

export function loadUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify(SEED_OTHER_USERS));
      return [...SEED_OTHER_USERS];
    }
    const parsed = JSON.parse(raw) as User[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(USERS_KEY, JSON.stringify(SEED_OTHER_USERS));
      return [...SEED_OTHER_USERS];
    }
    return parsed;
  } catch {
    return [...SEED_OTHER_USERS];
  }
}

export function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function loadItems(): FoundItem[] {
  try {
    const raw = localStorage.getItem(ITEMS_KEY);
    if (!raw) {
      localStorage.setItem(ITEMS_KEY, JSON.stringify(INITIAL_SAMPLE_ITEMS));
      return [...INITIAL_SAMPLE_ITEMS];
    }
    const parsed = JSON.parse(raw) as FoundItem[];
    if (!Array.isArray(parsed)) {
      localStorage.setItem(ITEMS_KEY, JSON.stringify(INITIAL_SAMPLE_ITEMS));
      return [...INITIAL_SAMPLE_ITEMS];
    }
    return parsed;
  } catch {
    return [...INITIAL_SAMPLE_ITEMS];
  }
}

export function saveItems(items: FoundItem[]): void {
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
}

export function loadSessionUserId(): string | null {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function saveSessionUserId(userId: string | null): void {
  try {
    if (userId) {
      localStorage.setItem(SESSION_KEY, userId);
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

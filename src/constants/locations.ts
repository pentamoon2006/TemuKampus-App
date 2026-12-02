import type { CampusZoneGroup, CategoryFilter, ItemCategory, ItemStatus } from '../types';

export const CAMPUS_ZONES: readonly CampusZoneGroup[] = [
  {
    zone: 'Zona Fakultas',
    locations: [
      'Fakultas Ilmu Pendidikan (FIP)',
      'Fakultas Bahasa dan Seni (FBS)',
      'Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA)',
      'Fakultas Ilmu Sosial dan Hukum (FISH)',
      'Fakultas Teknik (FT)',
      'Fakultas Ekonomi dan Bisnis (FEB)',
    ],
  },
  {
    zone: 'Zona Gedung & Perpustakaan',
    locations: [
      'UPT Perpustakaan UNJ',
      'Gedung SFD Tower A',
      'Gedung SFD Tower B',
      'Gedung Raden Dewi Sartika',
      'Gedung Raden Ajeng Kartini',
    ],
  },
  {
    zone: 'Zona Kantin',
    locations: [
      'Kantin Blok M',
      'Kantin Biru',
      'Kantin Daksinapati',
    ],
  },
  {
    zone: 'Zona Area Parkir',
    locations: [
      'Parkir Spiral',
      'Parkir Pemuda',
    ],
  },
] as const;

export const ALL_CAMPUS_LOCATIONS: readonly string[] = CAMPUS_ZONES.flatMap(
  (group) => group.locations
);

export const ITEM_CATEGORIES: readonly ItemCategory[] = [
  'Elektronik',
  'Aksesoris',
  'Dokumen',
  'Perlengkapan Kuliah',
  'Barang Pribadi',
];

export const FILTER_CATEGORIES: readonly CategoryFilter[] = [
  'Semua',
  ...ITEM_CATEGORIES,
];

export const ITEM_STATUS_OPTIONS: readonly ItemStatus[] = [
  'Menunggu',
  'Sedang Diklaim',
  'Selesai/Dikembalikan',
];

export interface QuickSamplePhoto {
  id: string;
  label: string;
  url: string;
}

export const QUICK_SAMPLE_PHOTOS: readonly QuickSamplePhoto[] = [
  {
    id: 'tumbler',
    label: 'Tumbler Biru',
    url: '/src/assets/images/item_tumbler_biru_1796250395751.jpg',
  },
  {
    id: 'tws',
    label: 'TWS Putih',
    url: '/src/assets/images/item_tws_earbuds_1796250395657.jpg',
  },
  {
    id: 'kalkulator',
    label: 'Kalkulator',
    url: '/src/assets/images/item_kalkulator_ilmiah_1796250396491.jpg',
  },
  {
    id: 'kacamata',
    label: 'Kacamata',
    url: '/src/assets/images/item_kacamata_bulat_1796250396653.jpg',
  },
  {
    id: 'kunci',
    label: 'Kunci Motor',
    url: '/src/assets/images/item_kunci_motor_1796250396791.jpg',
  },
  {
    id: 'powerbank',
    label: 'Powerbank',
    url: '/src/assets/images/item_powerbank_putih_1796250397892.jpg',
  },
];

export type ItemCategory =
  | 'Elektronik'
  | 'Aksesoris'
  | 'Dokumen'
  | 'Perlengkapan Kuliah'
  | 'Barang Pribadi';

export type CategoryFilter = 'Semua' | ItemCategory;

export type ItemStatus = 'Menunggu' | 'Sedang Diklaim' | 'Selesai/Dikembalikan';

export type SortOrder = 'terbaru' | 'terlama';

export type PageRoute =
  | 'landing'
  | 'login'
  | 'register'
  | 'home'
  | 'search'
  | 'detail'
  | 'report'
  | 'profile';

export interface CampusZoneGroup {
  zone: string;
  locations: readonly string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  nim: string;
  whatsapp: string;
  password: string;
  createdAt: string;
}

export interface FoundItem {
  id: string;
  name: string;
  category: ItemCategory;
  description: string;
  location: string;
  specificPoint?: string;
  foundAt: string; // ISO datetime or YYYY-MM-DDTHH:mm
  imageUrl: string;
  status: ItemStatus;
  finderId: string;
  finderName: string;
  finderWhatsapp: string;
  createdAt: string;
}

export interface SearchFilterState {
  query: string;
  category: CategoryFilter;
  location: string; // '' means all locations
  sortOrder: SortOrder;
}

export interface ReportFormInput {
  name: string;
  category: ItemCategory | '';
  description: string;
  location: string;
  specificPoint: string;
  foundAt: string;
  finderWhatsapp: string;
  imageUrl: string;
}

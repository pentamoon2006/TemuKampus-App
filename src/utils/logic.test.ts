import test from 'node:test';
import assert from 'node:assert/strict';
import {
  authenticateUser,
  buildWhatsAppUrl,
  filterPublicItems,
  formatWhatsAppNumber,
  getNextStatus,
  validateRegisterForm,
  validateReportForm,
} from './logic';
import type { FoundItem, User } from '../types';

const SAMPLE_ITEMS: FoundItem[] = [
  {
    id: '1',
    name: 'Tumbler Biru',
    category: 'Barang Pribadi',
    description: 'Tumbler navy di meja baca.',
    location: 'UPT Perpustakaan UNJ',
    specificPoint: 'Lantai 2',
    foundAt: '2026-12-01T10:00',
    imageUrl: '/img1.jpg',
    status: 'Menunggu',
    finderId: 'u1',
    finderName: 'Raka',
    finderWhatsapp: '081234567890',
    createdAt: '2026-12-01T10:05:00Z',
  },
  {
    id: '2',
    name: 'Kalkulator Casio',
    category: 'Perlengkapan Kuliah',
    description: 'Kalkulator ilmiah hitam.',
    location: 'Fakultas Teknik (FT)',
    specificPoint: 'Ruang 302',
    foundAt: '2026-12-02T09:00',
    imageUrl: '/img2.jpg',
    status: 'Sedang Diklaim',
    finderId: 'u2',
    finderName: 'Siti',
    finderWhatsapp: '081298765432',
    createdAt: '2026-12-02T09:10:00Z',
  },
  {
    id: '3',
    name: 'Payung Lipat',
    category: 'Barang Pribadi',
    description: 'Payung lipat sudah dikembalikan.',
    location: 'Kantin Blok M',
    foundAt: '2026-12-02T14:00',
    imageUrl: '/img3.jpg',
    status: 'Selesai/Dikembalikan',
    finderId: 'u1',
    finderName: 'Raka',
    finderWhatsapp: '081234567890',
    createdAt: '2026-12-02T14:15:00Z',
  },
];

test('filterPublicItems excludes Selesai/Dikembalikan and sorts newest first', () => {
  const result = filterPublicItems(SAMPLE_ITEMS, {
    query: '',
    category: 'Semua',
    location: '',
    sortOrder: 'terbaru',
  });
  assert.equal(result.length, 2);
  assert.equal(result[0].id, '2');
  assert.equal(result[1].id, '1');
});

test('filterPublicItems filters by keyword across location and specificPoint', () => {
  const byLocation = filterPublicItems(SAMPLE_ITEMS, {
    query: 'Perpustakaan',
    category: 'Semua',
    location: '',
    sortOrder: 'terbaru',
  });
  assert.equal(byLocation.length, 1);
  assert.equal(byLocation[0].name, 'Tumbler Biru');

  const byPoint = filterPublicItems(SAMPLE_ITEMS, {
    query: 'Ruang 302',
    category: 'Semua',
    location: '',
    sortOrder: 'terbaru',
  });
  assert.equal(byPoint.length, 1);
  assert.equal(byPoint[0].id, '2');
});

test('filterPublicItems supports oldest sorting and location dropdown filter', () => {
  const result = filterPublicItems(SAMPLE_ITEMS, {
    query: '',
    category: 'Semua',
    location: '',
    sortOrder: 'terlama',
  });
  assert.equal(result[0].id, '1');

  const filteredLoc = filterPublicItems(SAMPLE_ITEMS, {
    query: '',
    category: 'Semua',
    location: 'Fakultas Teknik (FT)',
    sortOrder: 'terbaru',
  });
  assert.equal(filteredLoc.length, 1);
  assert.equal(filteredLoc[0].id, '2');
});

test('getNextStatus cycles through Menunggu -> Sedang Diklaim -> Selesai/Dikembalikan', () => {
  assert.equal(getNextStatus('Menunggu'), 'Sedang Diklaim');
  assert.equal(getNextStatus('Sedang Diklaim'), 'Selesai/Dikembalikan');
  assert.equal(getNextStatus('Selesai/Dikembalikan'), 'Menunggu');
});

test('formatWhatsAppNumber and buildWhatsAppUrl format Indonesian numbers properly', () => {
  assert.equal(formatWhatsAppNumber('0812-3456-7890'), '6281234567890');
  const url = buildWhatsAppUrl('081234567890', 'Tumbler Biru', 'Kantin Blok M');
  assert.ok(url.startsWith('https://wa.me/6281234567890?text='));
  assert.ok(decodeURIComponent(url).includes('Tumbler Biru'));
  assert.ok(decodeURIComponent(url).includes('Kantin Blok M'));
});

test('validateReportForm catches missing mandatory fields', () => {
  const errors = validateReportForm({
    name: '',
    category: '',
    description: 'pendek',
    location: '',
    specificPoint: '',
    foundAt: '',
    finderWhatsapp: '123',
    imageUrl: '',
  });
  assert.ok(errors.imageUrl);
  assert.ok(errors.name);
  assert.ok(errors.category);
  assert.ok(errors.description);
  assert.ok(errors.location);
  assert.ok(errors.foundAt);
  assert.ok(errors.finderWhatsapp);
});

test('auth validation and authentication behave accurately', () => {
  const users: User[] = [
    {
      id: 'u1',
      name: 'Nadia Putri',
      email: 'nadia@unj.ac.id',
      nim: '1313621001',
      whatsapp: '081234567890',
      password: 'password123',
      createdAt: '2026-12-01T00:00:00Z',
    },
  ];

  const regErrors = validateRegisterForm(
    {
      name: 'Test',
      email: 'nadia@unj.ac.id',
      nim: '',
      whatsapp: '081234567890',
      password: '123',
    },
    users
  );
  assert.ok(regErrors.email);
  assert.ok(regErrors.password);

  const failed = authenticateUser('nadia@unj.ac.id', 'wrongpass', users);
  assert.equal(failed.user, null);
  assert.ok(failed.error);

  const ok = authenticateUser('NADIA@unj.ac.id', 'password123', users);
  assert.equal(ok.user?.id, 'u1');
  assert.equal(ok.error, null);
});

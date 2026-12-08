import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import { filterProducts, formatRupiah, summarizeVariants } from './catalog';

test('catalog ships with 17 curated variants and official 2026 pricing where listed', () => {
  assert.equal(PRODUCTS.length, 17);
  for (const product of PRODUCTS) {
    assert.ok(product.variants.length >= 2);
  }

  const bold12 = PRODUCTS.find((item) => item.id === 'ps-bungsu-bold-12');
  assert.ok(bold12);
  assert.equal(bold12.variants[0].retailPrice, 15000);
  assert.equal(bold12.variants[0].wholesalePrice, 14800);
  assert.equal(bold12.variants[0].suggestedUserPrice, 17000);
  assert.equal(bold12.pricingTiers?.length, 3);
});

test('filterProducts narrows catalog by category and intensity', () => {
  const handRolled = filterProducts(PRODUCTS, {
    category: 'Kretek Tangan',
    intensity: 'Semua',
    searchQuery: '',
  });
  assert.equal(handRolled.length, 8);

  const filtered = filterProducts(PRODUCTS, {
    category: 'Kretek Filter',
    intensity: 'Semua',
    searchQuery: '',
  });
  assert.equal(filtered.length, 3);

  const flavorEdition = filterProducts(PRODUCTS, {
    category: 'Edisi Terbatas',
    intensity: 'Semua',
    searchQuery: '',
  });
  assert.equal(flavorEdition.length, 6);

  const strongHandRolled = filterProducts(PRODUCTS, {
    category: 'Kretek Tangan',
    intensity: 'Kuat',
    searchQuery: '',
  });
  assert.equal(strongHandRolled.length, 3);
  assert.equal(strongHandRolled[0].id, 'ps-suka-bungsu-coklat');
});

test('filterProducts searches across origin and tasting notes', () => {
  const byOrigin = filterProducts(PRODUCTS, {
    category: 'Semua',
    intensity: 'Semua',
    searchQuery: 'sindoro',
  });
  assert.equal(byOrigin.length, 1);
  assert.equal(byOrigin[0].id, 'ps-ampuh');

  const byNote = filterProducts(PRODUCTS, {
    category: 'Semua',
    intensity: 'Semua',
    searchQuery: 'tea tubruk',
  });
  assert.equal(byNote.length, 1);
  assert.equal(byNote[0].id, 'ps-tea-stik');
});

test('formatRupiah and summarizeVariants display official variant pricing cleanly', () => {
  assert.equal(formatRupiah(10000), 'Rp 10.000');

  const cokelatSummary = summarizeVariants(PRODUCTS[0]);
  assert.equal(cokelatSummary, 'Kemasan Bungkus (Rp 12.000) · Kemasan Slop (Rp 120.000)');

  const teaProduct = PRODUCTS.find((item) => item.id === 'ps-tea-stik');
  assert.ok(teaProduct);
  assert.equal(summarizeVariants(teaProduct), 'Kemasan Bungkus · Kemasan Slop');
});

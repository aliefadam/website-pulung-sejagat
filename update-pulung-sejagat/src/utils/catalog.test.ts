import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  filterProducts,
  formatRupiah,
  getCategoryLabel,
  getProductPriceSummary,
  getVariantPriceLabel,
  summarizeVariants,
} from './catalog';

test('catalog ships with 17 curated variants, stick counts, and complete pricing tiers', () => {
  assert.equal(PRODUCTS.length, 17);
  for (const product of PRODUCTS) {
    assert.ok(product.variants.length >= 2);
    assert.ok(product.stickVariantsLabel.length > 0);
  }

  const expectedSticks: Record<string, string> = {
    'PS. Sugar Grape': '12',
    'PS. Sugar Green Tea': '12',
    'PS. Sugar Orange': '12',
    'PS. Tea Stick': '12',
    'PS. Coklat': '12',
    'PS. Nuswantoro Orange': '12',
    'PS. Nuswantoro Putih': '16',
    'PS. Ampuh': '12',
    'PS. Suka': '16',
    'PS. Suka Bungsu Black': '12 & 16',
    'PS. Suka Bungsu Coklat': '12 & 16',
    'PS. Suka EXC': '12',
    'PS. Bungsu Natural': '12 & 16',
    'PS. Bungsu Filter': '12 / 16 / 20',
    'PS. Bungsu Bold': '12 / 16 / 20',
    'PS. Red Bungsu': '12 / 16 / 20',
    'PS. Bungsu Neutral': '12 / 16 / 20',
  };
  for (const product of PRODUCTS) {
    assert.equal(product.stickVariantsLabel, expectedSticks[product.name]);
  }

  const expectedPrices: Record<string, Array<{ sticks: number; price: number }>> = {
    'PS. Bungsu Neutral': [
      { sticks: 12, price: 18000 },
      { sticks: 16, price: 24000 },
      { sticks: 20, price: 28000 },
    ],
    'PS. Red Bungsu': [
      { sticks: 12, price: 17000 },
      { sticks: 20, price: 27000 },
    ],
    'PS. Bungsu Filter': [
      { sticks: 12, price: 17000 },
      { sticks: 20, price: 27000 },
    ],
    'PS. Bungsu Bold': [
      { sticks: 12, price: 17000 },
      { sticks: 20, price: 27000 },
    ],
    'PS. Bungsu Natural': [
      { sticks: 12, price: 12000 },
      { sticks: 16, price: 14000 },
    ],
    'PS. Nuswantoro Putih': [{ sticks: 16, price: 12000 }],
    'PS. Suka': [{ sticks: 16, price: 12000 }],
    'PS. Suka Bungsu Coklat': [
      { sticks: 12, price: 11000 },
      { sticks: 16, price: 12000 },
    ],
    'PS. Suka Bungsu Black': [
      { sticks: 12, price: 11000 },
      { sticks: 16, price: 12000 },
    ],
    'PS. Suka EXC': [{ sticks: 12, price: 11000 }],
    'PS. Ampuh': [{ sticks: 12, price: 12000 }],
    'PS. Sugar Orange': [{ sticks: 12, price: 11000 }],
    'PS. Sugar Green Tea': [{ sticks: 12, price: 11000 }],
    'PS. Sugar Grape': [{ sticks: 12, price: 11000 }],
    'PS. Nuswantoro Orange': [{ sticks: 12, price: 11000 }],
    'PS. Coklat': [{ sticks: 12, price: 11000 }],
    'PS. Tea Stick': [{ sticks: 12, price: 11000 }],
  };

  for (const product of PRODUCTS) {
    assert.deepEqual(
      product.pricingTiers?.map((tier) => ({ sticks: tier.sticks, price: tier.suggestedUser })),
      expectedPrices[product.name],
    );
  }
});

test('filterProducts groups and orders Sugar Series (3), Rokok Kretek (10), and Rokok Filter (4)', () => {
  const sugarSeries = filterProducts(PRODUCTS, {
    category: 'Edisi Terbatas',
    intensity: 'Semua',
    searchQuery: '',
  });
  assert.deepEqual(
    sugarSeries.map((p) => p.name),
    ['PS. Sugar Grape', 'PS. Sugar Green Tea', 'PS. Sugar Orange'],
  );

  const rokokKretek = filterProducts(PRODUCTS, {
    category: 'Kretek Tangan',
    intensity: 'Semua',
    searchQuery: '',
  });
  assert.deepEqual(
    rokokKretek.map((p) => p.name),
    [
      'PS. Tea Stick',
      'PS. Coklat',
      'PS. Nuswantoro Orange',
      'PS. Nuswantoro Putih',
      'PS. Ampuh',
      'PS. Suka',
      'PS. Suka Bungsu Black',
      'PS. Suka Bungsu Coklat',
      'PS. Suka EXC',
      'PS. Bungsu Natural',
    ],
  );

  const rokokFilter = filterProducts(PRODUCTS, {
    category: 'Kretek Filter',
    intensity: 'Semua',
    searchQuery: '',
  });
  assert.deepEqual(
    rokokFilter.map((p) => p.name),
    ['PS. Bungsu Filter', 'PS. Bungsu Bold', 'PS. Red Bungsu', 'PS. Bungsu Neutral'],
  );

  const strongKretek = filterProducts(PRODUCTS, {
    category: 'Kretek Tangan',
    intensity: 'Kuat',
    searchQuery: '',
  });
  assert.equal(strongKretek.length, 4);
});

test('filterProducts searches across category labels, names, origin, and tasting notes', () => {
  assert.equal(getCategoryLabel('Edisi Terbatas'), 'Sugar Series');
  assert.equal(getCategoryLabel('Kretek Tangan'), 'Rokok Kretek');
  assert.equal(getCategoryLabel('Kretek Filter'), 'Rokok Filter');

  const byCategoryQuery = filterProducts(PRODUCTS, {
    category: 'Semua',
    intensity: 'Semua',
    searchQuery: 'rokok filter',
  });
  assert.equal(byCategoryQuery.length, 4);

  const bySugarSeriesQuery = filterProducts(PRODUCTS, {
    category: 'Semua',
    intensity: 'Semua',
    searchQuery: 'sugar series',
  });
  assert.equal(bySugarSeriesQuery.length, 3);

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
    searchQuery: 'tea stick',
  });
  assert.equal(byNote.length, 1);
  assert.equal(byNote[0].id, 'ps-tea-stik');
});

test('formatRupiah, getProductPriceSummary, getVariantPriceLabel, and summarizeVariants display pricing cleanly', () => {
  assert.equal(formatRupiah(10000), 'Rp 10.000');

  const neutralProduct = PRODUCTS.find((item) => item.id === 'ps-neutral');
  assert.ok(neutralProduct);
  assert.equal(getProductPriceSummary(neutralProduct), 'Rp 18.000 – Rp 28.000 / bks');
  assert.equal(getVariantPriceLabel(neutralProduct, 'pack'), 'Rp 18.000 – Rp 28.000');
  assert.equal(getVariantPriceLabel(neutralProduct, 'carton'), 'Rp 180.000 – Rp 280.000');

  const coklatProduct = PRODUCTS.find((item) => item.id === 'ps-suka-bungsu-coklat');
  assert.ok(coklatProduct);
  assert.equal(getProductPriceSummary(coklatProduct), 'Rp 11.000 – Rp 12.000 / bks');
  assert.equal(
    summarizeVariants(coklatProduct),
    'Kemasan Bungkus (Rp 12.000) · Kemasan Slop (Rp 120.000)',
  );

  const teaProduct = PRODUCTS.find((item) => item.id === 'ps-tea-stik');
  assert.ok(teaProduct);
  assert.equal(getProductPriceSummary(teaProduct), 'Rp 11.000 / bks');
  assert.equal(
    summarizeVariants(teaProduct),
    'Kemasan Bungkus (Rp 11.000) · Kemasan Slop (Rp 110.000)',
  );
});

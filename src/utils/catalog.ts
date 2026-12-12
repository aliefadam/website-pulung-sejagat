import type { Product, ProductCategory, ProductIntensity } from '../data/products';

export interface CatalogFilterOptions {
  category: 'Semua' | ProductCategory;
  intensity: 'Semua' | ProductIntensity;
  searchQuery: string;
}

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  'Edisi Terbatas': 'Sugar Series',
  'Kretek Tangan': 'Rokok Kretek',
  'Kretek Filter': 'Rokok Filter',
};

export function getCategoryLabel(category: ProductCategory): string {
  return CATEGORY_LABELS[category];
}

export function filterProducts(products: Product[], options: CatalogFilterOptions): Product[] {
  const query = options.searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    if (options.category !== 'Semua' && product.category !== options.category) {
      return false;
    }
    if (options.intensity !== 'Semua' && product.intensity !== options.intensity) {
      return false;
    }
    if (query) {
      const searchable = [
        product.name,
        product.subtitle,
        product.category,
        getCategoryLabel(product.category),
        product.tobaccoOrigin,
        product.cloveOrigin,
        ...product.tastingNotes,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    }
    return true;
  });
}

export function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}

export function getProductPriceSummary(product: Product): string | null {
  if (product.pricingTiers && product.pricingTiers.length > 0) {
    const prices = product.pricingTiers.map((tier) => tier.suggestedUser);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? `${formatRupiah(min)} / bks`
      : `${formatRupiah(min)} – ${formatRupiah(max)} / bks`;
  }

  const pack = product.variants.find((variant) => variant.id === 'pack');
  if (pack?.suggestedUserPrice != null) {
    return `${formatRupiah(pack.suggestedUserPrice)} / bks`;
  }
  return null;
}

export function getVariantPriceLabel(product: Product, variantId: 'pack' | 'carton'): string | null {
  if (product.pricingTiers && product.pricingTiers.length > 0) {
    const multiplier = variantId === 'carton' ? 10 : 1;
    const prices = product.pricingTiers.map((tier) => tier.suggestedUser * multiplier);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? formatRupiah(min)
      : `${formatRupiah(min)} – ${formatRupiah(max)}`;
  }

  const variant = product.variants.find((item) => item.id === variantId);
  return variant?.suggestedUserPrice != null ? formatRupiah(variant.suggestedUserPrice) : null;
}

export function summarizeVariants(product: Product): string {
  return product.variants
    .map((variant) =>
      variant.suggestedUserPrice != null
        ? `${variant.name} (${formatRupiah(variant.suggestedUserPrice)})`
        : variant.name,
    )
    .join(' · ');
}

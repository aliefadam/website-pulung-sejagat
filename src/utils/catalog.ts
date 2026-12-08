import type { Product, ProductCategory, ProductIntensity } from '../data/products';

export interface CatalogFilterOptions {
  category: 'Semua' | ProductCategory;
  intensity: 'Semua' | ProductIntensity;
  searchQuery: string;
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

export function summarizeVariants(product: Product): string {
  return product.variants
    .map((variant) =>
      variant.suggestedUserPrice != null
        ? `${variant.name} (${formatRupiah(variant.suggestedUserPrice)})`
        : variant.name,
    )
    .join(' · ');
}

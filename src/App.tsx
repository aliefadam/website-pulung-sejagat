import { useMemo, useState } from 'react';
import { Search, ArrowDownRight } from 'lucide-react';
import {
  HERO_IMAGE,
  PRODUCTS,
  type Product,
  type ProductCategory,
  type ProductIntensity,
} from './data/products';
import { filterProducts } from './utils/catalog';
import { Header } from './components/Header';
import { HeroCover } from './components/HeroCover';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { HeritageSection } from './components/HeritageSection';
import { Footer } from './components/Footer';

const CATEGORIES: Array<{ value: 'Semua' | ProductCategory; label: string }> = [
  { value: 'Semua', label: 'Semua' },
  { value: 'Edisi Terbatas', label: 'Sugar Series' },
  { value: 'Kretek Tangan', label: 'Rokok Kretek' },
  { value: 'Kretek Filter', label: 'Rokok Filter' },
];

const INTENSITIES: Array<{ value: 'Semua' | ProductIntensity; label: string }> = [
  { value: 'Semua', label: 'Semua Intensitas' },
  { value: 'Ringan', label: 'Filter' },
  { value: 'Sedang', label: 'Kretek' },
  { value: 'Kuat', label: 'Sugar Series' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ProductCategory>('Semua');
  const [selectedIntensity, setSelectedIntensity] = useState<'Semua' | ProductIntensity>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        category: selectedCategory,
        intensity: selectedIntensity,
        searchQuery,
      }),
    [selectedCategory, selectedIntensity, searchQuery]
  );

  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://pulungsejagat.com';
  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: 'Pulung Sejagat',
          url: siteUrl,
          logo: `${siteUrl}/assets/aistudio/WhatsApp_Image_2026-12-06_at_09.17.07_a478783e.jpeg`,
          email: 'mailto:pulungsejagat07@gmail.com',
          telephone: '+6285225993347',
          sameAs: ['https://instagram.com/pulungsejagat', 'https://facebook.com/pulungsejagat', 'https://www.tiktok.com/@pulungsejagat33'],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Jl. Ring Road Utara, Klumpit No. 077',
            addressLocality: 'Gebog',
            addressRegion: 'Jawa Tengah',
            postalCode: '59333',
            addressCountry: 'ID',
          },
        },
        {
          '@type': 'WebSite',
          '@id': `${siteUrl}/#website`,
          name: 'Pulung Sejagat',
          url: siteUrl,
          inLanguage: 'id-ID',
          publisher: { '@id': `${siteUrl}/#organization` },
        },
        {
          '@type': 'WebPage',
          '@id': `${siteUrl}/#webpage`,
          name: 'Pulung Sejagat | Kretek Nusantara dari Kudus',
          url: siteUrl,
          isPartOf: { '@id': `${siteUrl}/#website` },
          about: { '@id': `${siteUrl}/#organization` },
          inLanguage: 'id-ID',
        },
        {
          '@type': 'ItemList',
          name: 'Koleksi Produk Pulung Sejagat',
          itemListElement: PRODUCTS.map((product, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: product.name,
            url: `${siteUrl}/#${product.slug}`,
          })),
        },
      ],
    }),
    [siteUrl]
  );

  return (
    <div className="min-h-screen bg-[#11100E] text-[#F3EFE6]" data-testid="storefront-shell">
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      {/* Slim Static Government Compliance Strip */}
      <div className="bg-[#0C0B0A] border-b border-[#F3EFE6]/10 px-6 py-2 text-center">
        <p className="text-[11px] sm:text-xs text-[#D6D0C4] tracking-wide">
          PERINGATAN: MEROKOK MEMBUNUHMU — Layanan Berhenti Merokok (0800-177-6565)
        </p>
      </div>

      <Header />

      <main>
        <HeroCover />

        {/* Brand Profile & Kudus Heritage Overview */}
        <section
          id="tentang"
          className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
              <div className="space-y-6">
                <p className="text-xs text-[#C8A064]">
                  Tentang Kami · Kudus Kota Kretek · Sejak 2020
                </p>

                <h2
                  className="font-display font-semibold text-[#F3EFE6] leading-[1.06] tracking-tight text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)' }}
                >
                  Satu Nama, Beragam Cita Rasa Khas Nusantara
                </h2>

                <p className="text-base text-[#B8B2A6] leading-relaxed max-w-xl whitespace-pre-line">
                  {`Pulung Sejagat merangkul dua lini utama, yaitu Kretek dan Filter, yang masing-masing diracik dengan harmoni tembakau matang, cengkeh wangi, serta sentuhan aroma yang memikat. Mulai dari varian klasik Bungsu, Suka, dan Nuswantoro hingga Coklat serta Sugar Series yang modern, setiap pilihan hadir membawa kepribadian rasa tersendiri.\n\nBerakar dari tradisi Kudus, kami terus berkarya dan berinovasi menghadirkan racikan lokal kebanggaan Nusantara untuk setiap momen Anda.\n\nPulung Sejagat – Kreativitas Tanpa Batas.`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#koleksi"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8A064] text-[#11100E] text-sm font-semibold hover:bg-[#D4B17C] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Jelajahi Koleksi</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Editorial Hero Visual */}
            <div className="lg:col-span-6">
              <div className="relative w-full bg-[#181714] border border-[#F3EFE6]/12 overflow-hidden">
                <img
                  src={HERO_IMAGE}
                  alt="Suasana Kudus Kota Kretek dan Menara Kudus dengan papan reklame Pulung Sejagat"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Collection Section */}
        <section
          id="koleksi"
          className="max-w-7xl mx-auto px-6 lg:px-10 py-16 border-t border-[#F3EFE6]/10 space-y-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs text-[#C8A064]">Koleksi Pilihan</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFE6] text-balance">
                Tujuh Belas Racikan Khas Pulung Sejagat
              </h2>
            </div>

            {/* Search Input inside Collection Toolbar */}
            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#8E897E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="catalog-search" className="sr-only">
                Cari racikan atau daerah asal
              </label>
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari racikan atau asal..."
                className="w-full bg-[#181714] border border-[#F3EFE6]/15 pl-10 pr-4 py-2 text-sm text-[#F3EFE6] placeholder:text-[#6E6A61] focus:border-[#C8A064] focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Toolbar: Categories + Intensity */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#181714] border border-[#F3EFE6]/10 w-fit"
              role="group"
              aria-label="Filter kategori produk"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category.value;
                return (
                  <button
                    key={category.value}
                    type="button"
                    onClick={() => setSelectedCategory(category.value)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#C8A064] text-[#11100E]'
                        : 'text-[#B8B2A6] hover:text-[#F3EFE6]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span
                className="text-xs text-[#8E897E] font-mono tabular-nums whitespace-nowrap"
                data-testid="collection-count"
              >
                {filteredProducts.length} dari {PRODUCTS.length} varian
              </span>
              <div className="flex items-center gap-3">
                <label htmlFor="intensity-filter" className="text-xs text-[#A39E93] whitespace-nowrap">
                  Intensitas:
                </label>
                <select
                  id="intensity-filter"
                  value={selectedIntensity}
                  onChange={(e) =>
                    setSelectedIntensity(e.target.value as 'Semua' | ProductIntensity)
                  }
                  className="bg-[#181714] border border-[#F3EFE6]/15 px-3 py-1.5 text-xs text-[#F3EFE6] focus:border-[#C8A064] focus:outline-none cursor-pointer"
                >
                  {INTENSITIES.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* 3-Column Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="p-12 bg-[#181714] border border-[#F3EFE6]/10 text-center space-y-4">
              <p className="font-display text-2xl text-[#F3EFE6]">
                Tidak Ada Racikan yang Cocok
              </p>
              <p className="text-sm text-[#A39E93]">
                Coba ubah kata kunci pencarian atau pilih kategori lain.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Semua');
                  setSelectedIntensity('Semua');
                  setSearchQuery('');
                }}
                className="px-5 py-2 border border-[#F3EFE6]/25 text-xs font-medium text-[#F3EFE6] hover:bg-[#F3EFE6]/8 transition-colors cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              data-testid="product-grid"
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={(p) => setActiveProduct(p)}
                />
              ))}
            </div>
          )}
        </section>

        <HeritageSection />
      </main>

      <Footer />

      <ProductDetailModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </div>
  );
}

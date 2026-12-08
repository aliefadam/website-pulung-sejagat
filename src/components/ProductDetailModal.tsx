import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Product } from '../data/products';
import { formatRupiah } from '../utils/catalog';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<'pack' | 'carton'>('pack');

  useEffect(() => {
    setSelectedVariantId('pack');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#181714] border border-[#F3EFE6]/15 max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Studio Media */}
        <div className="lg:col-span-6 bg-[#11100E] flex flex-col justify-between p-6 border-b lg:border-b-0 lg:border-r border-[#F3EFE6]/10">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#141310]">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="pt-5 space-y-2">
            <p className="text-xs text-[#A39E93]">Profil Aroma & Rasa</p>
            <p className="text-sm text-[#F3EFE6]">{product.tastingNotes.join(' · ')}</p>
          </div>
        </div>

        {/* Right Variant Showcase Module */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-[#C8A064]">
                  {product.category} · Intensitas {product.intensity}
                </p>
                <h2
                  id="pdp-title"
                  className="font-display text-3xl font-semibold text-[#F3EFE6]"
                >
                  {product.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail produk"
                className="p-2 text-[#A39E93] hover:text-[#F3EFE6] border border-[#F3EFE6]/15 hover:border-[#F3EFE6]/35 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-[#D6D0C4] leading-relaxed">{product.description}</p>

            {/* Technical Tobacco Specs */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 py-4 border-y border-[#F3EFE6]/10 text-xs">
              <div>
                <dt className="text-[#8E897E]">Asal Tembakau</dt>
                <dd className="text-[#F3EFE6] mt-0.5 font-medium">{product.tobaccoOrigin}</dd>
              </div>
              <div>
                <dt className="text-[#8E897E]">Asal Cengkeh</dt>
                <dd className="text-[#F3EFE6] mt-0.5 font-medium">{product.cloveOrigin}</dd>
              </div>
              <div>
                <dt className="text-[#8E897E]">Kadar Tar / Nikotin</dt>
                <dd className="text-[#F3EFE6] mt-0.5 font-mono tabular-nums">
                  {product.tarMg} mg / {product.nicotineMg.toFixed(1)} mg
                </dd>
              </div>
              <div>
                <dt className="text-[#8E897E]">Lama Penuaan Daun</dt>
                <dd className="text-[#F3EFE6] mt-0.5 font-mono tabular-nums">
                  {product.agingMonths} Bulan
                </dd>
              </div>
            </dl>

            {/* Variant Selector & Official 2026 Pricing */}
            <div className="space-y-3">
              <span className="block text-xs text-[#A39E93]">Varian Kemasan &amp; Harga</span>
              <div className="grid grid-cols-2 gap-3">
                {product.variants.map((variant) => {
                  const active = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      aria-pressed={active}
                      className={`p-3.5 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C8A064] bg-[#C8A064]/10 text-[#F3EFE6]'
                          : 'border-[#F3EFE6]/15 text-[#B8B2A6] hover:border-[#F3EFE6]/35'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{variant.name}</span>
                      <span className="block font-mono text-xs mt-1 tabular-nums text-[#C8A064]">
                        {variant.totalSticks} Batang
                      </span>
                      {variant.suggestedUserPrice != null && (
                        <span className="block font-mono text-xs mt-1 tabular-nums text-[#F3EFE6]">
                          {formatRupiah(variant.suggestedUserPrice)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="p-3.5 bg-[#11100E] border border-[#F3EFE6]/10 text-xs text-[#D6D0C4] leading-relaxed space-y-3">
                <p>{activeVariant.detail}</p>

                {activeVariant.wholesalePrice != null && activeVariant.suggestedUserPrice != null && (
                  <div className="pt-3 border-t border-[#F3EFE6]/10 space-y-2">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span className="block text-[11px] text-[#8E897E]">Harga WS</span>
                        <span className="block font-mono tabular-nums text-[#F3EFE6] font-medium mt-0.5">
                          {formatRupiah(activeVariant.wholesalePrice)}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[11px] text-[#8E897E]">Saran User</span>
                        <span className="block font-mono tabular-nums text-[#C8A064] font-semibold mt-0.5">
                          {formatRupiah(activeVariant.suggestedUserPrice)}
                        </span>
                      </div>
                    </div>
                    {activeVariant.id === 'carton' && (
                      <p className="text-[11px] text-[#8E897E]">
                        Kalkulasi 10 bungkus tersegel (1 slop).
                      </p>
                    )}
                  </div>
                )}
              </div>

              {product.pricingTiers && product.pricingTiers.length > 0 && (
                <div className="p-3.5 bg-[#11100E] border border-[#F3EFE6]/10 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#C8A064]">
                      Daftar Harga Resmi 2026 (Per Bungkus)
                    </span>
                    {product.pricingNote && (
                      <span className="text-[10px] text-[#8E897E]">{product.pricingNote}</span>
                    )}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px] border-collapse">
                      <thead>
                        <tr className="border-b border-[#F3EFE6]/10 text-[#8E897E]">
                          <th className="py-1.5 pr-3 font-normal">Varian</th>
                          <th className="py-1.5 px-2 font-normal text-right">WS</th>
                          <th className="py-1.5 pl-2 font-normal text-right">User</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F3EFE6]/10 font-mono tabular-nums">
                        {product.pricingTiers.map((tier) => (
                          <tr key={tier.label} className="text-[#D6D0C4]">
                            <td className="py-1.5 pr-3 font-sans">{tier.label}</td>
                            <td className="py-1.5 px-2 text-right">{formatRupiah(tier.wholesale)}</td>
                            <td className="py-1.5 pl-2 text-right text-[#C8A064]">
                              {formatRupiah(tier.suggestedUser)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#F3EFE6]/10 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 border border-[#F3EFE6]/25 text-sm font-medium text-[#F3EFE6] hover:bg-[#F3EFE6]/8 transition-colors cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

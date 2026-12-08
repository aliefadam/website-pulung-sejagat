import { useState } from 'react';
import type { Product } from '../data/products';
import { formatRupiah } from '../utils/catalog';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group bg-[#181714] border border-[#F3EFE6]/10 flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      {/* 4:3 Media Surface */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#141310] text-left cursor-pointer focus-visible:outline-none"
        aria-label={`Lihat detail ${product.name}`}
      >
        {imgFailed ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#1C1A16] to-[#11100E] text-center">
            <span className="font-display text-2xl text-[#C8A064]">{product.name}</span>
            <span className="text-xs text-[#A39E93] mt-1">{product.subtitle}</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </button>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2">
          {/* Unboxed Metadata Kicker (Zero-Pill Rule) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A39E93]">
            <span className="whitespace-nowrap">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">Intensitas {product.intensity}</span>
          </div>

          <h3 className="font-display text-2xl font-semibold text-[#F3EFE6] leading-snug">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left hover:text-[#C8A064] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-sm text-[#B8B2A6] leading-relaxed">{product.subtitle}</p>
        </div>

        <div className="pt-4 border-t border-[#F3EFE6]/10 flex items-center justify-between gap-4">
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs text-[#8E897E] font-mono tabular-nums">
              {product.sticksPerPack} btg · {product.tarMg} mg Tar
            </p>
            {(() => {
              const pack = product.variants.find((variant) => variant.id === 'pack');
              if (pack?.suggestedUserPrice != null) {
                return (
                  <p className="text-xs font-mono tabular-nums text-[#C8A064]">
                    {formatRupiah(pack.suggestedUserPrice)}{' '}
                    <span className="text-[#8E897E]">/ bks</span>
                  </p>
                );
              }
              return null;
            })()}
          </div>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="px-4 py-2 text-xs font-semibold bg-[#F3EFE6] text-[#11100E] hover:bg-[#C8A064] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lihat Varian
          </button>
        </div>
      </div>
    </article>
  );
}

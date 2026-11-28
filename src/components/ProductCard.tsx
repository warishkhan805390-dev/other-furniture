import React, { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { Product, ProductVariant } from '../types/furniture';
import { StudioProductVisual } from './StudioProductVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onSelectProduct: (product: Product, variant: ProductVariant) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);

  return (
    <article className="group flex flex-col">
      {/* Studio Image Tile */}
      <div className="relative aspect-[4/3] w-full bg-[#F7F6F3] overflow-hidden rounded-sm">
        <button
          type="button"
          onClick={() => onSelectProduct(product, selectedVariant)}
          className="w-full h-full block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97736]"
          aria-label={`Inspect ${product.name}`}
        >
          <StudioProductVisual
            product={product}
            variant={selectedVariant}
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </button>

        {/* Single restrained discount tag when on sale */}
        {product.discountPercent ? (
          <span className="absolute top-3 left-3 inline-flex items-center justify-center px-2 py-0.5 bg-[#D97736] text-white text-[11px] font-semibold tabular-nums rounded-sm">
            -{product.discountPercent}%
          </span>
        ) : null}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          aria-pressed={isWishlisted}
          className="absolute top-2.5 right-2.5 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1B1B19] inline-flex items-center justify-center transition-colors shadow-xs cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#D97736] text-[#D97736]' : 'text-[#1B1B19]'
            }`}
          />
        </button>

        {/* Subtle Quick Add CTA */}
        <button
          type="button"
          onClick={() => onAddToCart(product, selectedVariant)}
          className="absolute bottom-3 right-3 h-9 px-3 bg-white/95 hover:bg-[#1B1B19] text-[#1B1B19] hover:text-white text-xs font-medium rounded-sm inline-flex items-center gap-1.5 shadow-xs transition-all duration-150 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add to bag</span>
        </button>
      </div>

      {/* Product Metadata */}
      <div className="pt-3.5 flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectProduct(product, selectedVariant)}
            className="text-left font-display text-base font-semibold text-[#1B1B19] hover:text-[#D97736] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
          <div className="flex items-baseline gap-2 shrink-0 tabular-nums">
            {product.originalPrice && (
              <span className="text-xs text-[#8E8B84] line-through">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-[15px] font-medium text-[#1B1B19]">
              ${product.price.toLocaleString()}
            </span>
          </div>
        </div>

        <p className="text-[13px] leading-snug text-[#6F6D68] line-clamp-2">
          {product.subtitle}
        </p>

        {/* Interactive Material Swatches */}
        {product.variants.length > 1 && (
          <div className="flex items-center gap-2 pt-1.5" role="radiogroup" aria-label={`${product.name} finish options`}>
            {product.variants.map((variant) => {
              const active = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  title={variant.name}
                  aria-label={`Select ${variant.name}`}
                  onClick={() => setSelectedVariant(variant)}
                  className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                    active ? 'ring-2 ring-[#1B1B19] ring-offset-2 scale-105' : 'ring-1 ring-[#D6D3CB] hover:scale-110'
                  }`}
                  style={{ backgroundColor: variant.swatchHex }}
                />
              );
            })}
            <span className="text-[11px] text-[#8E8B84] ml-1 truncate">
              {selectedVariant.name}
            </span>
          </div>
        )}
      </div>
    </article>
  );
};

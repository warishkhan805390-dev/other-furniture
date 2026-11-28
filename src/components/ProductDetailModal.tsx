import React, { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, X } from 'lucide-react';
import { Product, ProductVariant } from '../types/furniture';
import { StudioProductVisual } from './StudioProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  initialVariant: ProductVariant | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialVariant,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(initialVariant);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariant(initialVariant ?? product.variants[0]);
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product, initialVariant]);

  useEffect(() => {
    if (!product) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [product, onClose]);

  if (!product || !selectedVariant) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-md shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-[#F7F6F3] text-[#1B1B19] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Visual */}
        <div className="bg-[#F7F6F3] aspect-[4/3] md:aspect-auto md:min-h-[460px] flex items-center justify-center">
          <StudioProductVisual product={product} variant={selectedVariant} />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs font-medium uppercase tracking-wider text-[#6F6D68]">
              {product.category} <span aria-hidden="true">·</span> {product.leadTime}
            </div>

            <div className="flex items-baseline justify-between gap-4">
              <h2 id="pdp-title" className="font-display text-2xl sm:text-3xl font-semibold text-[#1B1B19]">
                {product.name}
              </h2>
              <div className="flex items-baseline gap-2 tabular-nums">
                {product.originalPrice && (
                  <span className="text-sm text-[#8E8B84] line-through">
                    ${product.originalPrice.toLocaleString()}
                  </span>
                )}
                <span className="text-xl font-semibold text-[#1B1B19]">
                  ${product.price.toLocaleString()}
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#52504C]">
              {product.description}
            </p>

            {/* Variant Selector */}
            <div className="pt-2 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#1B1B19]">Finish</span>
                <span className="text-[#6F6D68]">{selectedVariant.name}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      aria-label={`Finish: ${variant.name}`}
                      className={`w-7 h-7 rounded-full transition-transform cursor-pointer ${
                        active ? 'ring-2 ring-[#1B1B19] ring-offset-2 scale-105' : 'ring-1 ring-[#D6D3CB] hover:scale-105'
                      }`}
                      style={{ backgroundColor: variant.swatchHex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Specifications */}
            <dl className="pt-4 border-t border-[#E7E5E0] grid grid-cols-1 gap-2.5 text-xs">
              <div className="flex justify-between gap-4">
                <dt className="text-[#6F6D68]">Dimensions</dt>
                <dd className="text-[#1B1B19] font-medium tabular-nums text-right">{product.dimensions}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6F6D68]">Materials</dt>
                <dd className="text-[#1B1B19] font-medium text-right">{product.materials}</dd>
              </div>
            </dl>
          </div>

          {/* Quantity & Actions */}
          <div className="pt-4 border-t border-[#E7E5E0] flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center border border-[#D6D3CB] rounded-sm h-11">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-full inline-flex items-center justify-center text-[#1B1B19] hover:bg-[#F7F6F3] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-medium tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-full inline-flex items-center justify-center text-[#1B1B19] hover:bg-[#F7F6F3] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 min-w-[160px] h-11 px-5 bg-[#D97736] hover:bg-[#BF6326] text-white text-sm font-medium rounded-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add to Bag · ${(product.price * quantity).toLocaleString()}</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from saved' : 'Save piece'}
              className="w-11 h-11 border border-[#D6D3CB] rounded-sm inline-flex items-center justify-center hover:bg-[#F7F6F3] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${isWishlisted ? 'fill-[#D97736] text-[#D97736]' : 'text-[#1B1B19]'}`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

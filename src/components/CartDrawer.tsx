import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, Product, ProductVariant } from '../types/furniture';
import { StudioProductVisual } from './StudioProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  mode: 'cart' | 'wishlist';
  cartItems: CartItem[];
  wishlistProducts: Product[];
  onClose: () => void;
  onSwitchMode: (mode: 'cart' | 'wishlist') => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onMoveWishlistToBag: (product: Product, variant: ProductVariant) => void;
  onRemoveWishlist: (productId: string) => void;
}

const FREE_DELIVERY_THRESHOLD = 1000;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  mode,
  cartItems,
  wishlistProducts,
  onClose,
  onSwitchMode,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onMoveWishlistToBag,
  onRemoveWishlist,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'form' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 75;
  const total = Math.max(0, subtotal - discount + deliveryFee);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'STUDIO10') {
      setPromoApplied(true);
    }
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !customerAddress.trim()) return;
    const generatedId = `OF-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(generatedId);
    setCheckoutStep('confirmed');
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'cart' ? 'Shopping bag' : 'Saved furniture pieces'}
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E7E5E0] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onSwitchMode('cart');
                setCheckoutStep('bag');
              }}
              className={`text-sm font-medium pb-1 border-b-2 transition-colors cursor-pointer ${
                mode === 'cart'
                  ? 'border-[#1B1B19] text-[#1B1B19]'
                  : 'border-transparent text-[#6F6D68] hover:text-[#1B1B19]'
              }`}
            >
              Bag ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('wishlist')}
              className={`text-sm font-medium pb-1 border-b-2 transition-colors cursor-pointer ${
                mode === 'wishlist'
                  ? 'border-[#1B1B19] text-[#1B1B19]'
                  : 'border-transparent text-[#6F6D68] hover:text-[#1B1B19]'
              }`}
            >
              Saved ({wishlistProducts.length})
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-md inline-flex items-center justify-center text-[#1B1B19] hover:bg-[#F7F6F3] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        {mode === 'wishlist' ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                <p className="font-display text-lg font-medium text-[#1B1B19]">No saved pieces yet</p>
                <p className="text-sm text-[#6F6D68] mt-1">
                  Tap the heart icon on any item to keep a curated shortlist for your space.
                </p>
              </div>
            ) : (
              wishlistProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 pb-4 border-b border-[#E7E5E0]"
                >
                  <div className="w-24 h-20 bg-[#F7F6F3] rounded-sm overflow-hidden shrink-0">
                    <StudioProductVisual product={product} variant={product.variants[0]} />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-semibold text-[#1B1B19] truncate">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#6F6D68]">{product.variants[0].name}</p>
                      </div>
                      <span className="text-sm font-medium tabular-nums">${product.price.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => onMoveWishlistToBag(product, product.variants[0])}
                        className="text-xs font-medium text-[#D97736] hover:text-[#BF6326] cursor-pointer"
                      >
                        Move to bag →
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product.id)}
                        aria-label={`Remove ${product.name} from saved`}
                        className="text-xs text-[#6F6D68] hover:text-[#1B1B19] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : checkoutStep === 'confirmed' ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#3B5733] stroke-[1.5]" />
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider text-[#6F6D68]">
                Order {orderNumber} Confirmed
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#1B1B19]">
                Thank you, {customerName}
              </h3>
            </div>
            <p className="text-sm text-[#52504C] max-w-xs leading-relaxed">
              Your studio dispatch details have been prepared for {customerEmail} and will ship to{' '}
              {customerAddress}.
            </p>
            <button
              type="button"
              onClick={() => {
                setCheckoutStep('bag');
                setPromoApplied(false);
                setPromoCode('');
                onClose();
              }}
              className="mt-4 px-6 py-2.5 bg-[#1B1B19] text-white text-sm font-medium rounded-sm hover:bg-[#33322E] transition-colors cursor-pointer"
            >
              Continue Browsing
            </button>
          </div>
        ) : checkoutStep === 'form' ? (
          <form onSubmit={handleConfirmOrder} className="flex-1 flex flex-col justify-between p-6 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-[#1B1B19]">Delivery Details</h3>
                <button
                  type="button"
                  onClick={() => setCheckoutStep('bag')}
                  className="text-xs text-[#6F6D68] hover:text-[#1B1B19] underline cursor-pointer"
                >
                  Back to bag
                </button>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#52504C]" htmlFor="checkout-name">
                  Full name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Clara Lindqvist"
                  className="w-full h-10 px-3 text-sm border border-[#D6D3CB] rounded-sm focus:outline-none focus:border-[#1B1B19]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#52504C]" htmlFor="checkout-email">
                  Email address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="clara@studio.dk"
                  className="w-full h-10 px-3 text-sm border border-[#D6D3CB] rounded-sm focus:outline-none focus:border-[#1B1B19]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#52504C]" htmlFor="checkout-address">
                  Shipping address
                </label>
                <textarea
                  id="checkout-address"
                  required
                  rows={3}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Bredgade 45, 1260 København K"
                  className="w-full p-3 text-sm border border-[#D6D3CB] rounded-sm focus:outline-none focus:border-[#1B1B19]"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-[#E7E5E0] space-y-4">
              <div className="flex justify-between text-sm font-semibold text-[#1B1B19] tabular-nums">
                <span>Order total</span>
                <span>${total.toLocaleString()}</span>
              </div>
              <button
                type="submit"
                className="w-full h-11 bg-[#D97736] hover:bg-[#BF6326] text-white text-sm font-medium rounded-sm transition-colors cursor-pointer"
              >
                Place Order · ${total.toLocaleString()}
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Free Studio Shipping Progress */}
            {cartItems.length > 0 && (
              <div className="px-6 py-3 bg-[#F7F6F3] border-b border-[#E7E5E0]">
                <p className="text-xs text-[#52504C] mb-1.5">
                  {subtotal >= FREE_DELIVERY_THRESHOLD
                    ? 'Complimentary white-glove studio delivery unlocked.'
                    : `Add $${(FREE_DELIVERY_THRESHOLD - subtotal).toLocaleString()} more for complimentary delivery.`}
                </p>
                <div className="w-full h-1 bg-[#E7E5E0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D97736] transition-all duration-300"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Bag Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <ShoppingBag className="w-10 h-10 text-[#B8B4AC] stroke-[1.25] mb-3" />
                  <p className="font-display text-lg font-medium text-[#1B1B19]">Your bag is empty</p>
                  <p className="text-sm text-[#6F6D68] mt-1">
                    Explore our chairs, sofas, and lighting to start furnishing your room.
                  </p>
                </div>
              ) : (
                cartItems.map(({ product, variant, quantity }) => (
                  <div
                    key={`${product.id}-${variant.id}`}
                    className="flex gap-4 pb-4 border-b border-[#E7E5E0]"
                  >
                    <div className="w-24 h-20 bg-[#F7F6F3] rounded-sm overflow-hidden shrink-0">
                      <StudioProductVisual product={product} variant={variant} />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-sm font-semibold text-[#1B1B19] truncate">
                            {product.name}
                          </h3>
                          <p className="text-xs text-[#6F6D68]">{variant.name}</p>
                        </div>
                        <span className="text-sm font-medium tabular-nums">
                          ${(product.price * quantity).toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-[#E7E5E0] rounded-sm h-8">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, variant.id, -1)}
                            aria-label={`Decrease ${product.name} quantity`}
                            className="w-8 h-full inline-flex items-center justify-center hover:bg-[#F7F6F3] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, variant.id, 1)}
                            aria-label={`Increase ${product.name} quantity`}
                            className="w-8 h-full inline-flex items-center justify-center hover:bg-[#F7F6F3] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id, variant.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1.5 text-[#8E8B84] hover:text-[#1B1B19] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bag Footer Totals */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-[#E7E5E0] space-y-4 bg-white">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (try STUDIO10)"
                    aria-label="Promo code"
                    className="flex-1 h-9 px-3 text-xs border border-[#D6D3CB] rounded-sm focus:outline-none focus:border-[#1B1B19]"
                  />
                  <button
                    type="submit"
                    className="h-9 px-3 text-xs font-medium border border-[#1B1B19] text-[#1B1B19] rounded-sm hover:bg-[#1B1B19] hover:text-white transition-colors cursor-pointer"
                  >
                    {promoApplied ? 'Applied' : 'Apply'}
                  </button>
                </form>

                <div className="space-y-1.5 text-xs text-[#6F6D68] tabular-nums">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-[#1B1B19]">${subtotal.toLocaleString()}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-[#3B5733]">
                      <span>Studio discount (10%)</span>
                      <span>-${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span className="text-[#1B1B19]">
                      {deliveryFee === 0 ? 'Complimentary' : `$${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#E7E5E0] text-sm font-semibold text-[#1B1B19]">
                    <span>Total</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCheckoutStep('form')}
                  className="w-full h-11 bg-[#D97736] hover:bg-[#BF6326] text-white text-sm font-medium rounded-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  );
};

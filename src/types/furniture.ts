export type ProductCategory = 'New in' | 'Sofas' | 'Chairs' | 'Tables' | 'Decor';

export type VisualKind =
  | 'photo'
  | 'carol-armchair'
  | 'lyra-chair'
  | 'soren-sofa'
  | 'bari-chair'
  | 'nonna-table'
  | 'kobe-table'
  | 'akari-pendant';

export interface ProductVariant {
  id: string;
  name: string;
  swatchHex: string;
  secondaryHex?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  subtitle: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isPopular?: boolean;
  isNew?: boolean;
  visualKind: VisualKind;
  imageSrc?: string;
  imageAlt: string;
  dimensions: string;
  materials: string;
  leadTime: string;
  variants: ProductVariant[];
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface RoomHotspot {
  id: string;
  productId: string;
  xPercent: number;
  yPercent: number;
  label: string;
}

export type OrderStatus = 
  | 'Nouvelle commande'
  | 'À confirmer'
  | 'Confirmée'
  | 'En préparation'
  | 'Expédiée'
  | 'Livrée'
  | 'Annulée'
  | 'Refusée'
  | 'Retour';

export type ConfirmationStatus = 'En attente' | 'Confirmé WhatsApp' | 'Confirmé Téléphone' | 'Refusé';

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductSize {
  name: string;
  inStock: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  description: string;
  composition: string;
  dimensions: string;
  washingInstructions: string;
  includedInPack: string;
  stock: number;
  tags: string[];
  reviews?: ProductReview[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface CartItem {
  product: Product;
  selectedColor: ProductColor;
  selectedSize: ProductSize;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  variantColor: string;
  variantSize: string;
  quantity: number;
  unitPrice: number;
  image: string;
}

export interface Order {
  id: string; // e.g. LH-2026-0842
  createdAt: string;
  customerName: string;
  phone: string;
  whatsapp?: string;
  city: string;
  address: string;
  district?: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  paymentMethod: 'Paiement à la livraison (COD)';
  orderStatus: OrderStatus;
  confirmationStatus: ConfirmationStatus;
  source: string;
  isDuplicate?: boolean;
  isSuspicious?: boolean;
  sheetsSynced?: boolean;
}

export interface CityShippingConfig {
  city: string;
  fee: number;
  deliveryEstimateDays: string;
  available: boolean;
}

export interface StoreSettings {
  storeName: string;
  phone: string;
  whatsappNumber: string;
  instagramUrl: string;
  defaultShippingFee: number;
  freeShippingThreshold: number;
  googleSheetsWebhookUrl: string;
  enableAutoSyncSheets: boolean;
  adminPin: string;
  shippingConfigs: CityShippingConfig[];
}

export interface AnalyticsSummary {
  totalOrders: number;
  totalRevenue: number;
  avgOrderValue: number;
  conversionRate: number;
  ordersByCity: Record<string, number>;
  ordersByStatus: Record<string, number>;
  topProducts: { name: string; quantity: number; revenue: number }[];
}

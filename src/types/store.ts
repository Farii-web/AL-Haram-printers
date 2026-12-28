export type ViewName =
  | 'home'
  | 'services'
  | 'machines'
  | 'track'
  | 'reviews'
  | 'location'
  | 'admin';

export type ProductCategory =
  | 'all'
  | 'flex'
  | 'cards'
  | 'packaging'
  | 'stationery'
  | 'promotional';

export type OrderStatus =
  | 'received'
  | 'proofing'
  | 'printing'
  | 'finishing'
  | 'delivered';

export type PaymentMethod =
  | 'jazzcash'
  | 'easypaisa'
  | 'bank'
  | 'card'
  | 'cod';

export type PaymentStatus = 'paid' | 'pending_verification' | 'cod';

export interface Product {
  id: string;
  name: string;
  urduName: string;
  category: Exclude<ProductCategory, 'all'>;
  shortDesc: string;
  basePrice: number;
  unitLabel: string;
  pricingMode: 'sqft' | 'pack' | 'unit';
  minQty: number;
  defaultQty: number;
  qtyStep: number;
  turnaround: string;
  machineName: string;
  finishes: string[];
  stocks: string[];
  image: string;
  imagePosition?: string;
  imageScale?: number;
  featured?: boolean;
  available: boolean;
}

export interface Machine {
  id: string;
  name: string;
  type: string;
  urduTag: string;
  maxWidth: string;
  dailyCapacity: string;
  resolution: string;
  bestFor: string;
  description: string;
  image: string;
  imagePosition?: string;
  linkedProductId: string;
}

export interface CartItem {
  cartId: string;
  productId: string;
  productName: string;
  urduName: string;
  image: string;
  imagePosition?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  selectedFinish: string;
  selectedStock: string;
  dimensions?: string;
  urgent: boolean;
  designFileName?: string;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  deliveryType: 'pickup' | 'delivery';
  address: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  transactionRef?: string;
  status: OrderStatus;
  assignedMachine: string;
  estimatedReady: string;
  notes?: string;
}

export interface Review {
  id: string;
  customerName: string;
  businessName: string;
  area: string;
  serviceOrdered: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

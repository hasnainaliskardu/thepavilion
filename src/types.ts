export type Language = 'en' | 'ur';

export type ActivePage =
  | 'home'
  | 'menu'
  | 'daily'
  | 'booking'
  | 'track'
  | 'reviews'
  | 'profile';

export type MenuCategory =
  | 'all'
  | 'coffee-shakes'
  | 'burgers-wraps'
  | 'wings-fries'
  | 'biryani-rice'
  | 'sandwiches'
  | 'tea-desserts';

export interface BilingualText {
  en: string;
  ur: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  name: BilingualText;
  description: BilingualText;
  pricePkr: number;
  image?: string;
  featured?: boolean;
  dailySpecialDay?: number; // 0 = Sun ... 6 = Sat
  tag?: BilingualText;
  prepMinutes: number;
  calories?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export type OrderStage =
  | 'received'
  | 'preparing'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export type PaymentMethod = 'cod' | 'jazzcash' | 'easypaisa' | 'card';

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotalPkr: number;
  deliveryFeePkr: number;
  totalPkr: number;
  orderType: 'delivery' | 'dine_in' | 'pickup';
  paymentMethod: PaymentMethod;
  paymentLast4?: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  stage: OrderStage;
  estimatedMinutes: number;
  synced: boolean;
}

export interface TableBooking {
  id: string;
  createdAt: string;
  guestName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingZone: 'outdoor' | 'family_indoor' | 'private_lounge';
  occasion?: string;
  status: 'confirmed' | 'pending_sync';
}

export interface GuestReview {
  id: string;
  author: string;
  rating: number;
  comment: BilingualText;
  dateLabel: string;
  dishTag?: string;
}

export interface UserProfile {
  fullName: string;
  phone: string;
  defaultAddress: string;
  spicePreference: 'mild' | 'medium' | 'fiery';
  seatingPreference: 'outdoor' | 'family_indoor' | 'private_lounge';
  savedWalletPhone: string;
  pushEnabled: boolean;
  encryptionFingerprint: string;
  lastUpdated: string;
}

export interface OfflineQueueTask {
  id: string;
  type: 'order' | 'booking' | 'review';
  payloadSummary: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  timestamp: string;
}

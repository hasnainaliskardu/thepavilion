import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_REVIEWS, MENU_ITEMS } from '../data/cafeData';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePushNotifications } from '../hooks/usePushNotifications';
import {
  ActivePage,
  AppNotification,
  CartItem,
  GuestReview,
  Language,
  MenuCategory,
  MenuItem,
  OfflineQueueTask,
  OrderRecord,
  OrderStage,
  PaymentMethod,
  TableBooking,
  UserProfile,
} from '../types';
import { decryptVaultData, encryptVaultData, getKeyFingerprint } from '../utils/cryptoVault';
import {
  playAddToCart,
  playMenuClick,
  playOrderChime,
} from '../utils/soundEffects';

const STORAGE_KEYS = {
  lang: 'pavilion_lang_v1',
  cart: 'pavilion_cart_v1',
  profile: 'pavilion_vault_profile_v1',
  orders: 'pavilion_vault_orders_v1',
  bookings: 'pavilion_vault_bookings_v1',
  reviews: 'pavilion_reviews_v1',
  offlineQueue: 'pavilion_offline_queue_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  fullName: '',
  phone: '',
  defaultAddress: 'Phase II Cantt, Gujranwala (DOHS Phase 2)',
  spicePreference: 'medium',
  seatingPreference: 'outdoor',
  savedWalletPhone: '',
  pushEnabled: false,
  encryptionFingerprint: 'AES256-INIT',
  lastUpdated: new Date().toISOString(),
};

const ORDER_STAGES: OrderStage[] = [
  'received',
  'preparing',
  'packing',
  'out_for_delivery',
  'delivered',
];

interface PlaceOrderPayload {
  orderType: 'delivery' | 'dine_in' | 'pickup';
  paymentMethod: PaymentMethod;
  paymentLast4?: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
}

interface PavilionContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  activePage: ActivePage;
  navigateTo: (page: ActivePage, sectionId?: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: MenuCategory;
  setSelectedCategory: (cat: MenuCategory) => void;
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isQrModalOpen: boolean;
  setIsQrModalOpen: (open: boolean) => void;
  addToCart: (item: MenuItem, qty?: number) => void;
  updateCartQty: (itemId: string, delta: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  orders: OrderRecord[];
  activeOrder: OrderRecord | null;
  placeOrder: (payload: PlaceOrderPayload) => Promise<OrderRecord>;
  advanceOrderStage: (orderId: string) => void;
  reorderPastOrder: (order: OrderRecord) => void;
  bookings: TableBooking[];
  createBooking: (booking: Omit<TableBooking, 'id' | 'createdAt' | 'status'>) => Promise<TableBooking>;
  reviews: GuestReview[];
  addReview: (author: string, rating: number, comment: string, dishTag?: string) => Promise<void>;
  profile: UserProfile;
  saveProfile: (next: Partial<UserProfile>) => Promise<void>;
  clearVault: () => void;
  isOnline: boolean;
  offlineQueue: OfflineQueueTask[];
  pushPermission: NotificationPermission;
  enablePushNotifications: () => Promise<void>;
  toasts: AppNotification[];
  dismissToast: (id: string) => void;
  notify: (title: string, body: string) => void;
}

const PavilionContext = createContext<PavilionContextValue | null>(null);

export const PavilionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'ur' ? 'ur' : 'en';
  });
  const [activePage, setActivePage] = useState<ActivePage>(() => {
    if (typeof window === 'undefined') return 'home';
    const params = new URLSearchParams(window.location.search);
    const v = params.get('view');
    if (v === 'menu' || v === 'daily' || v === 'booking' || v === 'track' || v === 'reviews' || v === 'profile') {
      return v;
    }
    return 'home';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [bookings, setBookings] = useState<TableBooking[]>([]);
  const [reviews, setReviews] = useState<GuestReview[]>(INITIAL_REVIEWS);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [offlineQueue, setOfflineQueue] = useState<OfflineQueueTask[]>([]);

  const isOnline = useOnlineStatus();
  const {
    permission: pushPermission,
    requestPermission,
    notify,
    toasts,
    dismissToast,
  } = usePushNotifications();

  // Sync RTL direction and lang attribute
  useEffect(() => {
    document.documentElement.lang = language === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_KEYS.lang, language);
  }, [language]);

  // Load encrypted vault data on boot
  useEffect(() => {
    let mounted = true;
    (async () => {
      const fp = await getKeyFingerprint();
      const [loadedProfile, loadedOrders, loadedBookings, loadedReviews, loadedQueue] =
        await Promise.all([
          decryptVaultData<UserProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE),
          decryptVaultData<OrderRecord[]>(STORAGE_KEYS.orders, []),
          decryptVaultData<TableBooking[]>(STORAGE_KEYS.bookings, []),
          decryptVaultData<GuestReview[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS),
          decryptVaultData<OfflineQueueTask[]>(STORAGE_KEYS.offlineQueue, []),
        ]);
      if (!mounted) return;
      setProfile({ ...DEFAULT_PROFILE, ...loadedProfile, encryptionFingerprint: fp });
      setOrders(loadedOrders);
      setBookings(loadedBookings);
      setReviews(loadedReviews.length ? loadedReviews : INITIAL_REVIEWS);
      setOfflineQueue(loadedQueue);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Persist cart immediately
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  // Automatic offline data synchronization when returning online
  useEffect(() => {
    if (!isOnline || offlineQueue.length === 0) return;
    const count = offlineQueue.length;
    const syncedOrders = orders.map((o) => ({ ...o, synced: true }));
    const syncedBookings = bookings.map((b) => ({ ...b, status: 'confirmed' as const }));
    setOrders(syncedOrders);
    setBookings(syncedBookings);
    setOfflineQueue([]);
    void encryptVaultData(STORAGE_KEYS.orders, syncedOrders);
    void encryptVaultData(STORAGE_KEYS.bookings, syncedBookings);
    void encryptVaultData(STORAGE_KEYS.offlineQueue, []);
    notify(
      language === 'ur' ? 'ڈیٹا سنک مکمل' : 'Offline Data Synchronized',
      language === 'ur'
        ? `${count} آف لائن ریکارڈ کامیابی سے سنک ہو گئے۔`
        : `${count} queued offline item(s) synced seamlessly.`
    );
  }, [isOnline, offlineQueue.length, orders, bookings, language, notify]);

  // Real-time background order progression timer for active orders
  useEffect(() => {
    const active = orders.find((o) => o.stage !== 'delivered');
    if (!active) return;

    const timer = setTimeout(() => {
      const currentIdx = ORDER_STAGES.indexOf(active.stage);
      if (currentIdx >= 0 && currentIdx < ORDER_STAGES.length - 1) {
        const nextStage = ORDER_STAGES[currentIdx + 1];
        const nextOrders = orders.map((o) =>
          o.id === active.id
            ? {
                ...o,
                stage: nextStage,
                estimatedMinutes: Math.max(0, o.estimatedMinutes - 7),
              }
            : o
        );
        setOrders(nextOrders);
        void encryptVaultData(STORAGE_KEYS.orders, nextOrders);
        notify(
          `Order #${active.id} Update`,
          nextStage === 'preparing'
            ? 'Our chefs at The Pavilion Cafe are preparing your order fresh.'
            : nextStage === 'packing'
            ? 'Your order is freshly packed and sealed.'
            : nextStage === 'out_for_delivery'
            ? 'Rider departed from CBG Sports Complex towards your address.'
            : 'Order delivered! Enjoy your meal from The Pavilion Cafe.'
        );
      }
    }, 18000);

    return () => clearTimeout(timer);
  }, [orders, notify]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const navigateTo = useCallback((page: ActivePage, sectionId?: string) => {
    playMenuClick();
    setActivePage(page);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const addToCart = useCallback(
    (item: MenuItem, qty = 1) => {
      playAddToCart();
      setCart((prev) => {
        const existing = prev.find((c) => c.item.id === item.id);
        if (existing) {
          return prev.map((c) =>
            c.item.id === item.id ? { ...c, quantity: c.quantity + qty } : c
          );
        }
        return [...prev, { item, quantity: qty }];
      });
      notify(
        language === 'ur' ? 'بیگ میں شامل کر دیا گیا' : 'Added to Bag',
        `${item.name[language]} · Rs. ${item.pricePkr.toLocaleString()}`
      );
    },
    [language, notify]
  );

  const updateCartQty = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.item.id === itemId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((c) => c.item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((acc, c) => acc + c.quantity, 0);
  const cartSubtotal = cart.reduce((acc, c) => acc + c.item.pricePkr * c.quantity, 0);

  const enqueueOffline = useCallback(
    async (task: Omit<OfflineQueueTask, 'id' | 'createdAt'>) => {
      const next: OfflineQueueTask[] = [
        ...offlineQueue,
        { ...task, id: `sync-${Date.now()}`, createdAt: new Date().toISOString() },
      ];
      setOfflineQueue(next);
      await encryptVaultData(STORAGE_KEYS.offlineQueue, next);
    },
    [offlineQueue]
  );

  const placeOrder = useCallback(
    async (payload: PlaceOrderPayload): Promise<OrderRecord> => {
      const deliveryFeePkr = payload.orderType === 'delivery' ? (cartSubtotal >= 2500 ? 0 : 150) : 0;
      const newOrder: OrderRecord = {
        id: `PAV-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
        items: cart,
        subtotalPkr: cartSubtotal,
        deliveryFeePkr,
        totalPkr: cartSubtotal + deliveryFeePkr,
        orderType: payload.orderType,
        paymentMethod: payload.paymentMethod,
        paymentLast4: payload.paymentLast4,
        customerName: payload.customerName,
        customerPhone: payload.customerPhone,
        deliveryAddress: payload.deliveryAddress,
        stage: 'received',
        estimatedMinutes: 30,
        synced: isOnline,
      };

      const updatedOrders = [newOrder, ...orders];
      setOrders(updatedOrders);
      await encryptVaultData(STORAGE_KEYS.orders, updatedOrders);

      // Update saved profile with encrypted contact info
      const nextProfile: UserProfile = {
        ...profile,
        fullName: payload.customerName || profile.fullName,
        phone: payload.customerPhone || profile.phone,
        defaultAddress: payload.deliveryAddress || profile.defaultAddress,
        lastUpdated: new Date().toISOString(),
      };
      setProfile(nextProfile);
      await encryptVaultData(STORAGE_KEYS.profile, nextProfile);

      if (!isOnline) {
        await enqueueOffline({
          type: 'order',
          payloadSummary: `Order #${newOrder.id} (Rs. ${newOrder.totalPkr})`,
        });
      }

      setCart([]);
      setIsCartOpen(false);
      playOrderChime();
      notify(
        language === 'ur' ? `آرڈر #${newOrder.id} کنفرم` : `Order #${newOrder.id} Confirmed`,
        language === 'ur'
          ? 'آپ کا آرڈر کچن میں بھیج دیا گیا ہے۔'
          : `Live tracking active · Est. ${newOrder.estimatedMinutes} mins.`
      );
      return newOrder;
    },
    [cart, cartSubtotal, isOnline, orders, profile, enqueueOffline, language, notify]
  );

  const advanceOrderStage = useCallback(
    (orderId: string) => {
      const target = orders.find((o) => o.id === orderId);
      if (!target) return;
      const idx = ORDER_STAGES.indexOf(target.stage);
      if (idx < ORDER_STAGES.length - 1) {
        const nextStage = ORDER_STAGES[idx + 1];
        const nextOrders = orders.map((o) =>
          o.id === orderId
            ? { ...o, stage: nextStage, estimatedMinutes: Math.max(0, o.estimatedMinutes - 8) }
            : o
        );
        setOrders(nextOrders);
        void encryptVaultData(STORAGE_KEYS.orders, nextOrders);
        notify(`Order #${orderId}`, `Status updated to: ${nextStage.replace(/_/g, ' ')}`);
      }
    },
    [orders, notify]
  );

  const reorderPastOrder = useCallback(
    (order: OrderRecord) => {
      const validItems = order.items
        .map((c) => {
          const fresh = MENU_ITEMS.find((m) => m.id === c.item.id);
          return fresh ? { item: fresh, quantity: c.quantity } : null;
        })
        .filter((x): x is CartItem => x !== null);
      setCart(validItems);
      setIsCartOpen(true);
    },
    []
  );

  const createBooking = useCallback(
    async (
      bookingInput: Omit<TableBooking, 'id' | 'createdAt' | 'status'>
    ): Promise<TableBooking> => {
      const booking: TableBooking = {
        ...bookingInput,
        id: `TBL-${Math.floor(100 + Math.random() * 900)}`,
        createdAt: new Date().toISOString(),
        status: isOnline ? 'confirmed' : 'pending_sync',
      };
      const nextBookings = [booking, ...bookings];
      setBookings(nextBookings);
      await encryptVaultData(STORAGE_KEYS.bookings, nextBookings);

      if (!isOnline) {
        await enqueueOffline({
          type: 'booking',
          payloadSummary: `Table #${booking.id} (${booking.guests} guests)`,
        });
      }

      playOrderChime();
      notify(
        language === 'ur' ? 'ٹیبل بکنگ مکمل' : `Table #${booking.id} Reserved`,
        `${booking.date} · ${booking.timeSlot} · ${booking.guests} Guests`
      );
      return booking;
    },
    [bookings, isOnline, enqueueOffline, language, notify]
  );

  const addReview = useCallback(
    async (author: string, rating: number, comment: string, dishTag?: string) => {
      const newRev: GuestReview = {
        id: `rev-${Date.now()}`,
        author: author.trim() || 'Pavilion Guest',
        rating,
        comment: { en: comment.trim(), ur: comment.trim() },
        dateLabel: 'Just now',
        dishTag,
      };
      const nextReviews = [newRev, ...reviews];
      setReviews(nextReviews);
      await encryptVaultData(STORAGE_KEYS.reviews, nextReviews);
      if (!isOnline) {
        await enqueueOffline({
          type: 'review',
          payloadSummary: `Review by ${newRev.author} (${rating}★)`,
        });
      }
      notify(
        language === 'ur' ? 'شکریہ! آپ کا ریویو شامل ہو گیا' : 'Thank You for Your Review',
        `${rating}★ feedback published.`
      );
    },
    [reviews, isOnline, enqueueOffline, language, notify]
  );

  const saveProfile = useCallback(
    async (next: Partial<UserProfile>) => {
      const fp = await getKeyFingerprint();
      const updated: UserProfile = {
        ...profile,
        ...next,
        encryptionFingerprint: fp,
        lastUpdated: new Date().toISOString(),
      };
      setProfile(updated);
      await encryptVaultData(STORAGE_KEYS.profile, updated);
      notify(
        language === 'ur' ? 'پروفائل محفوظ ہو گیا' : 'Encrypted Profile Saved',
        'Protected with AES-256-GCM.'
      );
    },
    [profile, language, notify]
  );

  const clearVault = useCallback(() => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    setOrders([]);
    setBookings([]);
    setCart([]);
    setOfflineQueue([]);
    setProfile(DEFAULT_PROFILE);
    notify('Vault Cleared', 'All encrypted local profile & history data wiped.');
  }, [notify]);

  const enablePushNotifications = useCallback(async () => {
    const res = await requestPermission();
    await saveProfile({ pushEnabled: res === 'granted' });
    if (res === 'granted') {
      notify('Push Alerts Active', 'You will receive live order & table updates.');
    } else {
      notify('In-App Alerts Active', 'Live order notifications will appear inside the app.');
    }
  }, [requestPermission, saveProfile, notify]);

  const activeOrder = orders.length > 0 ? orders[0] : null;

  return (
    <PavilionContext.Provider
      value={{
        language,
        setLanguage,
        activePage,
        navigateTo,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        cart,
        isCartOpen,
        setIsCartOpen,
        isQrModalOpen,
        setIsQrModalOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        orders,
        activeOrder,
        placeOrder,
        advanceOrderStage,
        reorderPastOrder,
        bookings,
        createBooking,
        reviews,
        addReview,
        profile,
        saveProfile,
        clearVault,
        isOnline,
        offlineQueue,
        pushPermission,
        enablePushNotifications,
        toasts,
        dismissToast,
        notify,
      }}
    >
      {children}
    </PavilionContext.Provider>
  );
};

export function usePavilion() {
  const ctx = useContext(PavilionContext);
  if (!ctx) throw new Error('usePavilion must be used inside PavilionProvider');
  return ctx;
}

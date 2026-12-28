import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  SHOP_INFO,
} from '../data/catalog';
import {
  CartItem,
  Order,
  OrderStatus,
  PaymentStatus,
  Product,
  Review,
  ViewName,
} from '../types/store';

interface ToastState {
  message: string;
  tone: 'info' | 'success' | 'error';
}

interface StoreContextValue {
  view: ViewName;
  setView: (v: ViewName) => void;
  products: Product[];
  updateProductPrice: (id: string, basePrice: number) => void;
  toggleProductAvailability: (id: string) => void;
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, 'cartId'>) => void;
  updateCartQty: (cartId: string, delta: number) => void;
  removeFromCart: (cartId: string) => void;
  clearCart: () => void;
  bookingProduct: Product | null;
  setBookingProduct: (p: Product | null) => void;
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  updateOrderPayment: (id: string, paymentStatus: PaymentStatus) => void;
  updateOrderMachine: (id: string, machine: string) => void;
  deleteOrder: (id: string) => void;
  trackedOrderId: string;
  setTrackedOrderId: (id: string) => void;
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date' | 'verified'>) => void;
  deleteReview: (id: string) => void;
  toast: ToastState | null;
  showToast: (message: string, tone?: 'info' | 'success' | 'error') => void;
  cartCount: number;
  cartSubtotal: number;
  deliveryFee: number;
  cartTotal: number;
}

const STORAGE_KEYS = {
  cart: 'alharam_cart_v1',
  orders: 'alharam_orders_v5',
  reviews: 'alharam_reviews_v3',
  products: 'alharam_products_v7',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [view, setViewState] = useState<ViewName>('home');
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage<Order[]>(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );
  const [reviews, setReviews] = useState<Review[]>(() =>
    readStorage<Review[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS)
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [bookingProduct, setBookingProduct] = useState<Product | null>(null);
  const [trackedOrderId, setTrackedOrderId] = useState('AHP-1042');
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  const showToast = (message: string, tone: 'info' | 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    window.setTimeout(() => {
      setToast((curr) => (curr?.message === message ? null : curr));
    }, 3200);
  };

  const setView = (next: ViewName) => {
    setViewState(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (item: Omit<CartItem, 'cartId'>) => {
    const newItem: CartItem = {
      ...item,
      cartId: `ci-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setCart((prev) => [newItem, ...prev]);
    showToast(`${item.productName} added to your bag`, 'success');
  };

  const updateCartQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartId !== cartId) return item;
          const product = products.find((p) => p.id === item.productId);
          const step = product?.pricingMode === 'unit' ? product.qtyStep : 1;
          const min = product?.pricingMode === 'unit' ? product.minQty : 1;
          const nextQty = item.quantity + delta * step;
          if (nextQty < min) return null;
          const unitRate = item.lineTotal / item.quantity;
          return {
            ...item,
            quantity: nextQty,
            lineTotal: Math.round(unitRate * nextQty),
          };
        })
        .filter((x): x is CartItem => x !== null)
    );
  };

  const removeFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const clearCart = () => setCart([]);

  const createOrder = (payload: Omit<Order, 'id' | 'createdAt' | 'status'>): Order => {
    const maxNum = orders.reduce((acc, o) => {
      const n = parseInt(o.id.replace('AHP-', ''), 10);
      return Number.isFinite(n) ? Math.max(acc, n) : acc;
    }, 1043);
    const newOrder: Order = {
      ...payload,
      id: `AHP-${maxNum + 1}`,
      createdAt: new Date().toISOString(),
      status: 'received',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setTrackedOrderId(newOrder.id);
    clearCart();
    showToast(`Order ${newOrder.id} placed successfully`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    showToast(`Order ${id} moved to ${status}`, 'info');
  };

  const updateOrderPayment = (id: string, paymentStatus: PaymentStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, paymentStatus } : o)));
    showToast(`Payment status updated for ${id}`, 'info');
  };

  const updateOrderMachine = (id: string, assignedMachine: string) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, assignedMachine } : o)));
  };

  const deleteOrder = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    showToast(`Order ${id} removed`, 'info');
  };

  const updateProductPrice = (id: string, basePrice: number) => {
    if (!Number.isFinite(basePrice) || basePrice <= 0) return;
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, basePrice } : p)));
    showToast('Price updated across catalog', 'success');
  };

  const toggleProductAvailability = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, available: !p.available } : p))
    );
  };

  const addReview = (review: Omit<Review, 'id' | 'date' | 'verified'>) => {
    const newRev: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      verified: true,
    };
    setReviews((prev) => [newRev, ...prev]);
    showToast('Thank you! Your review is now live.', 'success');
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    showToast('Review deleted', 'info');
  };

  const cartCount = cart.length;
  const cartSubtotal = cart.reduce((sum, item) => sum + item.lineTotal, 0);
  const deliveryFee =
    cartSubtotal === 0 || cartSubtotal >= SHOP_INFO.freeDeliveryThreshold
      ? 0
      : SHOP_INFO.deliveryFee;
  const cartTotal = cartSubtotal + deliveryFee;

  return (
    <StoreContext.Provider
      value={{
        view,
        setView,
        products,
        updateProductPrice,
        toggleProductAvailability,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        bookingProduct,
        setBookingProduct,
        orders,
        createOrder,
        updateOrderStatus,
        updateOrderPayment,
        updateOrderMachine,
        deleteOrder,
        trackedOrderId,
        setTrackedOrderId,
        reviews,
        addReview,
        deleteReview,
        toast,
        showToast,
        cartCount,
        cartSubtotal,
        deliveryFee,
        cartTotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  quantity: number;
  thumbnail: string;
  maxStock: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Omit<CartItem, 'quantity'>, quantity: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getCartSummary: () => { subtotal: number; discount: number; total: number; itemCount: number };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity) => {
        set((state) => {
          const existingItem = state.items.find((item) => item.id === product.id);

          if (existingItem) {
            const newQuantity = Math.min(
              existingItem.quantity + quantity,
              product.maxStock
            );
            return {
              items: state.items.map((item) =>
                item.id === product.id ? { ...item, quantity: newQuantity } : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                ...product,
                quantity: Math.min(quantity, product.maxStock),
              },
            ],
          };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((item) => item.id !== productId) };
          }

          return {
            items: state.items.map((item) =>
              item.id === productId
                ? { ...item, quantity: Math.min(quantity, item.maxStock) }
                : item
            ),
          };
        });
      },

      clearCart: () => {
        set({ items: [] });
      },

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((sum, item) => {
          const discountedPrice =
            item.price * (1 - item.discountPercentage / 100);
          return sum + discountedPrice * item.quantity;
        }, 0);
      },

      getCartSummary: () => {
        const items = get().items;

        const subtotal = items.reduce((sum, item) => {
          return sum + item.price * item.quantity;
        }, 0);

        const discount = items.reduce((sum, item) => {
          const originalTotal = item.price * item.quantity;
          const discountAmount =
            (originalTotal * item.discountPercentage) / 100;
          return sum + discountAmount;
        }, 0);

        const total = subtotal - discount;

        return {
          subtotal: Math.round(subtotal * 100) / 100,
          discount: Math.round(discount * 100) / 100,
          total: Math.round(total * 100) / 100,
          itemCount: items.length,
        };
      },
    }),
    {
      name: 'ecom-cart',
      storage: createJSONStorage(() => {
        if (typeof window === 'undefined') {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          } as any;
        }
        return localStorage;
      }),
    }
  )
);

import { create } from 'zustand';
import { Product } from '../data/menu';

export interface CartItem {
  id: string; // Unique ID for the cart line item
  product: Product;
  cantidad: number;
  notas: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, cantidad?: number, notas?: string) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, cantidad: number) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: (product, cantidad = 1, notas = '') => set((state) => {
    // If exact same product and no notes, we could just increment, 
    // but in a restaurant app, we might want separate lines or grouped correctly.
    // For simplicity, let's group if same product AND same notes.
    const existingItem = state.items.find(i => i.product.id === product.id && i.notas === notas);
    
    if (existingItem) {
      return {
        items: state.items.map(i => 
          i.id === existingItem.id 
            ? { ...i, cantidad: i.cantidad + cantidad }
            : i
        )
      };
    }
    
    return {
      items: [...state.items, {
        id: Math.random().toString(36).substring(7),
        product,
        cantidad,
        notas
      }]
    };
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(i => i.id !== id)
  })),
  updateQuantity: (id, cantidad) => set((state) => ({
    items: state.items.map(i => i.id === id ? { ...i, cantidad } : i)
  })),
  clearCart: () => set({ items: [] }),
  getTotal: () => {
    const { items } = get();
    return items.reduce((total, item) => total + (item.product.precio * item.cantidad), 0);
  }
}));

import { create } from 'zustand';
import { CartItem } from './cartStore';

export type OrderStatus = 'enviado' | 'aceptado' | 'preparando' | 'listo' | 'entregado';

export interface Order {
  id: string;
  mesa_id: string;
  estado: OrderStatus;
  items: CartItem[];
  total: number;
  creado_at: number;
  aceptado_at?: number;
  finalizado_at?: number;
  prioritario?: boolean;
}

interface OrdersStore {
  orders: Order[];
  addOrder: (mesa_id: string, items: CartItem[], total: number) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrdersByMesa: (mesa_id: string) => Order[];
  getActiveOrders: () => Order[];
}

export const useOrdersStore = create<OrdersStore>((set, get) => ({
  orders: [],
  addOrder: (mesa_id, items, total) => set((state) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substring(7),
      mesa_id,
      estado: 'enviado',
      items,
      total,
      creado_at: Date.now(),
      prioritario: false,
    };
    return { orders: [...state.orders, newOrder] };
  }),
  updateOrderStatus: (orderId, status) => set((state) => {
    return {
      orders: state.orders.map(o => {
        if (o.id === orderId) {
          const updates: Partial<Order> = { estado: status };
          if (status === 'aceptado') updates.aceptado_at = Date.now();
          if (status === 'listo') updates.finalizado_at = Date.now();
          return { ...o, ...updates };
        }
        return o;
      })
    };
  }),
  getOrdersByMesa: (mesa_id) => {
    return get().orders.filter(o => o.mesa_id === mesa_id);
  },
  getActiveOrders: () => {
    return get().orders.filter(o => o.estado !== 'entregado');
  }
}));

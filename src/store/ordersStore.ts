import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { CartItem } from './cartStore';
import { Product } from '../data/menu';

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
  isLoading: boolean;
  fetchOrders: () => Promise<void>;
  subscribeToOrders: () => void;
  addOrder: (mesa_id: string, items: CartItem[], total: number) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  getOrdersByMesa: (mesa_id: string) => Order[];
  getActiveOrders: () => Order[];
}

export const useOrdersStore = create<OrdersStore>((set, get) => ({
  orders: [],
  isLoading: false,
  fetchOrders: async () => {
    set({ isLoading: true });
    const { data: ordersData, error: ordersError } = await supabase
      .from('pedidos')
      .select(`
        id,
        estado,
        total,
        prioritario,
        creado_at,
        aceptado_at,
        finalizado_at,
        mesas ( numero_mesa ),
        detalles_pedido (
          id,
          cantidad,
          notas,
          productos (
            id, nombre, precio, imagen_url
          )
        )
      `);

    if (ordersError) {
      console.error('Error fetching orders:', ordersError);
      set({ isLoading: false });
      return;
    }

    const formattedOrders: Order[] = ordersData.map((o: any) => ({
      id: o.id,
      mesa_id: o.mesas?.numero_mesa?.toString() || 'unknown',
      estado: o.estado as OrderStatus,
      total: Number(o.total),
      prioritario: o.prioritario,
      creado_at: new Date(o.creado_at).getTime(),
      aceptado_at: o.aceptado_at ? new Date(o.aceptado_at).getTime() : undefined,
      finalizado_at: o.finalizado_at ? new Date(o.finalizado_at).getTime() : undefined,
      items: o.detalles_pedido.map((d: any) => ({
        id: d.id,
        cantidad: d.cantidad,
        notas: d.notas,
        product: {
          id: d.productos.id,
          nombre: d.productos.nombre,
          precio: Number(d.productos.precio),
          imagen_url: d.productos.imagen_url,
        } as Product
      }))
    }));

    set({ orders: formattedOrders, isLoading: false });
  },
  subscribeToOrders: () => {
    const channel = supabase.channel('pedidos_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'pedidos' }, payload => {
        get().fetchOrders();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'detalles_pedido' }, payload => {
        get().fetchOrders();
      })
      .subscribe();
      
    return () => {
      supabase.removeChannel(channel);
    };
  },
  addOrder: async (mesa_id, items, total) => {
    const { data: mesaData } = await supabase.from('mesas').select('id').eq('numero_mesa', parseInt(mesa_id)).single();
    if (!mesaData) {
      console.error('Mesa not found');
      return;
    }

    const { data: orderData, error: orderError } = await supabase
      .from('pedidos')
      .insert({
        mesa_id: mesaData.id,
        total: total,
        estado: 'enviado'
      })
      .select()
      .single();

    if (orderError) {
      console.error('Error creating order:', orderError);
      return;
    }

    const detalles = items.map(item => ({
      pedido_id: orderData.id,
      producto_id: item.product.id,
      cantidad: item.cantidad,
      notas: item.notas,
      subtotal: item.product.precio * item.cantidad
    }));

    const { error: detailsError } = await supabase.from('detalles_pedido').insert(detalles);
    if (detailsError) {
      console.error('Error inserting order details:', detailsError);
    }
  },
  updateOrderStatus: async (orderId, status) => {
    // Optimistic update
    set((state) => ({
      orders: state.orders.map(o => {
        if (o.id === orderId) {
          const updates: Partial<Order> = { estado: status };
          if (status === 'aceptado') updates.aceptado_at = Date.now();
          if (status === 'listo') updates.finalizado_at = Date.now();
          return { ...o, ...updates };
        }
        return o;
      })
    }));

    const updatePayload: any = { estado: status };
    if (status === 'aceptado') updatePayload.aceptado_at = new Date().toISOString();
    if (status === 'listo') updatePayload.finalizado_at = new Date().toISOString();
    if (status === 'entregado') updatePayload.entregado_at = new Date().toISOString();

    const { error } = await supabase.from('pedidos').update(updatePayload).eq('id', orderId);
    if (error) {
      console.error('Error updating order status:', error);
      get().fetchOrders(); // Revert
    }
  },
  getOrdersByMesa: (mesa_id) => {
    return get().orders.filter(o => o.mesa_id === mesa_id);
  },
  getActiveOrders: () => {
    return get().orders.filter(o => o.estado !== 'entregado');
  }
}));

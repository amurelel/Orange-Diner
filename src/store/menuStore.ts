import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { Product } from '../data/menu';

interface MenuStore {
  menu: Product[];
  isLoading: boolean;
  fetchMenu: () => Promise<void>;
  toggleDisponibilidad: (id: string) => Promise<void>;
}

export const useMenuStore = create<MenuStore>((set, get) => ({
  menu: [],
  isLoading: false,
  fetchMenu: async () => {
    set({ isLoading: true });
    const { data, error } = await supabase
      .from('productos')
      .select(`
        id,
        nombre,
        descripcion,
        ingredientes,
        precio,
        imagen_url,
        alergenos,
        disponible,
        categorias ( nombre, orden )
      `)
      .order('nombre');
      
    if (error) {
      console.error('Error fetching menu:', error);
      set({ isLoading: false });
      return;
    }
    
    if (data) {
      const formattedMenu: (Product & { categoriaOrden?: number })[] = data.map((p: any) => ({
        id: p.id,
        nombre: p.nombre,
        descripcion: p.descripcion,
        ingredientes: p.ingredientes,
        precio: Number(p.precio),
        imagen_url: p.imagen_url,
        alergenos: p.alergenos,
        disponible: p.disponible,
        categoria: p.categorias?.nombre || 'General',
        categoriaOrden: p.categorias?.orden ?? 999
      }));
      // Sort by category order, then by name within category
      formattedMenu.sort((a, b) => {
        const orderDiff = (a.categoriaOrden ?? 999) - (b.categoriaOrden ?? 999);
        if (orderDiff !== 0) return orderDiff;
        return a.nombre.localeCompare(b.nombre);
      });
      set({ menu: formattedMenu, isLoading: false });
    }
  },
  toggleDisponibilidad: async (id) => {
    const product = get().menu.find(p => p.id === id);
    if (!product) return;
    
    // Optimistic update
    set((state) => ({
      menu: state.menu.map(p => p.id === id ? { ...p, disponible: !p.disponible } : p)
    }));
    
    const { error } = await supabase
      .from('productos')
      .update({ disponible: !product.disponible })
      .eq('id', id);
      
    if (error) {
      console.error('Error updating availability:', error);
      set((state) => ({
        menu: state.menu.map(p => p.id === id ? { ...p, disponible: product.disponible } : p)
      }));
    }
  }
}));

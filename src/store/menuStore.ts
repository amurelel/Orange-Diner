import { create } from 'zustand';
import { menuData, Product } from '../data/menu';

interface MenuStore {
  menu: Product[];
  toggleDisponibilidad: (id: string) => void;
}

export const useMenuStore = create<MenuStore>((set) => ({
  menu: menuData,
  toggleDisponibilidad: (id) => set((state) => ({
    menu: state.menu.map(p => p.id === id ? { ...p, disponible: !p.disponible } : p)
  }))
}));

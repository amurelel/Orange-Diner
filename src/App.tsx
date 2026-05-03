/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import TabletApp from './pages/TabletApp';
import KitchenApp from './pages/KitchenApp';
import AdminApp from './pages/AdminApp';
import { useMenuStore } from './store/menuStore';
import { useOrdersStore } from './store/ordersStore';

function AppModeSelector() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center gap-6 bg-[#FFF5E6]">
      <h1 className="text-5xl font-bold text-[#FF8C00] font-heading">Orange Diner</h1>
      <p className="text-xl text-slate-700 mb-8 max-w-2xl">Sistema Integrado de Pedidos. Selecciona el módulo a iniciar en este dispositivo.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <Link to="/mesa/1" className="p-10 bg-white rounded-3xl shadow-lg border border-orange-100 hover:border-orange-500 hover:shadow-orange-500/20 transition-all flex flex-col items-center gap-4 transform hover:-translate-y-1">
          <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-[#FF8C00] text-3xl mb-2">🍽️</div>
          <span className="text-2xl font-bold font-heading text-slate-800">Tablet Mesa 1</span>
          <span className="text-slate-500 font-medium">Auto-servicio clientes</span>
        </Link>
        <Link to="/kitchen" className="p-10 bg-white rounded-3xl shadow-lg border border-orange-100 hover:border-orange-500 hover:shadow-orange-500/20 transition-all flex flex-col items-center gap-4 transform hover:-translate-y-1">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-3xl mb-2">👨‍🍳</div>
          <span className="text-2xl font-bold font-heading text-slate-800">KDS Cocina</span>
          <span className="text-slate-500 font-medium">Monitor de producción</span>
        </Link>
        <Link to="/admin" className="p-10 bg-white rounded-3xl shadow-lg border border-orange-100 hover:border-orange-500 hover:shadow-orange-500/20 transition-all flex flex-col items-center gap-4 transform hover:-translate-y-1">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 text-3xl mb-2">📊</div>
          <span className="text-2xl font-bold font-heading text-slate-800">Caja / Admin</span>
          <span className="text-slate-500 font-medium">Métricas y gestión</span>
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  const fetchMenu = useMenuStore(state => state.fetchMenu);
  const fetchOrders = useOrdersStore(state => state.fetchOrders);
  const subscribeToOrders = useOrdersStore(state => state.subscribeToOrders);

  useEffect(() => {
    fetchMenu();
    fetchOrders();
    const unsubscribe = subscribeToOrders();
    return () => unsubscribe();
  }, [fetchMenu, fetchOrders, subscribeToOrders]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppModeSelector />} />
        <Route path="/mesa/:id" element={<TabletApp />} />
        <Route path="/kitchen" element={<KitchenApp />} />
        <Route path="/admin" element={<AdminApp />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}


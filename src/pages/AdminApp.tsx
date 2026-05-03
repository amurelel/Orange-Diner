import React, { useMemo } from 'react';
import { useOrdersStore } from '../store/ordersStore';
import { useMenuStore } from '../store/menuStore';
import { BarChart3, TrendingUp, PackageX, PackageSearch, Users, Link as LinkIcon, ExternalLink, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminApp() {
  const orders = useOrdersStore(state => state.orders);
  const { menu, toggleDisponibilidad } = useMenuStore();

  const totalIngresos = useMemo(() => {
    return orders
      .filter(o => o.estado === 'entregado' || o.estado === 'listo' || o.estado === 'preparando')
      .reduce((acc, order) => acc + order.total, 0);
  }, [orders]);

  const productRanking = useMemo(() => {
    const counts: Record<string, number> = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        counts[item.product.id] = (counts[item.product.id] || 0) + item.cantidad;
      });
    });

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id, cant]) => ({
        product: menu.find(p => p.id === id),
        cantidad: cant
      }))
      .filter(p => p.product);
  }, [orders, menu]);

  const totalPedidos = orders.length;
  const mesasActivas = new Set(orders.filter(o => o.estado !== 'entregado').map(o => o.mesa_id)).size;

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Sidebar Admin */}
      <aside className="w-64 bg-slate-900 text-white min-h-screen border-r border-slate-800 flex flex-col">
        <div className="p-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg mb-6 transition-colors">
            <ArrowLeft size={16} /> Volver al Inicio
          </Link>
          <h1 className="text-2xl font-bold font-heading text-[#FF8C00]">Orange Diner</h1>
          <p className="text-slate-400 text-sm mt-1">Admin Dashboard</p>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <button className="w-full flex items-center gap-3 bg-slate-800 text-white px-4 py-3 rounded-lg font-medium">
            <BarChart3 size={20} className="text-[#FF8C00]"/> Métricas
          </button>
          <button className="w-full flex items-center gap-3 text-slate-400 hover:text-white px-4 py-3 rounded-lg font-medium transition-colors">
            <PackageSearch size={20} /> Inventario
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Header Row */}
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold font-heading text-slate-800">Panel de Control</h2>
              <p className="text-slate-500 mt-1">Resumen de la operativa de hoy</p>
            </div>
            
            <div className="flex gap-4">
              <Link to="/kitchen" target="_blank" className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 shadow-sm transition-colors text-sm font-bold">
                <ExternalLink size={16} /> Abrir KDS (Cocina)
              </Link>
              <Link to="/mesa/1" target="_blank" className="flex items-center gap-2 bg-white border border-orange-200 text-[#FF8C00] px-4 py-2 rounded-lg hover:bg-orange-50 shadow-sm transition-colors text-sm font-bold">
                <ExternalLink size={16} /> Abrir Mesa 1
              </Link>
            </div>
          </div>

          {/* Metrics KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-orange-100 text-[#FF8C00] flex items-center justify-center rounded-xl">
                <TrendingUp size={28} />
              </div>
              <div>
                <p className="text-slate-500 text-sm font-medium">Ingresos de Hoy</p>
                <p className="text-3xl font-bold font-heading text-slate-800">€{totalIngresos.toFixed(2)}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 flex items-center justify-center rounded-xl">
                <BarChart3 size={28} />
              </div>
              <div>
                <p className="text-slate-500 text-sm font-medium">Total Pedidos</p>
                <p className="text-3xl font-bold font-heading text-slate-800">{totalPedidos}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-green-100 text-green-600 flex items-center justify-center rounded-xl">
                <Users size={28} />
              </div>
              <div>
                <p className="text-slate-500 text-sm font-medium">Mesas Activas</p>
                <p className="text-3xl font-bold font-heading text-slate-800">{mesasActivas}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Inventario Control */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 xl:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold font-heading text-slate-800 flex items-center gap-2">
                  <PackageX className="text-slate-400" />
                  Control de Inventario Rapido
                </h3>
                <span className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">
                  {menu.filter(m => !m.disponible).length} Agotados
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 text-gray-500 text-sm">
                      <th className="pb-3 font-medium pl-2">Producto</th>
                      <th className="pb-3 font-medium">Categoría</th>
                      <th className="pb-3 font-medium">Precio</th>
                      <th className="pb-3 font-medium text-right pr-4">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {menu.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-3 pl-2">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                              <img src={product.imagen_url} alt={product.nombre} className="w-full h-full object-cover" />
                            </div>
                            <span className={`font-medium ${!product.disponible ? 'text-gray-400 line-through' : 'text-slate-800'}`}>
                              {product.nombre}
                            </span>
                          </div>
                        </td>
                        <td className="py-3">
                          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">{product.categoria}</span>
                        </td>
                        <td className="py-3 font-medium text-slate-600">€{product.precio.toFixed(2)}</td>
                        <td className="py-3 text-right pr-4">
                          <button
                            onClick={() => toggleDisponibilidad(product.id)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8C00] focus:ring-offset-2 ${product.disponible ? 'bg-green-500' : 'bg-gray-300'}`}
                          >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${product.disponible ? 'translate-x-6' : 'translate-x-1'}`} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Ventas */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
              <h3 className="text-xl font-bold font-heading text-slate-800 mb-6 flex items-center gap-2">
                <TrendingUp className="text-[#FF8C00]" />
                Top Ventas Hoy
              </h3>
              
              {productRanking.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-3">
                  <BarChart3 size={48} className="opacity-20" />
                  <p>No hay ventas registradas hoy</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {productRanking.map((item, index) => (
                    <div key={item.product!.id} className="flex items-center gap-4">
                      <div className="w-8 flex-shrink-0 text-center font-heading font-black text-2xl text-slate-200">
                        {index + 1}
                      </div>
                      <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm bg-gray-100">
                         <img src={item.product!.imagen_url} alt={item.product!.nombre} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-800 leading-tight">{item.product!.nombre}</h4>
                        <p className="text-sm text-[#FF8C00] font-medium">{item.cantidad} unidades</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

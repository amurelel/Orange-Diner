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
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar Admin */}
      <aside className="w-full md:w-64 bg-slate-900 text-white md:min-h-screen border-b md:border-r border-slate-800 flex flex-col">
        <div className="p-4 md:p-6 flex items-center justify-between md:block">
          <div>
            <h1 className="text-xl md:text-2xl font-bold font-heading text-[#FF8C00]">Orange Diner</h1>
            <p className="text-slate-400 text-xs md:text-sm mt-1">Admin Dashboard</p>
          </div>
          <Link to="/" className="inline-flex md:hidden items-center p-2 bg-slate-800 rounded-lg text-slate-300">
            <ArrowLeft size={20} />
          </Link>
          <Link to="/" className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg mb-6 transition-colors mt-4">
            <ArrowLeft size={16} /> Volver al Inicio
          </Link>
        </div>
        <nav className="flex-1 px-4 pb-4 md:space-y-2 flex flex-row md:flex-col gap-2 overflow-x-auto hide-scrollbar">
          <button className="flex-1 md:w-full flex items-center justify-center md:justify-start gap-2 bg-slate-800 text-white px-4 py-2 md:py-3 rounded-lg font-medium whitespace-nowrap">
            <BarChart3 size={18} className="text-[#FF8C00] md:w-5 md:h-5"/> <span className="hidden sm:inline md:inline">Métricas</span>
          </button>
          <button className="flex-1 md:w-full flex items-center justify-center md:justify-start gap-2 text-slate-400 hover:text-white bg-slate-800/50 md:bg-transparent px-4 py-2 md:py-3 rounded-lg font-medium transition-colors whitespace-nowrap">
            <PackageSearch size={18} className="md:w-5 md:h-5" /> <span className="hidden sm:inline md:inline">Inventario</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold font-heading text-slate-800">Panel de Control</h2>
              <p className="text-slate-500 mt-1 text-sm md:text-base">Resumen de la operativa de hoy</p>
            </div>
            
            <div className="flex gap-2 md:gap-4 w-full sm:w-auto">
              <Link to="/kitchen" target="_blank" className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 md:px-4 py-2 rounded-lg hover:bg-gray-50 shadow-sm transition-colors text-xs md:text-sm font-bold">
                <ExternalLink size={16} /> <span className="hidden xs:inline">Abrir KDS</span><span className="xs:hidden">KDS</span>
              </Link>
              <Link to="/mesa/1" target="_blank" className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-orange-200 text-[#FF8C00] px-3 md:px-4 py-2 rounded-lg hover:bg-orange-50 shadow-sm transition-colors text-xs md:text-sm font-bold">
                <ExternalLink size={16} /> <span className="hidden xs:inline">Abrir Mesa</span><span className="xs:hidden">Mesa</span>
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

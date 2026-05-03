import React, { useEffect, useState } from 'react';
import { useOrdersStore, Order, OrderStatus } from '../store/ordersStore';
import { Clock, ChefHat, CheckSquare, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

function formatTimeAgo(timestamp: number) {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return `${Math.max(0, seconds)} segundos`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${Math.max(1, minutes)} minutos`;
  const hours = Math.floor(minutes / 60);
  return `${Math.max(1, hours)} horas`;
}

const getUrgencyLevel = (creado_at: number, now: number) => {
  const minutesPassed = (now - creado_at) / 60000;
  if (minutesPassed > 15) return 'high'; // Red
  if (minutesPassed > 8) return 'medium'; // Orange
  return 'low'; // Green
};

const UrgencyColors = {
  high: 'bg-red-50 border-red-200 shadow-red-500/20',
  medium: 'bg-orange-50 border-orange-200 shadow-orange-500/20',
  low: 'bg-green-50 border-green-200 shadow-green-500/20',
};

const UrgencyHeaderColors = {
  high: 'bg-red-500 text-white',
  medium: 'bg-orange-500 text-white',
  low: 'bg-green-500 text-white',
};

const OrderCard: React.FC<{ order: Order; updateOrderStatus: (id: string, s: OrderStatus) => void; now: number }> = ({ order, updateOrderStatus, now }) => {
  const urgency = getUrgencyLevel(order.creado_at, now);

  return (
    <div className={`rounded-xl border shadow-sm flex flex-col overflow-hidden ${UrgencyColors[urgency]} transition-all`}>
      <div className={`p-3 flex justify-between items-center ${UrgencyHeaderColors[urgency]}`}>
        <span className="font-bold font-heading text-lg">Mesa {order.mesa_id}</span>
        <div className="flex items-center gap-1 font-medium text-sm">
          <Clock size={16} />
          {formatTimeAgo(order.creado_at)}
        </div>
      </div>
      
      <div className="p-4 flex-1">
        <ul className="space-y-3">
          {order.items.map(item => (
            <li key={item.id} className="flex gap-3 text-gray-800">
              <span className="font-bold text-lg">{item.cantidad}x</span>
              <div>
                <span className="font-medium">{item.product.nombre}</span>
                {item.notas && (
                  <p className="text-red-600 text-sm italic mt-0.5">⚠️ {item.notas}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 bg-white/50 border-t border-black/5 flex gap-2">
        {order.estado === 'enviado' && (
          <button 
            onClick={() => updateOrderStatus(order.id, 'preparando')}
            className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 transition-colors"
          >
            <ChefHat size={20} />
            Aceptar Pedido
          </button>
        )}
        {order.estado === 'preparando' && (
          <button 
            onClick={() => updateOrderStatus(order.id, 'listo')}
            className="flex-1 py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 flex items-center justify-center gap-2 transition-colors"
          >
            <CheckSquare size={20} />
            Finalizar (Listo)
          </button>
        )}
      </div>
    </div>
  );
};

export default function KitchenApp() {
  const { orders, updateOrderStatus, getActiveOrders } = useOrdersStore();
  const [now, setNow] = useState(Date.now());

  // Force re-render every minute for timers
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  const activeOrders = getActiveOrders().filter(o => o.estado !== 'listo' && o.estado !== 'entregado');
  const readyOrders = getActiveOrders().filter(o => o.estado === 'listo');

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      <header className="bg-slate-800 text-white p-4 flex flex-col md:flex-row justify-between items-center shadow-md gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Link to="/" className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors flex items-center justify-center text-slate-300 hover:text-white" title="Volver al inicio">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </Link>
          <h1 className="text-xl md:text-2xl font-bold font-heading text-[#FF8C00]">Monitor de Cocina</h1>
        </div>
        <div className="flex gap-4 md:gap-6 w-full md:w-auto justify-between md:justify-end overflow-x-auto whitespace-nowrap text-sm">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-green-500"></span>
            <span className="text-sm">En tiempo (&lt;8m)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-orange-500"></span>
            <span className="text-sm">Atención (&gt;8m)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-sm">Retrasado (&gt;15m)</span>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-6 overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row gap-6">
        {/* Column: Pedidos Entrantes / En Preparación */}
        <section className="flex-[3] flex flex-col bg-gray-200/50 rounded-2xl p-4 min-h-[400px]">
          <h2 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2 text-slate-700">
            <Flame className="text-[#FF8C00]" /> 
            Pedidos Activos ({activeOrders.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:overflow-y-auto pr-0 lg:pr-2 content-start">
            {activeOrders.sort((a, b) => a.creado_at - b.creado_at).map(order => (
              <OrderCard key={order.id} order={order} updateOrderStatus={updateOrderStatus} now={now} />
            ))}
            {activeOrders.length === 0 && (
              <div className="col-span-full h-64 flex flex-col items-center justify-center text-gray-400">
                <ChefHat size={48} className="mb-4 opacity-50" />
                <p className="text-lg">No hay pedidos pendientes. ¡Buen trabajo!</p>
              </div>
            )}
          </div>
        </section>

        {/* Column: Pedidos Listos (Para recoger/entregar por camareros) */}
        <section className="flex-[1] bg-white rounded-2xl p-4 shadow-sm border border-gray-200 flex flex-col min-h-[300px]">
          <h2 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2 text-green-600">
            <CheckSquare /> 
            Listos para servir ({readyOrders.length})
          </h2>
          <div className="flex-1 lg:overflow-y-auto space-y-3 pr-0 lg:pr-2">
            {readyOrders.sort((a, b) => (b.finalizado_at || 0) - (a.finalizado_at || 0)).map(order => (
              <div key={order.id} className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-lg text-green-800">Mesa {order.mesa_id}</span>
                  <button 
                    onClick={() => updateOrderStatus(order.id, 'entregado')}
                    className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded hover:bg-green-300 font-bold"
                  >
                    Marcar Entregado
                  </button>
                </div>
                <div className="text-sm text-green-700">
                  {order.items.reduce((acc, curr) => acc + curr.cantidad, 0)} artículos
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

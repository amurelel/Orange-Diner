import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Flame, Info, Plus, Minus, X, Bell, Clock, ChevronRight, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Product } from '../data/menu';
import { useMenuStore } from '../store/menuStore';
import { useCartStore } from '../store/cartStore';
import { useOrdersStore, Order } from '../store/ordersStore';

const OrderStatusBadge = ({ status }: { status: Order['estado'] }) => {
  const statusConfig = {
    enviado: { color: 'bg-blue-100 text-blue-700', text: 'Enviado a cocina' },
    aceptado: { color: 'bg-yellow-100 text-yellow-700', text: 'Aceptado' },
    preparando: { color: 'bg-[#e8ece7] text-[#5b6a5a]', text: 'En preparación' },
    listo: { color: 'bg-green-100 text-green-700', text: 'Listo para servir' },
    entregado: { color: 'bg-gray-100 text-gray-700', text: 'Entregado' },
  };
  const config = statusConfig[status];
  return (
    <span className={`px-3 py-1 rounded-lg text-xs font-bold ${config.color}`}>
      {config.text}
    </span>
  );
};

export default function TabletApp() {
  const { id: tableId } = useParams();
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  
  const menuData = useMenuStore(state => state.menu);
  const { items, addItem, removeItem, updateQuantity, clearCart, getTotal } = useCartStore();
  const { addOrder, getOrdersByMesa } = useOrdersStore();

  const allOrders = useOrdersStore(state => state.orders);
  const activeOrders = useMemo(() => {
    return allOrders.filter(o => o.mesa_id === tableId && o.estado !== 'entregado');
  }, [allOrders, tableId]);

  const categories = useMemo(() => {
    return Array.from(new Set(menuData.map(p => p.categoria)));
  }, [menuData]);

  // Set initial category
  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0]);
    }
  }, [categories, activeCategory]);

  const scrollToCategory = (category: string) => {
    setActiveCategory(category);
    const element = document.getElementById(`category-${category}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleProductTap = (product: Product) => {
    if (!product.disponible) return;
    setSelectedProduct(product);
    setQuantity(1);
    setNotes('');
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    if (product.disponible) {
      addItem(product, 1, '');
    }
  };

  const handleAddToCart = () => {
    if (selectedProduct) {
      addItem(selectedProduct, quantity, notes);
      setSelectedProduct(null);
    }
  };

  const handleConfirmOrder = () => {
    if (items.length > 0) {
      addOrder(tableId || 'desconocida', items, getTotal());
      clearCart();
      setIsCartOpen(false);
      setIsTrackingOpen(true);
    }
  };

  const total = getTotal();

  return (
    <div className="flex flex-col md:flex-row bg-[#f4f1ea] min-h-screen font-sans text-[#2D3436]">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#faf8f4] border-b md:border-r border-[#ebe6db] shadow-sm flex flex-col md:h-screen sticky top-0 z-20">
        <div className="p-4 md:p-6 pb-2 flex justify-between items-center md:block">
          <div>
            <Link to="/" className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-[#5b6a5a] hover:text-[#4a5a49] bg-[#e8ece7] px-3 py-1.5 rounded-lg mb-4 transition-colors">
              <ArrowLeft size={16} /> Volver al Inicio
            </Link>
            <h1 className="text-xl md:text-2xl font-bold font-heading text-[#c5a55a] tracking-wide">VentdeSal</h1>
            <p className="text-xs md:text-sm opacity-60">Mesa {tableId}</p>
          </div>
          <Link to="/" className="md:hidden flex items-center justify-center p-2 bg-[#e8ece7] text-[#5b6a5a] rounded-lg">
            <ArrowLeft size={20} />
          </Link>
        </div>
        
        <nav className="flex-1 overflow-x-auto md:overflow-y-auto py-2 md:py-4 px-3 flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 whitespace-nowrap hide-scrollbar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => scrollToCategory(category)}
              className={`text-left px-4 py-2 md:py-3 rounded-lg font-medium transition-colors md:w-full flex-shrink-0 ${
                activeCategory === category 
                  ? 'bg-[#5b6a5a] text-white shadow-md' 
                  : 'hover:bg-[#e8ece7] text-slate-600 bg-gray-50 md:bg-transparent'
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
        
        <div className="p-3 md:p-4 border-t border-[#ebe6db] flex md:flex-col gap-2 md:gap-3">
          {activeOrders.length > 0 && (
            <button 
              onClick={() => setIsTrackingOpen(true)}
              className="flex-1 md:w-full flex items-center justify-between md:justify-between gap-2 py-2 md:py-3 px-3 md:px-4 bg-[#e8ece7] text-[#5b6a5a] font-medium rounded-lg hover:bg-[#d8ddd7] transition-colors border border-[#d0d5cf] text-sm md:text-base"
            >
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>Mis Pedidos ({activeOrders.length})</span>
              </div>
              <ChevronRight size={18} />
            </button>
          )}

          <button className="flex-1 md:w-full flex items-center justify-center gap-2 py-2 md:py-3 px-3 md:px-4 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors text-sm md:text-base">
            <Bell size={20} className="md:inline hidden" />
            <Bell size={18} className="md:hidden inline" />
            <span>Camarero</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:h-screen md:overflow-y-auto pb-32 scroll-smooth">
        <header className="sticky top-[130px] md:top-0 bg-[#f4f1ea]/90 backdrop-blur-md z-10 p-4 md:p-6 flex justify-between items-center shadow-sm">
          <h2 className="text-xl md:text-2xl font-heading font-bold">{activeCategory || 'Menú'}</h2>
        </header>

        <div className="px-6 py-4 space-y-12">
          {categories.map((category) => (
            <section key={category} id={`category-${category}`} className="scroll-mt-24">
              <h3 className="text-2xl font-heading font-semibold mb-6 border-b border-[#ebe6db] pb-2 flex items-center gap-2">
                {category}
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-6 gap-4">
                {menuData.filter(p => p.categoria === category).map(product => (
                  <div 
                    key={product.id} 
                    onClick={() => handleProductTap(product)}
                    className={`bg-[#faf8f4] rounded-xl overflow-hidden shadow-sm transition-all focus:outline-none flex h-40 ${
                      product.disponible 
                        ? 'hover:shadow-md cursor-pointer border border-transparent hover:border-[#5b6a5a]/30' 
                        : 'opacity-50 grayscale cursor-not-allowed border border-gray-200'
                    }`}
                  >
                    <div className="w-1/3 min-w-[120px] bg-gray-100 relative">
                      <img 
                        src={product.imagen_url} 
                        alt={product.nombre}
                        className="w-full h-full object-cover"
                      />
                      {!product.disponible && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <span className="text-white font-bold text-sm bg-red-500 px-2 py-1 rounded">Agotado</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 p-4 flex flex-col justify-between relative">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-semibold font-heading text-lg leading-tight line-clamp-2 pr-6">
                            {product.nombre}
                          </h4>
                        </div>
                        <p className="text-sm opacity-60 mt-1 line-clamp-2">
                          {product.ingredientes || product.descripcion}
                        </p>
                      </div>
                      
                      <div className="flex items-end justify-between mt-2">
                        <span className="font-bold text-lg">€{product.precio.toFixed(2)}</span>
                        {product.alergenos.length > 0 && (
                          <div className="flex gap-1">
                            <span className="w-2 h-2 rounded-full bg-[#c5a55a]" title={product.alergenos.join(', ')}></span>
                          </div>
                        )}
                      </div>

                      {/* Quick Add Button */}
                      {product.disponible && (
                        <button 
                          onClick={(e) => handleQuickAdd(e, product)}
                          className="absolute bottom-2 right-2 w-10 h-10 rounded-lg bg-[#e8ece7] text-[#5b6a5a] flex items-center justify-center hover:bg-[#5b6a5a] hover:text-white transition-colors"
                          aria-label="Añadir rápido"
                        >
                          <Plus size={20} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* Floating Bottom Bar (Cart Summary) */}
      {items.length > 0 && !isCartOpen && (
        <div className="fixed bottom-6 right-4 left-4 md:right-6 md:left-72 z-20 flex justify-center">
          <div 
            onClick={() => setIsCartOpen(true)}
            className="bg-[#5b6a5a] text-white px-5 py-3 md:px-6 md:py-4 rounded-xl shadow-2xl flex items-center gap-4 md:gap-6 w-full max-w-lg cursor-pointer hover:bg-[#4a5a49] transition-colors transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="relative">
              <ShoppingCart size={24} />
              <span className="absolute -top-2 -right-2 bg-[#c5a55a] text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {items.reduce((acc, curr) => acc + curr.cantidad, 0)}
              </span>
            </div>
            <div className="flex-1 flex items-center justify-between font-medium">
              <span>Ver Pedido</span>
              <span className="text-lg font-bold">€{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#f4f1ea] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 bg-[#faf8f4] border-b border-[#ebe6db] flex items-center justify-between">
              <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
                <ShoppingCart size={24} className="text-[#5b6a5a]" />
                Tu Pedido
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
                  <ShoppingCart size={48} className="opacity-50" />
                  <p>Tu pedido está vacío</p>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="bg-[#faf8f4] p-4 rounded-xl shadow-sm border border-[#ebe6db]">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.product.imagen_url} alt={item.product.nombre} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold font-heading leading-tight">{item.product.nombre}</h4>
                          <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500">
                            <X size={16} />
                          </button>
                        </div>
                        <div className="text-[#5b6a5a] font-bold mt-1">€{(item.product.precio * item.cantidad).toFixed(2)}</div>
                        {item.notas && <p className="text-xs text-gray-500 mt-1 italic">"{item.notas}"</p>}
                        
                        <div className="flex items-center gap-3 mt-3">
                          <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-lg px-1 py-1">
                            <button 
                              onClick={() => item.cantidad > 1 ? updateQuantity(item.id, item.cantidad - 1) : removeItem(item.id)}
                              className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm text-gray-600 hover:text-[#5b6a5a]"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-4 text-center font-bold text-sm">{item.cantidad}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm text-gray-600 hover:text-[#5b6a5a]"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-[#faf8f4] border-t border-[#ebe6db] shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
                <div className="flex justify-between items-end mb-6">
                  <span className="text-gray-500 font-medium">Total</span>
                  <span className="text-3xl font-bold font-heading text-[#2D3436]">€{total.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleConfirmOrder}
                  className="w-full py-4 rounded-xl bg-[#5b6a5a] text-white font-bold text-lg hover:bg-[#4a5a49] transition-colors shadow-lg shadow-[#5b6a5a]/20"
                >
                  Enviar a Cocina
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tracking Modal */}
      {isTrackingOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl bg-[#f4f1ea] rounded-2xl shadow-2xl flex flex-col h-[85vh] animate-in zoom-in-95 duration-300">
            <div className="p-6 bg-[#faf8f4] border-b border-[#ebe6db] flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
                <Clock size={24} className="text-[#5b6a5a]" />
                Seguimiento de Pedidos
              </h2>
              <button 
                onClick={() => setIsTrackingOpen(false)}
                className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeOrders.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 gap-4">
                  <CheckCircle2 size={64} className="text-green-500 opacity-50" />
                  <p className="text-lg font-medium">No tienes pedidos activos</p>
                  <button 
                    onClick={() => setIsTrackingOpen(false)}
                    className="px-6 py-2 bg-[#e8ece7] text-[#5b6a5a] font-medium rounded-lg mt-2 hover:bg-[#d8ddd7]"
                  >
                    Volver al Menú
                  </button>
                </div>
              ) : (
                activeOrders.map((order, index) => (
                  <div key={order.id} className="bg-[#faf8f4] p-6 rounded-xl shadow-sm border border-[#ebe6db] animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                      <div>
                        <span className="text-sm text-gray-500 font-medium">Pedido #{order.id.toUpperCase()}</span>
                        <div className="font-bold text-lg mt-1 font-heading">Total: €{order.total.toFixed(2)}</div>
                      </div>
                      <OrderStatusBadge status={order.estado} />
                    </div>
                    
                    <div className="space-y-3">
                      {order.items.map(item => (
                        <div key={item.id} className="flex justify-between items-center text-sm">
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 bg-[#e8ece7] text-[#5b6a5a] rounded-md flex items-center justify-center font-bold text-xs">
                              {item.cantidad}x
                            </span>
                            <span className="font-medium text-gray-800">{item.product.nombre}</span>
                          </div>
                          <span className="text-gray-500">€{(item.product.precio * item.cantidad).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Progress Bar visualization */}
                    <div className="mt-8">
                      <div className="h-2 bg-gray-100 rounded-full flex overflow-hidden">
                        <div className={`h-full transition-all duration-1000 ${order.estado !== 'enviado' ? 'bg-[#5b6a5a] w-1/3' : 'bg-transparent w-0'}`} />
                        <div className={`h-full transition-all duration-1000 ${['preparando', 'listo', 'entregado'].includes(order.estado) ? 'bg-[#5b6a5a] w-1/3' : 'bg-transparent w-0'}`} />
                        <div className={`h-full transition-all duration-1000 ${['listo', 'entregado'].includes(order.estado) ? 'bg-green-500 w-1/3' : 'bg-transparent w-0'}`} />
                      </div>
                      <div className="flex justify-between text-xs font-medium text-gray-400 mt-2">
                        <span className={order.estado === 'enviado' ? 'text-[#5b6a5a]' : ''}>Enviado</span>
                        <span className={order.estado === 'preparando' ? 'text-[#5b6a5a]' : ''}>En cocina</span>
                        <span className={order.estado === 'listo' ? 'text-green-500' : ''}>Listo</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {activeOrders.length > 0 && (
              <div className="p-4 bg-[#faf8f4] border-t border-[#ebe6db] rounded-b-2xl text-center">
                <p className="text-sm text-gray-500">Los tiempos de espera pueden variar según el volumen de trabajo en cocina.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-[#faf8f4] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            <div className="relative h-64 bg-gray-100 flex-shrink-0">
              <img 
                src={selectedProduct.imagen_url} 
                alt={selectedProduct.nombre} 
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/50 backdrop-blur-md rounded-lg flex items-center justify-center text-gray-800 hover:bg-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-8 flex-1 overflow-y-auto">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-3xl font-bold font-heading">{selectedProduct.nombre}</h2>
                <span className="text-2xl font-bold text-[#5b6a5a]">€{selectedProduct.precio.toFixed(2)}</span>
              </div>
              
              <p className="text-gray-600 text-lg mb-6">{selectedProduct.descripcion}</p>
              
              {selectedProduct.ingredientes && (
                <div className="mb-6 p-4 bg-[#e8ece7] rounded-xl">
                  <h4 className="font-semibold flex items-center gap-2 mb-2">
                    <Info size={18} className="text-[#5b6a5a]"/> Ingredientes
                  </h4>
                  <p className="text-gray-700">{selectedProduct.ingredientes}</p>
                </div>
              )}

              {selectedProduct.alergenos.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold mb-2">Alérgenos</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.alergenos.map(al => (
                      <span key={al} className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100">
                        {al}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-8">
                <h4 className="font-semibold mb-2">Notas para cocina</h4>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Sin cebolla, extra picante..."
                  className="w-full border border-[#ebe6db] rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#5b6a5a]/50 resize-none h-24 bg-white"
                />
              </div>
            </div>

            <div className="p-6 border-t border-[#ebe6db] flex items-center gap-6 bg-[#f4f1ea] flex-shrink-0">
              <div className="flex items-center gap-4 bg-white border border-[#ebe6db] rounded-lg px-2 py-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600"
                >
                  <Minus size={20} />
                </button>
                <span className="w-8 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600"
                >
                  <Plus size={20} />
                </button>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-[#5b6a5a] text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-[#4a5a49] transition-colors shadow-lg hover:shadow-[#5b6a5a]/30 text-center"
              >
                Añadir al pedido por €{(selectedProduct.precio * quantity).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

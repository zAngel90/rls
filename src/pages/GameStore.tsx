import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Filter, ChevronRight, Star, Zap, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';

// Datos de ejemplo (simulando una API)
const gamesList = [
  { id: 'blox-fruits', name: 'Blox Fruits', image: 'https://images.unsplash.com/photo-1614145121029-83a9f7b68bf4?q=80&w=100&auto=format&fit=crop' },
  { id: 'rivals', name: 'Rivals', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=100&auto=format&fit=crop' },
  { id: 'jujutsu', name: 'Jujutsu Shenanigans', image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=100&auto=format&fit=crop' },
  { id: 'adopt-me', name: 'Adopt Me!', image: 'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=100&auto=format&fit=crop' },
  { id: 'ps99', name: 'Pet Simulator 99', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=100&auto=format&fit=crop' },
];

const products = [
  { id: 1, name: '+1 Almacenamiento', type: 'Pases', price: 10800, image: 'https://placehold.co/200x200/2a2a2a/FFD700?text=+1', rarity: 'Legendary' },
  { id: 2, name: '2x Dinero', type: 'Pases', price: 12150, image: 'https://placehold.co/200x200/2a2a2a/FFD700?text=2x$', rarity: 'Rare' },
  { id: 3, name: '2x Drops', type: 'Pases', price: 9450, image: 'https://placehold.co/200x200/2a2a2a/FFD700?text=2xDrops', rarity: 'Rare' },
  { id: 4, name: '2x Maestría', type: 'Pases', price: 12150, image: 'https://placehold.co/200x200/2a2a2a/FFD700?text=2xMastery', rarity: 'Rare' },
  { id: 5, name: 'Blizzard', type: 'Frutas Permanentes', price: 60750, image: 'https://placehold.co/200x200/2a2a2a/A5F2F3?text=Blizzard', rarity: 'Legendary' },
  { id: 6, name: 'Buddha', type: 'Frutas Permanentes', price: 44550, image: 'https://placehold.co/200x200/2a2a2a/FDB931?text=Buddha', rarity: 'Mythical' },
  { id: 7, name: 'Control Perma', type: 'Frutas Permanentes', price: 85000, image: 'https://placehold.co/200x200/2a2a2a/FF69B4?text=Control', rarity: 'Mythical' },
  { id: 8, name: 'Kitsune', type: 'Frutas Permanentes', price: 120000, image: 'https://placehold.co/200x200/2a2a2a/00BFFF?text=Kitsune', rarity: 'Ancient' },
];

const categories = ['Todo', 'Pases', 'Frutas Permanentes', 'Frutas Físicas', 'Cuentas'];

export default function GameStore() {
  const { gameId } = useParams();
  const [activeCategory, setActiveCategory] = useState('Todo');
  const [cart, setCart] = useState<{id: number, qty: number}[]>([]);

  const [isCartAnimating, setIsCartAnimating] = useState(false);

  // Simular juego actual
  const currentGame = gamesList.find(g => g.id === gameId) || gamesList[0];

  const addToCart = (id: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id, qty: 1 }];
    });
    
    // Activar animación del carrito
    setIsCartAnimating(true);
    setTimeout(() => setIsCartAnimating(false), 300);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const filteredProducts = activeCategory === 'Todo' 
    ? products 
    : products.filter(p => p.type === activeCategory);

  return (
    <div className="min-h-screen bg-[#09090B] pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Izquierdo: Lista de Juegos */}
        <div className="hidden lg:block lg:col-span-2 space-y-4 sticky top-24 h-fit">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-zinc-400 font-bold uppercase text-xs tracking-wider">Juegos</h3>
          </div>
          
          <div className="bg-[#111318] rounded-2xl border border-white/5 overflow-hidden p-2 space-y-1">
            {/* Buscador Mini */}
            <div className="relative mb-2 px-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Buscar..." 
                className="w-full bg-zinc-900/50 rounded-lg py-2 pl-8 pr-2 text-xs text-white border border-transparent focus:border-brand-yellow/30 outline-none"
              />
            </div>

            {gamesList.map(game => {
              const isActive = game.id === currentGame.id;
              return (
                <Link 
                  key={game.id} 
                  to={`/catalogo/${game.id}`}
                  className={`flex items-center gap-3 p-2 rounded-xl transition-all group ${
                    isActive 
                      ? 'bg-brand-yellow text-black shadow-lg shadow-brand-yellow/20' 
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <img src={game.image} alt={game.name} className={`w-8 h-8 rounded-lg object-cover ${isActive ? '' : 'grayscale group-hover:grayscale-0'}`} />
                  <span className="text-sm font-bold truncate">{game.name}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-black animate-pulse" />}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Panel Central: Productos */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Header del Juego */}
          <div className="relative rounded-3xl overflow-hidden bg-[#111318] border border-white/5 p-8 flex items-center justify-between">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-yellow/5 to-transparent pointer-events-none" />
            <div className="relative z-10 flex items-center gap-6">
              <img src={currentGame.image} alt={currentGame.name} className="w-20 h-20 rounded-2xl object-cover shadow-2xl border-2 border-brand-yellow/20" />
              <div>
                <h1 className="text-3xl font-black text-white uppercase tracking-tight mb-1">{currentGame.name}</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-brand-yellow bg-brand-yellow/10 px-2 py-1 rounded-md border border-brand-yellow/20">
                    49 Items Disponibles
                  </span>
                  <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-md border border-green-400/20 flex items-center gap-1">
                    <Zap size={10} fill="currentColor" /> Entrega Inmediata
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Filtros / Categorías */}
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold uppercase tracking-wide whitespace-nowrap transition-all border ${
                  activeCategory === cat
                    ? 'bg-white text-black border-white shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]'
                    : 'bg-[#111318] text-zinc-500 border-white/5 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid de Productos */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5 }}
                className="group bg-[#111318] rounded-2xl border border-white/5 overflow-hidden hover:border-brand-yellow/30 transition-all shadow-lg hover:shadow-brand-yellow/5"
              >
                <div className="relative aspect-square p-6 flex items-center justify-center bg-gradient-to-b from-white/5 to-transparent">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 right-3">
                    <motion.button 
                      whileTap={{ scale: 0.8 }}
                      whileHover={{ scale: 1.1 }}
                      onClick={() => addToCart(product.id)}
                      className="w-8 h-8 rounded-full bg-brand-yellow text-black flex items-center justify-center shadow-lg active:scale-95 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300 z-10"
                    >
                      <Plus size={16} strokeWidth={3} />
                    </motion.button>
                  </div>
                </div>
                
                <div className="p-4 border-t border-white/5 bg-[#0A0C10]">
                  <p className="text-xs font-bold text-zinc-500 uppercase mb-1">{product.type}</p>
                  <h3 className="text-white font-black text-sm uppercase tracking-tight mb-3 line-clamp-1">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-brand-yellow font-black text-lg">
                      ${product.price.toLocaleString()} <span className="text-[10px] text-zinc-500 font-bold">COP</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar Derecho: Carrito Mini */}
        <div className="hidden lg:block lg:col-span-3 space-y-6 sticky top-24 h-fit">
          <motion.div 
            animate={isCartAnimating ? { scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] } : {}}
            transition={{ duration: 0.3 }}
            className="bg-[#111318] rounded-3xl border border-white/5 p-6 shadow-2xl relative"
          >
            {/* Efecto de brillo al actualizar */}
            <AnimatePresence>
              {isCartAnimating && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1.2 }}
                  exit={{ opacity: 0 }}
                  className="absolute -top-2 -right-2 w-full h-full border-2 border-brand-yellow/50 rounded-3xl pointer-events-none"
                />
              )}
            </AnimatePresence>

            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-black uppercase text-lg flex items-center gap-2">
                <ShoppingCart size={20} className={`text-brand-yellow ${isCartAnimating ? 'scale-110' : ''} transition-transform`} /> 
                Tu Carrito
              </h3>
              <motion.span 
                key={cart.reduce((acc, item) => acc + item.qty, 0)}
                initial={{ scale: 1.5, color: '#FFD700' }}
                animate={{ scale: 1, color: '#71717a' }}
                className="text-xs font-bold"
              >
                {cart.reduce((acc, item) => acc + item.qty, 0)} items
              </motion.span>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-zinc-800 rounded-2xl bg-zinc-900/20">
                <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart size={24} className="text-zinc-600" />
                </div>
                <p className="text-zinc-400 font-bold text-sm mb-1">Tu carrito está vacío</p>
                <p className="text-zinc-600 text-xs">Agrega productos para comenzar</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {cart.map(item => {
                    const product = products.find(p => p.id === item.id);
                    if (!product) return null;
                    return (
                      <div key={item.id} className="flex items-center gap-3 bg-zinc-900/50 p-3 rounded-xl border border-white/5">
                        <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg bg-zinc-800 object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-bold text-xs truncate uppercase">{product.name}</p>
                          <p className="text-brand-yellow text-xs font-black">${product.price.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-zinc-400">x{item.qty}</span>
                          <button onClick={() => removeFromCart(item.id)} className="text-zinc-600 hover:text-red-500 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400 font-medium">Subtotal</span>
                    <span className="text-white font-bold">
                      ${cart.reduce((acc, item) => acc + (products.find(p => p.id === item.id)?.price || 0) * item.qty, 0).toLocaleString()} COP
                    </span>
                  </div>
                  <button className="w-full bg-brand-yellow text-black font-black uppercase py-3.5 rounded-xl hover:bg-[#FDB931] transition-all shadow-lg hover:shadow-brand-yellow/20 active:scale-95 flex items-center justify-center gap-2">
                    Pagar Ahora <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
          
          {/* Banner Promo Lateral */}
          <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-3xl border border-white/10 p-6 relative overflow-hidden group cursor-pointer">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
             <div className="relative z-10">
               <span className="bg-white/10 text-white text-[10px] font-black uppercase px-2 py-1 rounded-md mb-3 inline-block">Novedad</span>
               <h3 className="text-xl font-black text-white uppercase leading-tight mb-2">Servicio de Piloto</h3>
               <p className="text-xs text-zinc-300 mb-4">¿No tienes tiempo para farmear? Nosotros lo hacemos por ti.</p>
               <span className="text-brand-yellow font-bold text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                 Ver detalles <ArrowRight size={12} />
               </span>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}

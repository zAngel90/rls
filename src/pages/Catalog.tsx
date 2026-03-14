import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Gamepad2, ArrowRight, Zap, ShieldCheck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const games = [
  { id: 'blox-fruits', name: 'Blox Fruits', image: 'https://images.unsplash.com/photo-1614145121029-83a9f7b68bf4?q=80&w=600&auto=format&fit=crop', items: 'Frutas, Gamepass' },
  { id: 'mm2', name: 'Murder Mystery 2', image: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?q=80&w=600&auto=format&fit=crop', items: 'Godlys, Ancients' },
  { id: 'adopt-me', name: 'Adopt Me!', image: 'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=600&auto=format&fit=crop', items: 'Pets Legendarios' },
  { id: 'ps99', name: 'Pet Simulator 99', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=600&auto=format&fit=crop', items: 'Gemas, Huges' },
  { id: 'rivals', name: 'Rivals', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop', items: 'Skins, Monedas' },
  { id: 'jujutsu', name: 'Jujutsu Shenanigans', image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop', items: 'Pases, Skills' },
];

export default function Catalog() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = games.filter(game => 
    game.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#09090B] pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto space-y-12">
        
        {/* Banner Robux Destacado */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full rounded-[2.5rem] overflow-hidden bg-gradient-to-r from-brand-yellow via-[#FDB931] to-brand-yellow p-8 md:p-12 shadow-[0_0_50px_-10px_rgba(255,215,0,0.3)]"
        >
          {/* Patrón de fondo */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-black/20 to-transparent pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-6 max-w-2xl">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/10 text-black/80 text-xs font-black uppercase tracking-wider mb-3 border border-black/10">
                  <Star size={14} fill="currentColor" /> Oferta Principal
                </span>
                <h1 className="text-4xl md:text-6xl font-black text-black uppercase tracking-tight leading-none mb-2">
                  Robux Premium
                </h1>
                <p className="text-black/80 text-lg md:text-xl font-medium max-w-lg leading-relaxed">
                  Recarga saldo al instante con la mejor tasa del mercado. 
                  Sin esperas, 100% seguro.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Zap, text: "Entrega Flash" },
                  { icon: ShieldCheck, text: "Garantía Total" },
                  { icon: Star, text: "+50k Ventas" }
                ].map((tag, i) => (
                  <div key={i} className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-black font-bold text-xs uppercase">
                    <tag.icon size={14} /> {tag.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 bg-black/20 backdrop-blur-sm p-6 rounded-3xl border border-black/5 shadow-xl transform rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="text-center">
                <p className="text-black/60 text-xs font-black uppercase tracking-widest mb-1">Desde</p>
                <p className="text-3xl font-black text-black">$27.000 COP <span className="text-base font-bold text-black/60">/ 1k</span></p>
              </div>
              <Link 
                to="/comprar-robux"
                className="w-full bg-black text-brand-yellow hover:bg-zinc-900 font-black text-lg py-4 px-8 rounded-2xl flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-2xl"
              >
                COMPRAR AHORA <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Sección de Búsqueda y Título */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-yellow">
                  <Gamepad2 size={24} />
                </div>
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">Items In-Game</h2>
              </div>
              <p className="text-zinc-400 font-medium ml-1">Encuentra pases, skins y monedas para tus juegos favoritos.</p>
            </div>

            {/* Barra de Búsqueda */}
            <div className="relative w-full md:w-96 group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-zinc-500 group-focus-within:text-brand-yellow transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Buscar un juego..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-12 pr-4 py-4 bg-[#111318] border border-white/10 rounded-2xl text-white placeholder-zinc-500 focus:ring-2 focus:ring-brand-yellow/50 focus:border-brand-yellow/50 transition-all outline-none font-bold text-sm"
              />
            </div>
          </div>
        </div>

        {/* Grid de Juegos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Tarjeta para "Otro juego" (Placeholder de búsqueda) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group relative aspect-[4/5] bg-[#111318] border-2 border-dashed border-zinc-800 hover:border-brand-yellow/50 rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-zinc-900/50"
          >
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Search size={24} className="text-zinc-500 group-hover:text-brand-yellow" />
            </div>
            <h3 className="text-zinc-400 font-bold uppercase text-sm group-hover:text-white transition-colors">Solicitar Juego</h3>
            <p className="text-zinc-600 text-xs mt-1">¿No encuentras lo que buscas?</p>
          </motion.div>

          {/* Lista de Juegos Filtrados */}
          {filteredGames.map((game, idx) => (
            <Link to={`/catalogo/${game.id}`} key={game.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group relative aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-brand-yellow/10 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Imagen de Fondo */}
                <div className="absolute inset-0">
                  <img 
                    src={game.image} 
                    alt={game.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                </div>

                {/* Contenido */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-1 leading-none">
                      {game.name}
                    </h3>
                    <p className="text-brand-yellow text-xs font-bold uppercase tracking-wider mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                      {game.items}
                    </p>
                    
                    <div className="flex items-center gap-2 text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      <span>Ver Items</span>
                      <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                        <ArrowRight size={12} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}

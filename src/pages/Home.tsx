import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Zap, Clock, Star, ArrowRight, Gamepad2 } from 'lucide-react';
import ItemCard from '../components/ItemCard';

const trendingItems = [
  { name: 'Gingerscope', price: '$777.244 COP', image: 'https://placehold.co/400x400/transparent/FFD700?text=Gun', rarity: 'Ancient' as const, stock: 1, year: '2023' },
  { name: 'Evergun', price: '$185.058 COP', image: 'https://placehold.co/400x400/transparent/FFD700?text=Gun2', rarity: 'Godly' as const, stock: 1, year: '2023' },
  { name: 'Kitsune', price: '$25.000 COP', image: 'https://placehold.co/400x400/transparent/FFD700?text=Fruit', rarity: 'Legendary' as const, stock: 5, year: '2024' },
  { name: 'Shadow Dragon', price: '$145.000 COP', image: 'https://placehold.co/400x400/transparent/FFD700?text=Pet', rarity: 'Unique' as const, stock: 2, year: '2022' },
];

const popularGames = [
  { id: 'mm2', name: 'Murder Mystery 2', players: '124K Activos', image: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?q=80&w=600&auto=format&fit=crop' },
  { id: 'blox-fruits', name: 'Blox Fruits', players: '450K Activos', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop' },
  { id: 'adopt-me', name: 'Adopt Me!', players: '200K Activos', image: 'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=600&auto=format&fit=crop' },
  { id: 'ps99', name: 'Pet Simulator 99', players: '85K Activos', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=600&auto=format&fit=crop' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white overflow-hidden">
      
      {/* Hero Section Amplio */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#09090B]">
        
        {/* Background Image with Fade Effect */}
        <div className="absolute inset-0 w-full h-full">
          {/* Imagen de fondo */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: "url('https://i.postimg.cc/6p47Swd2/1ebb066e6ffe1e6fd20c5850795efc65526552991f494193.avif')" }}
          />
          {/* Capa de degradado para difuminar hacia abajo */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-[#09090B]/60 to-[#09090B]" />
          {/* Capa radial para oscurecer bordes y resaltar centro */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/80" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-yellow/5 border border-brand-yellow/20 text-brand-yellow text-sm font-bold uppercase tracking-wider mb-8 backdrop-blur-sm shadow-[0_0_20px_-5px_rgba(255,215,0,0.1)]">
              <Star size={14} fill="currentColor" /> 
              <span>La tienda #1 de Latinoamérica</span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black text-white mb-6 leading-[1.1] tracking-tight uppercase">
              DOMINA TUS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FFF5C3] to-[#FFD700]">
                JUEGOS FAVORITOS
              </span>
            </h1>
            
            <p className="text-zinc-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
              Consigue Robux, Items Exclusivos y Cuentas Premium con entrega inmediata y seguridad garantizada.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link 
                to="/comprar-robux" 
                className="w-full sm:w-auto px-8 py-4 bg-brand-yellow text-black font-black text-lg rounded-xl hover:bg-brand-yellowHover transition-all hover:scale-105 hover:shadow-[0_0_30px_-5px_rgba(255,215,0,0.4)] flex items-center justify-center gap-2"
              >
                Comprar Robux <ArrowRight size={20} />
              </Link>
              
              <Link 
                to="/catalogo" 
                className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white font-bold text-lg rounded-xl border border-white/10 hover:bg-white/10 transition-all hover:scale-105 backdrop-blur-md flex items-center justify-center gap-2"
              >
                Ver Catálogo
              </Link>
            </div>
          </motion.div>

          {/* Stats Flotantes */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10"
          >
             {[
               { label: "Clientes Felices", value: "+10K" },
               { label: "Transacciones", value: "+50K" },
               { label: "Soporte", value: "24/7" },
               { label: "Entrega", value: "< 5min" }
             ].map((stat, idx) => (
               <div key={idx} className="flex flex-col items-center">
                 <span className="text-3xl font-black text-white mb-1">{stat.value}</span>
                 <span className="text-zinc-500 text-xs font-bold uppercase tracking-wider">{stat.label}</span>
               </div>
             ))}
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Popular Games Section */}
      <div className="mb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-white mb-1">Juegos Populares</h2>
            <p className="text-zinc-500 text-sm">Explora los catálogos más visitados</p>
          </div>
          <Link to="/catalogo" className="text-sm font-bold text-zinc-400 hover:text-white flex items-center gap-1 transition-colors">
            Ver todos <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularGames.map((game, idx) => (
            <Link 
              key={game.id} 
              to={`/catalogo/${game.id}`}
              className="group relative h-48 rounded-2xl overflow-hidden border border-white/5 block"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent z-10" />
              <img 
                src={game.image} 
                alt={game.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-5 z-20 w-full">
                <h3 className="text-xl font-bold text-white mb-1">{game.name}</h3>
                <p className="text-xs text-brand-yellow font-medium">{game.players}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Trending Items Section */}
      <div className="mb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-white mb-1">Novedades & Destacados</h2>
            <p className="text-zinc-500 text-sm">Los items más exclusivos recién llegados</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingItems.map((item, idx) => (
            <ItemCard key={idx} {...item} variant="add" />
          ))}
        </div>
      </div>

      {/* Bottom Promo */}
      <div className="rounded-3xl bg-[#111318] border border-white/5 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-brand-yellow/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-xl">
          <h2 className="text-3xl font-black text-white mb-4">¿Buscas algo específico?</h2>
          <p className="text-zinc-400 mb-6">
            Nuestro catálogo se actualiza diariamente. Si no encuentras lo que buscas, únete a nuestro servidor de Discord y haz tu pedido personalizado.
          </p>
          <button className="bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center gap-2">
            Únete a nuestro Discord
          </button>
        </div>

        <div className="relative z-10 hidden md:block">
          <div className="w-48 h-48 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <Gamepad2 size={64} className="text-zinc-700" />
          </div>
        </div>
      </div>

      </div>
    </div>
  );
}

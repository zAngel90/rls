import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Shirt, Search, Sparkles, Gem } from 'lucide-react';

export default function Items() {
  const [activeTab, setActiveTab] = useState<'ingame' | 'roblox'>('ingame');

  const items = {
    ingame: [
      { id: 1, game: "Adopt Me!", name: "Shadow Dragon", type: "Legendary Pet", price: "$45.00", color: "from-purple-500/20 to-transparent" },
      { id: 2, game: "MM2", name: "Chroma Fang", type: "Godly Weapon", price: "$12.50", color: "from-red-500/20 to-transparent" },
      { id: 3, game: "Blox Fruits", name: "Kitsune", type: "Mythical Fruit", price: "$25.00", color: "from-blue-500/20 to-transparent" },
      { id: 4, game: "PS99", name: "Titanic Cat", type: "Titanic Pet", price: "$150.00", color: "from-brand-yellow/20 to-transparent" },
    ],
    roblox: [
      { id: 5, game: "Roblox", name: "Classic Fedora", type: "Limited Hat", price: "$85.00", color: "from-zinc-500/20 to-transparent" },
      { id: 6, game: "Roblox", name: "Silver King", type: "Limited Hat", price: "$320.00", color: "from-slate-400/20 to-transparent" },
      { id: 7, game: "Roblox", name: "Prankster", type: "Limited Face", price: "$40.00", color: "from-emerald-500/20 to-transparent" },
      { id: 8, game: "Roblox", name: "Vampire", type: "Limited Face", price: "$110.00", color: "from-rose-500/20 to-transparent" },
    ]
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-5xl font-black mb-4">Black <span className="text-brand-yellow">Market</span></h1>
          <p className="text-zinc-400 text-lg">Activos digitales exclusivos para potenciar tu experiencia.</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
          <input 
            type="text" 
            placeholder="Buscar por nombre o juego..." 
            className="w-full bg-white/[0.03] border border-white/[0.1] rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-brand-yellow/50 focus:bg-white/[0.05] transition-all backdrop-blur-md"
          />
        </motion.div>
      </div>

      {/* Sleek Tabs */}
      <div className="flex p-1.5 glass-panel rounded-2xl w-full max-w-md mx-auto mb-16 relative">
        {['ingame', 'roblox'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`relative flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm z-10 transition-colors ${
              activeTab === tab ? 'text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-brand-yellow rounded-xl"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {tab === 'ingame' ? <Gamepad2 size={18} /> : <Shirt size={18} />}
              {tab === 'ingame' ? 'In-Game' : 'Roblox'}
            </span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {items[activeTab].map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="premium-card p-6 flex flex-col h-[380px]"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-20 pointer-events-none`} />
              
              <div className="h-40 w-full bg-black/50 rounded-2xl mb-6 flex items-center justify-center border border-white/5 relative overflow-hidden group">
                <Sparkles className="text-white/10 absolute w-32 h-32 group-hover:scale-150 group-hover:rotate-45 transition-transform duration-700" />
                <Gem size={48} className="text-white/80 relative z-10" />
              </div>
              
              <div className="flex-grow relative z-10">
                <span className="text-[10px] font-black text-brand-yellow uppercase tracking-widest mb-2 block bg-brand-yellow/10 w-fit px-2 py-1 rounded-md">
                  {item.game}
                </span>
                <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
                <p className="text-zinc-500 text-sm font-medium">{item.type}</p>
              </div>
              
              <div className="mt-4 flex items-center justify-between relative z-10">
                <span className="text-2xl font-black text-white">{item.price}</span>
                <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-brand-yellow hover:text-black font-bold transition-colors border border-white/10 hover:border-brand-yellow">
                  Comprar
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

import React from 'react';
import { Plus, ChevronRight } from 'lucide-react';

interface ItemCardProps {
  name: string;
  price: string;
  image: string;
  rarity: 'Ancient' | 'Godly' | 'Unique' | 'Legendary';
  stock: number;
  year?: string;
  variant?: 'add' | 'buy';
}

export default function ItemCard({ name, price, image, rarity, stock, year = "2024", variant = 'add' }: ItemCardProps) {
  const isOutOfStock = stock === 0;

  const rarityColors = {
    Ancient: 'text-rarity-ancient',
    Godly: 'text-brand-yellow',
    Unique: 'text-rarity-unique',
    Legendary: 'text-rarity-legendary'
  };

  return (
    <div className="marketplace-card group">
      {/* Image Section */}
      <div className="relative h-48 w-full bg-[#1A1D24]/50 p-6 flex items-center justify-center overflow-hidden">
        {/* Badges */}
        <div className="absolute top-3 right-3 z-10">
          <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
            isOutOfStock ? 'bg-zinc-800 text-zinc-500' : 'bg-green-500/10 text-green-400'
          }`}>
            {isOutOfStock ? 'Sin stock' : `${stock} uds`}
          </span>
        </div>
        
        <img 
          src={image} 
          alt={name}
          className={`w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 ${isOutOfStock ? 'opacity-50 grayscale' : 'drop-shadow-2xl'}`}
        />

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20">
            <span className="bg-orange-500 text-white text-xs font-black px-4 py-2 rounded-lg tracking-wider">
              SIN STOCK
            </span>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="p-4 flex flex-col flex-grow justify-between border-t border-white/5">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className={`text-[10px] font-black uppercase tracking-wider ${rarityColors[rarity]}`}>
              {rarity}
            </span>
            <span className="text-[10px] text-zinc-500 font-medium">{year}</span>
          </div>
          <h3 className="text-white font-bold text-sm mb-1 truncate">{name}</h3>
          <p className="text-xs text-zinc-500 mb-4">
            {isOutOfStock ? 'Sin stock' : `${stock} en stock`}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-lg">{price}</span>
          
          {variant === 'add' ? (
            <button 
              disabled={isOutOfStock}
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-brand-yellow hover:text-black hover:border-brand-yellow transition-all disabled:opacity-50 disabled:hover:bg-white/5 disabled:hover:text-white disabled:hover:border-white/10"
            >
              <Plus size={16} />
            </button>
          ) : (
            <button 
              disabled={isOutOfStock}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1 transition-colors disabled:opacity-50 disabled:hover:bg-blue-600"
            >
              COMPRAR <ChevronRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Hexagon, Twitter, Instagram, MessageCircle, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.05] bg-brand-dark overflow-hidden pt-20 pb-10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-brand-yellow/50 to-transparent" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-brand-yellow/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <Hexagon size={32} className="text-brand-yellow" fill="currentColor" />
              <span className="font-extrabold text-2xl tracking-tight text-white">
                rbx<span className="text-brand-yellow">latam</span>
              </span>
            </div>
            <p className="text-zinc-400 text-lg mb-8 max-w-md leading-relaxed">
              La boutique digital definitiva. Elevando tu estatus en el metaverso con entregas instantáneas y seguridad de grado militar.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-zinc-400 hover:text-brand-yellow hover:border-brand-yellow/50 hover:shadow-[0_0_15px_rgba(255,215,0,0.2)] transition-all duration-300 group">
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-bold text-white text-lg mb-6">Plataforma</h3>
            <ul className="space-y-4">
              {['Catálogo Premium', 'Comprar Robux', 'Items Exclusivos', 'Estado del Sistema'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-zinc-400 hover:text-brand-yellow transition-colors flex items-center gap-2 group">
                    {item}
                    <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-bold text-white text-lg mb-6">Soporte</h3>
            <ul className="space-y-4">
              {['Centro de Ayuda', 'Términos de Servicio', 'Privacidad', 'Contacto VIP'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-center justify-between text-zinc-500 text-sm font-medium">
          <p>© 2025 rbxlatam store. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Sistemas Operativos
          </p>
        </div>
      </div>
    </footer>
  );
}

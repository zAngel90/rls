import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, ChevronDown, Globe } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [currency, setCurrency] = useState('COP');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const currencies = [
    { code: 'COP', symbol: '$', name: 'Peso Colombiano' },
    { code: 'USD', symbol: '$', name: 'Dólar Estadounidense' },
    { code: 'MXN', symbol: '$', name: 'Peso Mexicano' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Inicio', path: '/' },
    { name: 'Catálogo', path: '/catalogo' },
    { name: 'Items', path: '/items' },
    { name: 'Comprar Robux', path: '/comprar-robux' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between relative bg-[#111318]/80">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group z-10">
            <img 
              src="https://i.postimg.cc/XJqqq7Hx/RLS-LOGO.png" 
              alt="RLS Logo" 
              className="h-10 w-auto object-contain group-hover:scale-105 transition-transform duration-300" 
            />
            <span className="font-extrabold text-xl uppercase tracking-tight text-white">
              RLS <span className="text-brand-yellow">STORE</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1 z-10">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-all duration-300 ${
                    isActive ? 'text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-brand-yellow rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3 z-10">
            {/* Currency Selector */}
            <div className="relative">
              <button 
                onClick={() => setCurrencyOpen(!currencyOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wide hover:bg-white/10 transition-colors"
              >
                <Globe size={14} className="text-zinc-400" />
                <span>{currency}</span>
                <ChevronDown size={14} className={`text-zinc-400 transition-transform ${currencyOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {currencyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-48 bg-[#111318] border border-white/10 rounded-2xl shadow-xl overflow-hidden p-1 z-50"
                  >
                    {currencies.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          setCurrency(c.code);
                          setCurrencyOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                          currency === c.code ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="text-xs font-black uppercase tracking-wide">{c.code}</span>
                          <span className="text-[10px] font-medium opacity-60">{c.name}</span>
                        </div>
                        {currency === c.code && <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors relative">
              <ShoppingCart size={18} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-yellow text-black text-[10px] font-bold rounded-full flex items-center justify-center">0</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-sm hover:bg-emerald-500/30 transition-colors">
              A
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden z-10 flex items-center gap-4">
            <button className="text-zinc-400 relative">
              <ShoppingCart size={20} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-brand-yellow transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 mt-2 glass-panel rounded-3xl p-4 md:hidden flex flex-col gap-2 bg-[#111318]"
          >
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-2xl text-base font-bold transition-all ${
                    isActive
                      ? 'bg-brand-yellow text-black'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

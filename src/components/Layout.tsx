import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Iniciar carga al cambiar de ruta
    setIsLoading(true);
    
    // Simular tiempo de carga (puedes ajustar esto o conectarlo a datos reales)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800); // 800ms de carga simulada

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Barra de Progreso de Carga */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ width: "0%", opacity: 1 }}
            animate={{ width: "80%", opacity: 1 }}
            exit={{ width: "100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed top-0 left-0 h-1 bg-brand-yellow z-[100] shadow-[0_0_10px_rgba(255,215,0,0.5)]"
          />
        )}
      </AnimatePresence>

      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

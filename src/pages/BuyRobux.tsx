import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, ShieldCheck, Zap, ArrowRight, Hexagon } from 'lucide-react';

const packages = [
  { amount: 400, price: "$4.99", bonus: 0 },
  { amount: 800, price: "$9.99", bonus: 0 },
  { amount: 1700, price: "$19.99", bonus: 100, popular: true },
  { amount: 4500, price: "$49.99", bonus: 500 },
  { amount: 10000, price: "$99.99", bonus: 1500 },
  { amount: 22500, price: "$199.99", bonus: 4000 },
];

export default function BuyRobux() {
  const [username, setUsername] = useState('');
  const [selectedPkg, setSelectedPkg] = useState<number | null>(null);
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 min-h-[80vh] flex flex-col justify-center">
      <div className="text-center mb-16">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-black mb-6">
          Recarga <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-yellow-600">Instantánea</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-zinc-400 text-lg">
          Conexión directa mediante API oficial. Cero riesgo de baneo.
        </motion.p>
      </div>

      <div className="glass-panel rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden border-white/10 shadow-2xl max-w-4xl mx-auto w-full">
        {/* Abstract Background inside card */}
        <div className="absolute top-[-50%] right-[-10%] w-[80%] h-[150%] bg-gradient-to-b from-brand-yellow/10 to-transparent rotate-12 pointer-events-none" />

        <div className="relative z-10">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
              className="max-w-md mx-auto py-8"
            >
              <div className="mb-10">
                <label className="block text-sm font-bold text-zinc-300 mb-4 uppercase tracking-wider">
                  Identificador de Usuario
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <User className="h-6 w-6 text-zinc-500 group-focus-within:text-brand-yellow transition-colors" />
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full pl-14 pr-6 py-5 bg-black/50 border-2 border-white/10 rounded-2xl text-xl text-white placeholder-zinc-600 focus:border-brand-yellow focus:ring-0 transition-all backdrop-blur-sm"
                    placeholder="Tu username de Roblox"
                  />
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-emerald-400/80 bg-emerald-400/10 w-fit px-4 py-2 rounded-lg border border-emerald-400/20">
                  <ShieldCheck size={16} />
                  <span className="font-medium">Protocolo seguro activo. No se requiere contraseña.</span>
                </div>
              </div>
              
              <button 
                onClick={() => username.length > 2 && setStep(2)}
                disabled={username.length < 3}
                className="w-full btn-primary py-5 text-xl disabled:opacity-50 disabled:grayscale"
              >
                Verificar Usuario <ArrowRight size={24} />
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="w-full"
            >
              <div className="flex items-center justify-between mb-10 bg-black/40 p-4 rounded-2xl border border-white/5 backdrop-blur-md">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center border border-white/10">
                    <User size={24} className="text-brand-yellow" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Destinatario</p>
                    <p className="text-xl font-black text-white">{username}</p>
                  </div>
                </div>
                <button onClick={() => setStep(1)} className="px-4 py-2 rounded-lg text-sm font-bold text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
                  Modificar
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                {packages.map((pkg, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedPkg(idx)}
                    className={`relative p-6 rounded-3xl border-2 cursor-pointer transition-all duration-300 ${
                      selectedPkg === idx 
                        ? 'border-brand-yellow bg-brand-yellow/5 shadow-[0_0_30px_rgba(255,215,0,0.15)] scale-[1.02]' 
                        : 'border-white/5 bg-black/40 hover:border-white/20 hover:bg-black/60'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-yellow text-black text-xs font-black uppercase px-4 py-1.5 rounded-full tracking-widest shadow-[0_0_15px_rgba(255,215,0,0.5)]">
                        Mejor Valor
                      </div>
                    )}
                    <div className="flex items-center gap-3 mb-4">
                      <Hexagon className="text-brand-yellow w-8 h-8" fill="currentColor" />
                      <span className="text-3xl font-black text-white">{pkg.amount.toLocaleString()}</span>
                    </div>
                    
                    <div className="h-8 mb-6">
                      {pkg.bonus > 0 && (
                        <span className="inline-block bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-md border border-emerald-500/30">
                          +{pkg.bonus.toLocaleString()} Extra Gratis
                        </span>
                      )}
                    </div>
                    
                    <div className={`w-full py-3 rounded-xl text-center font-black text-lg transition-colors ${
                      selectedPkg === idx ? 'bg-brand-yellow text-black' : 'bg-white/5 text-white'
                    }`}>
                      {pkg.price}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center">
                <button 
                  disabled={selectedPkg === null}
                  className="w-full max-w-md btn-primary py-5 text-xl disabled:opacity-50 disabled:grayscale"
                >
                  Procesar Pago Seguro <Zap size={24} />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

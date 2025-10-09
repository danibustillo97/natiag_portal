"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Phone, MapPin } from 'lucide-react';

interface RevolutionaryHeroProps {
  onGetStarted: () => void;
}

export function RevolutionaryHero({ onGetStarted }: RevolutionaryHeroProps) {
  const openWhatsApp = () => {
    const phoneNumber = '573014306991';
    const message = encodeURIComponent('Hola, me interesa conocer más sobre los servicios eléctricos de Natiag para eventos masivos');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black px-4 py-20">
      {/* Simple Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-black" />

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 border border-amber-400/20 rounded-full px-4 py-2 mb-8">
          <div className="w-1 h-1 bg-amber-400 rounded-full" />
          <span className="text-amber-400 text-xs font-light tracking-widest">NATIAG PRODUCCIONES S.A.S</span>
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 mb-12"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-thin text-white tracking-wider leading-tight">
            ENERGÍA PARA
            <br />
            <span className="text-amber-400">EVENTOS MASIVOS</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-amber-400 font-light tracking-wide">
            Carnaval de Barranquilla • Conciertos • Plantas Eléctricas
          </p>
          <p className="text-sm sm:text-base md:text-lg text-white/60 font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            Mantenimiento y reparación especializada de equipo eléctrico para eventos masivos y plantas industriales
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-12">
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-light text-amber-400 mb-1">10+</div>
            <div className="text-white/50 text-xs sm:text-sm font-light">AÑOS</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-light text-amber-400 mb-1">500+</div>
            <div className="text-white/50 text-xs sm:text-sm font-light">EVENTOS</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-light text-amber-400 mb-1">100%</div>
            <div className="text-white/50 text-xs sm:text-sm font-light">GARANTÍA</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <motion.button
            onClick={onGetStarted}
            className="group flex items-center space-x-2 bg-amber-400 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:bg-amber-300 hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Ver Servicios</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
          </motion.button>
          
          <motion.button
            onClick={openWhatsApp}
            className="group flex items-center space-x-2 border border-amber-400/30 text-amber-400 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:bg-amber-400/10 hover:border-amber-400/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>WhatsApp</span>
          </motion.button>
        </div>

        {/* Location */}
        <div className="flex items-center justify-center space-x-2 text-white/40 text-xs sm:text-sm">
          <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>Puerto Colombia, Atlántico - Colombia</span>
        </div>
      </div>
    </section>
  );
}
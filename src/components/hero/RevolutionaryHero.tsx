"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ArrowRight, Phone, MapPin } from 'lucide-react';

interface RevolutionaryHeroProps {
  onGetStarted: () => void;
  onWatchDemo: () => void;
}

export function RevolutionaryHero({ onGetStarted, onWatchDemo }: RevolutionaryHeroProps) {
  const [activeSection, setActiveSection] = useState(0);

  const sections = [
    {
      title: "EVENTOS MASIVOS",
      subtitle: "Carnaval de Barranquilla",
      description: "Suministro eléctrico completo para el Carnaval más grande del mundo"
    },
    {
      title: "CONCIERTOS",
      subtitle: "Estadio Romelio Martínez", 
      description: "Instalación eléctrica para conciertos masivos con equipos profesionales"
    },
    {
      title: "PLANTAS ELÉCTRICAS",
      subtitle: "Mantenimiento Industrial",
      description: "Mantenimiento y reparación especializada de plantas eléctricas industriales"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSection((prev) => (prev + 1) % sections.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [sections.length]);

  const openWhatsApp = () => {
    const phoneNumber = '573014306991';
    const message = encodeURIComponent('Hola, me interesa conocer más sobre los servicios eléctricos de Natiag para eventos masivos');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Simple Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-black" />

      {/* Single Lightning Bolt */}
      <div className="absolute top-20 right-20 text-amber-400/10">
        <Zap className="w-12 h-12" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 border border-amber-400/20 rounded-full px-4 py-2 mb-8">
          <div className="w-1 h-1 bg-amber-400 rounded-full" />
          <span className="text-amber-400 text-xs font-light tracking-widest">NATIAG PRODUCCIONES S.A.S</span>
        </div>

        {/* Dynamic Title */}
        <div className="min-h-[400px] flex items-center justify-center mb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-center space-y-6"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-thin text-white tracking-wider leading-tight">
                {sections[activeSection].title}
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-amber-400 font-light tracking-wide">
                {sections[activeSection].subtitle}
              </p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/60 font-light tracking-wide max-w-3xl mx-auto leading-relaxed px-4">
                {sections[activeSection].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Simple Stats */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12 mb-16">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-light text-amber-400 mb-1">10+</div>
            <div className="text-white/50 text-xs sm:text-sm font-light tracking-wide">AÑOS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-light text-amber-400 mb-1">500+</div>
            <div className="text-white/50 text-xs sm:text-sm font-light tracking-wide">EVENTOS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-light text-amber-400 mb-1">2MW+</div>
            <div className="text-white/50 text-xs sm:text-sm font-light tracking-wide">POTENCIA</div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center items-center mb-12">
          <button
            onClick={onGetStarted}
            className="group relative px-6 sm:px-8 md:px-12 py-4 sm:py-5 bg-gradient-to-r from-amber-400 to-yellow-400 text-black font-light text-sm sm:text-base md:text-lg tracking-wider rounded-full overflow-hidden transition-all duration-300 hover:from-amber-300 hover:to-yellow-300 hover:scale-105 shadow-2xl"
          >
            <span className="relative z-10 flex items-center space-x-2 sm:space-x-3">
              <span className="text-center">SOLICITAR COTIZACIÓN GRATIS</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        {/* Simple Contact */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 text-white/50 text-sm sm:text-base">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+57 301 430 6991</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Puerto Colombia</span>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-amber-400 rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
}
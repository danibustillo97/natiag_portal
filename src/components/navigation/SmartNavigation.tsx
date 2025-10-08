"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Zap, Cpu, Sparkles, Menu, X, ChevronDown } from 'lucide-react';

interface SmartNavigationProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export function SmartNavigation({ onNavigate, currentSection }: SmartNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const smartSections = [
    { id: 'ai-platform', label: 'INICIO', icon: Brain },
    { id: 'energy-ai', label: 'SERVICIOS', icon: Zap },
    { id: 'smart-events', label: 'EVENTOS', icon: Sparkles },
    { id: 'ai-gallery', label: 'GALERÍA', icon: Cpu }
  ];

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Smart Logo */}
          <motion.div 
            className="flex items-center space-x-3 group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => onNavigate('ai-platform')}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
                <Zap className="w-5 h-5 text-black" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-400/20 to-yellow-400/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div>
              <span className="text-xl font-light text-white tracking-wider">NATIAG</span>
              <div className="text-xs text-amber-400 font-light tracking-widest">AI POWERED</div>
            </div>
          </motion.div>

          {/* Smart Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {smartSections.map((section, index) => (
              <motion.button
                key={section.id}
                onClick={() => onNavigate(section.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-light tracking-wider transition-all duration-300 ${
                  currentSection === section.id 
                    ? 'text-amber-400 bg-amber-400/10' 
                    : 'text-white/70 hover:text-amber-400 hover:bg-white/5'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="flex items-center space-x-2">
                  <section.icon className="w-3 h-3" />
                  <span>{section.label}</span>
                </span>
                {currentSection === section.id && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute inset-0 bg-amber-400/10 rounded-full border border-amber-400/30"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          {/* Smart Actions */}
          <div className="flex items-center space-x-3">
            {/* AI Status Indicator */}
            <motion.div 
              className="hidden md:flex items-center space-x-2 px-3 py-2 bg-green-500/10 border border-green-500/20 rounded-full"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 text-xs font-light tracking-wider">AI ACTIVE</span>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-8 h-8 flex items-center justify-center text-white/70 hover:text-amber-400 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Smart Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4 border-t border-white/10 overflow-hidden"
            >
              <nav className="flex flex-col space-y-2 pt-4">
                {smartSections.map((section, index) => (
                  <motion.button
                    key={section.id}
                    onClick={() => {
                      onNavigate(section.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-300 ${
                      currentSection === section.id 
                        ? 'text-amber-400 bg-amber-400/10 border border-amber-400/20' 
                        : 'text-white/70 hover:text-amber-400 hover:bg-white/5'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <section.icon className="w-4 h-4" />
                    <span className="font-light tracking-wider">{section.label}</span>
                  </motion.button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

interface SmartSectionIndicatorProps {
  sections: string[];
  currentSection: string;
  onNavigate: (section: string) => void;
}

export function SmartSectionIndicator({ sections, currentSection, onNavigate }: SmartSectionIndicatorProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40"
    >
      <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2">
        {sections.map((section, index) => (
          <motion.button
            key={section}
            onClick={() => onNavigate(section)}
            className={`w-3 h-3 rounded-full mb-2 block transition-all duration-300 ${
              currentSection === section 
                ? 'bg-amber-400 scale-125' 
                : 'bg-white/30 hover:bg-white/50'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            title={section}
          />
        ))}
      </div>
    </motion.div>
  );
}

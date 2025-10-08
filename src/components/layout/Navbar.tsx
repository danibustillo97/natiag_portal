"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, Zap, Wrench, Settings } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-10 h-10 border border-amber-400/30 rounded-full flex items-center justify-center group-hover:border-amber-400 transition-all duration-300">
                <Zap className="text-amber-400 w-5 h-5" />
              </div>
            </div>
            <div>
              <span className="text-xl font-light text-white tracking-wider">
                NATIAG
              </span>
              <div className="text-xs text-amber-400 font-light tracking-widest">
                PRODUCCIONES S.A.S
              </div>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link href="#inicio" className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider relative group">
              INICIO
              <div className="absolute -bottom-1 left-0 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-300" />
            </Link>
            <Link href="#eventos" className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider relative group">
              PROYECTOS
              <div className="absolute -bottom-1 left-0 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-300" />
            </Link>
            <Link href="#clientes" className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider relative group">
              CLIENTES
              <div className="absolute -bottom-1 left-0 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-300" />
            </Link>
            <Link href="#servicios" className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider relative group">
              SERVICIOS
              <div className="absolute -bottom-1 left-0 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-300" />
            </Link>
            <Link href="#cotizaciones" className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider relative group">
              COTIZACIONES
              <div className="absolute -bottom-1 left-0 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-300" />
            </Link>
          </nav>
          
          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-8 h-8 p-0 text-white/60 hover:text-amber-400 hover:bg-white/5 transition-all duration-300"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            
            {/* Hidden Admin Access - Double click on logo */}
            <div 
              className="hidden md:block"
              onDoubleClick={() => window.location.href = '/login'}
              title="Double click for admin access"
            />
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-8 h-8 p-0 text-white/60 hover:text-amber-400 hover:bg-white/5 transition-all duration-300"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden mt-4 pb-4 border-t border-white/10"
          >
            <nav className="flex flex-col space-y-3 pt-4">
              <Link 
                href="#inicio" 
                className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                INICIO
              </Link>
              <Link 
                href="#eventos" 
                className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                PROYECTOS
              </Link>
              <Link 
                href="#clientes" 
                className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                CLIENTES
              </Link>
              <Link 
                href="#servicios" 
                className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                SERVICIOS
              </Link>
              <Link 
                href="#cotizaciones" 
                className="text-white/70 hover:text-amber-400 transition-colors font-light text-sm tracking-wider py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                COTIZACIONES
              </Link>
              {/* Hidden Admin Access for Mobile - Triple tap on any link */}
              <div 
                className="pt-2"
                onTouchEnd={(e) => {
                  if (e.currentTarget.getAttribute('data-taps') === '2') {
                    window.location.href = '/login';
                  }
                  e.currentTarget.setAttribute('data-taps', '1');
                  setTimeout(() => e.currentTarget.setAttribute('data-taps', '0'), 500);
                }}
                onTouchStart={(e) => {
                  const taps = parseInt(e.currentTarget.getAttribute('data-taps') || '0');
                  e.currentTarget.setAttribute('data-taps', (taps + 1).toString());
                }}
              />
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
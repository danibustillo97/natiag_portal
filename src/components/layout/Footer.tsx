"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <div className="w-8 h-8 border border-amber-400/30 rounded-full flex items-center justify-center">
                <Zap className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <span className="text-xl font-light text-white tracking-wider">
                  NATIAG
                </span>
                <div className="text-xs text-amber-400 font-light tracking-widest">
                  PRODUCCIONES S.A.S
                </div>
              </div>
            </div>
            
            <p className="text-white/60 text-sm font-light tracking-wide max-w-md mx-auto md:mx-0">
              Especialistas en mantenimiento y reparación de equipo eléctrico para eventos masivos y plantas industriales.
            </p>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center md:text-left"
          >
            <h3 className="text-sm font-light text-white mb-4 tracking-wider">
              SERVICIOS
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="#servicios" className="text-white/60 hover:text-amber-400 transition-colors text-sm font-light tracking-wide">
                  Eventos Masivos
                </Link>
              </li>
              <li>
                <Link href="#servicios" className="text-white/60 hover:text-amber-400 transition-colors text-sm font-light tracking-wide">
                  Plantas Eléctricas
                </Link>
              </li>
              <li>
                <Link href="#servicios" className="text-white/60 hover:text-amber-400 transition-colors text-sm font-light tracking-wide">
                  Mantenimiento Industrial
                </Link>
              </li>
              <li>
                <Link href="#servicios" className="text-white/60 hover:text-amber-400 transition-colors text-sm font-light tracking-wide">
                  Logística Eléctrica
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center md:text-left"
          >
            <h3 className="text-sm font-light text-white mb-4 tracking-wider">
              CONTACTO
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <div className="w-6 h-6 border border-amber-400/30 rounded-full flex items-center justify-center">
                  <MapPin className="w-3 h-3 text-amber-400" />
                </div>
                <span className="text-white/60 text-sm font-light tracking-wide">
                  CL 8 No 5 - 89, Puerto Colombia
                </span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <div className="w-6 h-6 border border-amber-400/30 rounded-full flex items-center justify-center">
                  <Phone className="w-3 h-3 text-amber-400" />
                </div>
                <span className="text-white/60 text-sm font-light tracking-wide">
                  +57 301 430 6991
                </span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <div className="w-6 h-6 border border-amber-400/30 rounded-full flex items-center justify-center">
                  <Mail className="w-3 h-3 text-amber-400" />
                </div>
                <span className="text-white/60 text-sm font-light tracking-wide">
                  info@natiag.com
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
        
        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 pt-6 border-t border-white/10"
        >
          <div className="text-center">
            <p className="text-white/50 text-sm font-light tracking-wide">
              &copy; {new Date().getFullYear()} Natiag Producciones S.A.S. Todos los derechos reservados. NIT: 901657976
            </p>
            <p className="text-white/30 text-xs font-light tracking-wider mt-2">
              Desarrollado por ING: Danilo Bustillo
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
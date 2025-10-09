"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Zap,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Calendar,
  Users,
  Settings
} from "lucide-react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false);
  };

  const openWhatsApp = () => {
    const phoneNumber = '573014306991';
    const message = encodeURIComponent('Hola, me interesa conocer más sobre los servicios de instalaciones eléctricas de Naitag Producciones');
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">NAITAG</h1>
                <p className="text-xs text-amber-400">PRODUCCIONES</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('servicios')} className="text-gray-300 hover:text-white transition-colors">
                Servicios
              </button>
              <button onClick={() => scrollToSection('proyectos')} className="text-gray-300 hover:text-white transition-colors">
                Proyectos
              </button>
              <button onClick={() => scrollToSection('contacto')} className="text-gray-300 hover:text-white transition-colors">
                Contacto
              </button>
              <button 
                onClick={openWhatsApp}
                className="bg-amber-500 hover:bg-amber-600 text-black px-6 py-2 rounded-lg font-medium transition-colors"
              >
                WhatsApp
              </button>
            </nav>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="md:hidden mt-4 pb-4 border-t border-gray-800"
            >
              <nav className="flex flex-col space-y-4 pt-4">
                <button onClick={() => scrollToSection('servicios')} className="text-gray-300 hover:text-white transition-colors text-left">
                  Servicios
                </button>
                <button onClick={() => scrollToSection('proyectos')} className="text-gray-300 hover:text-white transition-colors text-left">
                  Proyectos
                </button>
                <button onClick={() => scrollToSection('contacto')} className="text-gray-300 hover:text-white transition-colors text-left">
                  Contacto
                </button>
                <button 
                  onClick={openWhatsApp}
                  className="bg-amber-500 hover:bg-amber-600 text-black px-6 py-2 rounded-lg font-medium transition-colors text-left"
                >
                  WhatsApp
                </button>
              </nav>
            </motion.div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80 z-10"></div>
          <div className="w-full h-full bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-amber-900/20 flex items-center justify-center">
            <div className="text-8xl text-amber-400/20">⚡</div>
          </div>
        </div>

        {/* Animated Electrical Elements */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {/* Electrical Circuit Lines */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity, repeatDelay: 3 }}
              className="absolute"
              style={{
                top: `${20 + i * 15}%`,
                left: `${10 + i * 15}%`,
                width: `${200 + i * 50}px`,
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)',
                transform: `rotate(${i * 30}deg)`
              }}
            />
          ))}
          
          {/* Floating Electrical Icons */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: 0, opacity: 0 }}
              animate={{ 
                y: [-20, 20, -20],
                opacity: [0, 0.4, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 3 + i * 0.5, 
                delay: i * 0.2,
                repeat: Infinity 
              }}
              className="absolute text-amber-400 text-2xl"
              style={{
                top: `${20 + (i % 4) * 20}%`,
                left: `${10 + (i % 3) * 30}%`,
              }}
            >
              ⚡
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <div className="relative z-30 min-h-screen flex items-center justify-center px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-center"
            >
              {/* Logo */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                className="inline-block mb-8"
              >
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-amber-500/50">
                  <Zap className="w-8 h-8 text-black" />
                </div>
              </motion.div>
              
              {/* Title - Fixed sizing */}
              <div className="mb-12">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                  <span className="text-amber-400">NAITAG</span> PRODUCCIONES
                </h1>
                <h2 className="text-xl md:text-2xl text-amber-300 mb-4 font-medium">
                  Instalaciones Eléctricas Profesionales
                </h2>
                <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
                  Especialistas en <span className="text-amber-400 font-semibold">puntos eléctricos</span>, 
                  <span className="text-amber-400 font-semibold"> iluminación profesional</span> y 
                  <span className="text-amber-400 font-semibold"> alquiler de plantas</span> para eventos masivos
                </p>
              </div>

              {/* Service Highlights */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="grid md:grid-cols-3 gap-6 mb-12"
              >
                {[
                  { icon: "⚡", title: "Puntos Eléctricos", desc: "Instalación estratégica" },
                  { icon: "💡", title: "Iluminación LED", desc: "Sistemas de alta potencia" },
                  { icon: "🔧", title: "Plantas Eléctricas", desc: "Alquiler y mantenimiento" }
                ].map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + index * 0.2 }}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
                  >
                    <div className="text-4xl mb-3">{service.icon}</div>
                    <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-300 text-sm">{service.desc}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              >
                <button 
                  onClick={() => scrollToSection('contacto')}
                  className="bg-amber-500 hover:bg-amber-600 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-amber-500/50 flex items-center justify-center space-x-2"
                >
                  <span>Solicitar Cotización</span>
                  <Zap className="w-5 h-5" />
                </button>
                <button 
                  onClick={openWhatsApp}
                  className="border-2 border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>WhatsApp</span>
                </button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
              >
                {[
                  { number: "100+", label: "Eventos Realizados", icon: "🎪" },
                  { number: "24/7", label: "Soporte Técnico", icon: "🛠️" },
                  { number: "0", label: "Fallos Garantizados", icon: "✅" },
                  { number: "5★", label: "Satisfacción Total", icon: "⭐" }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.6 + index * 0.1, type: "spring" }}
                    className="text-center"
                  >
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className="text-3xl font-bold text-amber-400 mb-1">{stat.number}</div>
                    <div className="text-gray-300 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-32 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-light text-white mb-4">Nuestros Servicios</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">Instalaciones eléctricas especializadas para eventos masivos</p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Instalaciones Eléctricas",
                description: "Instalación y montaje de sistemas eléctricos completos para eventos masivos con garantía total."
              },
              {
                icon: <Settings className="w-6 h-6" />,
                title: "Puntos Eléctricos",
                description: "Instalación de múltiples puntos eléctricos estratégicos para alimentar equipos y stands en eventos."
              },
              {
                icon: <Calendar className="w-6 h-6" />,
                title: "Iluminación Profesional",
                description: "Sistemas de iluminación LED de alta potencia para eventos nocturnos y espacios exteriores."
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Alquiler de Plantas",
                description: "Plantas eléctricas de alta potencia para eventos sin conexión eléctrica o como respaldo."
              },
              {
                icon: <CheckCircle className="w-6 h-6" />,
                title: "Mantenimiento",
                description: "Mantenimiento preventivo y correctivo de sistemas eléctricos durante eventos."
              },
              {
                icon: <Phone className="w-6 h-6" />,
                title: "Soporte Técnico",
                description: "Equipo técnico especializado disponible durante el evento para resolver contingencias eléctricas."
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 hover:border-amber-400/30 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-amber-500/20 rounded-lg mb-6 group-hover:bg-amber-500/30 transition-colors duration-300">
                  <div className="text-amber-400">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-medium text-white mb-4 group-hover:text-amber-300 transition-colors">{service.title}</h3>
                <p className="text-gray-300 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section id="proyectos" className="py-32 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-light text-white mb-4">Proyectos Destacados</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">Experiencias que respaldan nuestra experiencia</p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Carnaval de Barranquilla",
                subtitle: "Varios Años",
                description: "Instalaciones eléctricas para las comitivas del Carnaval de Barranquilla durante múltiples años. Sistema completo de puntos eléctricos estratégicos e iluminación profesional.",
                attendees: "500,000+ asistentes",
                icon: "🎭"
              },
              {
                title: "Concierto Masivo",
                subtitle: "Barranquilla 2025",
                description: "Instalación eléctrica completa para concierto masivo en Barranquilla. Sistema de puntos eléctricos estratégicos y plantas de respaldo para garantizar suministro continuo.",
                attendees: "25,000+ asistentes",
                icon: "🎵"
              },
              {
                title: "Concierto Masivo",
                subtitle: "Cartagena 2025",
                description: "Infraestructura eléctrica profesional para concierto masivo en Cartagena. Instalaciones especializadas y alquiler de plantas eléctricas para eventos masivos.",
                attendees: "20,000+ asistentes",
                icon: "🏰"
              },
              {
                title: "Selección Colombia",
                subtitle: "Estadio Metropolitano",
                description: "Instalaciones eléctricas para partidos oficiales de la Selección Colombia en el Estadio Metropolitano Roberto Meléndez de Barranquilla.",
                attendees: "40,000+ asistentes",
                icon: "⚽"
              },
              {
                title: "Metro Conciertos",
                subtitle: "Artistas Nacionales",
                description: "Instalaciones eléctricas para conciertos masivos en Barranquilla con artistas de talla nacional e internacional.",
                attendees: "15,000+ asistentes",
                icon: "🎤"
              },
              {
                title: "Eventos Privados",
                subtitle: "Corporativos y Emergentes",
                description: "Servicios eléctricos para eventos privados, corporativos y emergentes. Soluciones adaptadas a cada necesidad específica.",
                attendees: "100-1,000 asistentes",
                icon: "🎉"
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 hover:border-amber-400/30 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10"
              >
                <div className="h-48 bg-gradient-to-br from-amber-500/20 to-amber-600/20 flex items-center justify-center">
                  <div className="text-6xl opacity-80 group-hover:scale-110 transition-transform duration-300">
                    {project.icon}
                  </div>
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-xl font-medium text-white mb-1 group-hover:text-amber-300 transition-colors">{project.title}</h3>
                    <p className="text-sm text-amber-400 uppercase tracking-wide font-medium">{project.subtitle}</p>
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-400 uppercase tracking-wide">{project.attendees}</div>
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Contacto */}
      <section id="contacto" className="py-32 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-light text-white mb-4">Contacto</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">Solicita tu cotización personalizada</p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-light text-white mb-8">Información de Contacto</h3>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white mb-1">Teléfono</p>
                    <p className="text-gray-300">+57 301 430 6991</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white mb-1">Email</p>
                    <p className="text-gray-300">info@naitagproducciones.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white mb-1">Ubicación</p>
                    <p className="text-gray-300">Puerto Colombia, Atlántico<br />Colombia</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={openWhatsApp}
                className="mt-8 bg-green-600 hover:bg-green-700 text-white py-4 px-8 font-medium transition-colors duration-200 flex items-center space-x-2 rounded-lg"
              >
                <Phone className="w-5 h-5" />
                <span>Contactar por WhatsApp</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8"
            >
              <h3 className="text-2xl font-light text-white mb-8">Solicitar Cotización</h3>
              
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Nombre Completo</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none transition-colors duration-200"
                    placeholder="Tu nombre completo"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Teléfono</label>
                  <input 
                    type="tel" 
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none transition-colors duration-200"
                    placeholder="+57 300 123 4567"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none transition-colors duration-200"
                    placeholder="tu@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Tipo de Evento</label>
                  <select className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:outline-none transition-colors duration-200">
                    <option value="">Selecciona el tipo de evento</option>
                    <option value="carnaval">Carnaval</option>
                    <option value="concierto">Concierto</option>
                    <option value="festival">Festival</option>
                    <option value="corporativo">Evento Corporativo</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Mensaje</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none transition-colors duration-200 resize-none"
                    placeholder="Describe tu evento y necesidades eléctricas..."
                  />
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-black py-4 px-6 font-medium transition-colors duration-200 rounded-lg"
                >
                  Enviar Solicitud
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer Completo */}
      <footer className="bg-black text-white">
  

        {/* Sección Principal */}
        <div className="py-12">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Información de la Empresa */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">NAITAG</h3>
                    <p className="text-amber-400 text-sm font-medium">PRODUCCIONES S.A.S</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Especialistas en instalaciones eléctricas, puntos eléctricos, iluminación y alquiler de plantas para eventos masivos.
                </p>
              </div>

              {/* Servicios */}
              <div>
                <h3 className="text-lg font-bold mb-4">SERVICIOS</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>Instalaciones Eléctricas</li>
                  <li>Puntos Eléctricos</li>
                  <li>Iluminación Profesional</li>
                  <li>Alquiler de Plantas</li>
                  <li>Mantenimiento</li>
                  <li>Soporte Técnico</li>
                </ul>
              </div>

              {/* Contacto */}
              <div>
                <h3 className="text-lg font-bold mb-4">CONTACTO</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-300">Puerto Colombia, Atlántico</p>
                      <p className="text-gray-400">Colombia</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <p className="text-gray-300">+57 301 430 6991</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <p className="text-gray-300">info@naitagproducciones.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección Inferior */}
        <div className="border-t border-gray-800 py-6">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-gray-400 text-sm">
                © 2024 Naitag Producciones. Todos los derechos reservados.
              </p>
              <p className="text-gray-500 text-xs mt-2 md:mt-0">
                Desarrollado por ING: Danilo Bustillo
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
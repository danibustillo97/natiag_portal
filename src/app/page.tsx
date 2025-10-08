"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { useSectionScroll } from "@/lib/hooks/useSectionScroll";
import { EventGallery } from "@/components/ui/EventGallery";
import { RevolutionaryHero } from "@/components/hero/RevolutionaryHero";
import { SmartNavigation, SmartSectionIndicator } from "@/components/navigation/SmartNavigation";
import { RealIntelligence } from "@/components/intelligence/RealIntelligence";
import { SuperSmartForm } from "@/components/forms/SuperSmartForm";
import { n8n } from "@/lib/n8n-integration";
import { 
  Phone, 
  Send,
  Zap,
  Brain,
  Cpu,
  Sparkles,
  Target,
  TrendingUp,
  Lightbulb,
  Bot,
  X,
  MapPin,
  Calendar,
  Users,
  Star
} from "lucide-react";

export default function HomePage() {
  const [currentSection, setCurrentSection] = useState('ai-platform');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [userBehavior, setUserBehavior] = useState({
    timeOnSite: 0,
    sectionsVisited: [],
    interactionPattern: 'explorer',
    deviceType: 'desktop',
    interestLevel: 'low'
  });
  const containerRef = useRef<HTMLDivElement>(null);

  // Secciones para scroll
  const sections = ['ai-platform', 'energy-ai', 'smart-events', 'ai-gallery', 'testimonials', 'contact'];
  
  // Hook para scroll por secciones
  const { scrollToSection, currentSection: currentSectionIndex } = useSectionScroll({
    sections,
    duration: 800,
    offset: 80
  });
  

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (formType: 'contact' | 'quote' | 'event', data: any) => {
    try {
      let success = false;
      
      switch (formType) {
        case 'contact':
          success = await n8n.sendContactData(data, userBehavior);
          break;
        case 'quote':
          success = await n8n.sendQuoteRequest(data, userBehavior);
          break;
        case 'event':
          success = await n8n.sendEventData(data, userBehavior);
          break;
      }
      
      if (success) {
        console.log(`${formType} data sent to n8n successfully`);
        // Mostrar mensaje de éxito al usuario
      } else {
        console.error(`Failed to send ${formType} data to n8n`);
        // Mostrar mensaje de error al usuario
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const openWhatsApp = () => {
    const phoneNumber = '573014306991';
    const message = encodeURIComponent('Hola, me interesa conocer más sobre la plataforma IA de Natiag para eventos masivos');
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, '_blank');
  };

  const handleNavigation = (section: string) => {
    setCurrentSection(section);
    const sectionIndex = sections.indexOf(section);
    if (sectionIndex !== -1) {
      scrollToSection(sectionIndex);
    }
  };

  const handleGetStarted = () => {
    handleNavigation('energy-ai');
  };

  const handleWatchDemo = () => {
    console.log('Opening AI demo...');
  };

  const navigationSections = ['ai-platform', 'energy-ai', 'smart-events', 'ai-gallery'];

  return (
    <div ref={containerRef} className="bg-black">
      {/* Smart Navigation */}
      <SmartNavigation 
        onNavigate={handleNavigation} 
        currentSection={currentSection} 
      />
      
      {/* Section Indicator */}
      <SmartSectionIndicator 
        sections={navigationSections}
        currentSection={currentSection}
        onNavigate={handleNavigation}
      />

      {/* Real Intelligence */}
      <RealIntelligence />

      {/* Revolutionary Hero */}
      <section id="ai-platform" className="scroll-section">
        <RevolutionaryHero 
          onGetStarted={handleGetStarted}
          onWatchDemo={handleWatchDemo}
        />
      </section>

      {/* Energy AI Section */}
      <section id="energy-ai" className="py-24 relative bg-black scroll-section">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 border border-amber-400/20 rounded-full px-4 py-2 mb-8">
              <div className="w-1 h-1 bg-amber-400 rounded-full" />
              <span className="text-amber-400 text-xs font-light tracking-widest">ENERGÍA</span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-thin text-white mb-4 tracking-wider">
              ENERGÍA PARA EVENTOS MASIVOS
            </h2>
            <p className="text-white/50 text-sm font-light tracking-wide max-w-2xl mx-auto">
              Soluciones eléctricas especializadas para eventos masivos, conciertos y plantas eléctricas industriales
            </p>
          </motion.div>


          {/* AI Features Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: "Eventos Masivos",
                description: "Suministro eléctrico especializado para Carnaval, conciertos y festivales masivos",
                features: ["Plantas Eléctricas Móviles", "Distribución de Potencia", "Soporte 24/7"]
              },
              {
                icon: Zap,
                title: "Plantas Eléctricas",
                description: "Mantenimiento y reparación de plantas eléctricas industriales con certificación técnica",
                features: ["Mantenimiento Preventivo", "Reparación Correctiva", "Monitoreo Continuo"]
              },
              {
                icon: Cpu,
                title: "Logística Eléctrica",
                description: "Gestión completa de infraestructura eléctrica para eventos y plantas industriales",
                features: ["Instalación Profesional", "Certificación Técnica", "Garantía de Trabajo"]
              }
            ].map((feature, index) => (
            <motion.div
                key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="border border-white/10 hover:border-amber-400/30 transition-all duration-500 p-6 bg-black/50 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 border border-amber-400/30 rounded-full flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="w-16 h-px bg-amber-400/30" />
                  </div>
                
                <h3 className="text-white text-lg font-light mb-3 tracking-wide">
                  {feature.title}
                </h3>
                
                <p className="text-white/50 text-sm font-light leading-relaxed mb-6">
                  {feature.description}
                </p>
                
                <div className="space-y-2">
                  {feature.features.map((item, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-white/60 text-xs">
                      <div className="w-1 h-1 bg-amber-400 rounded-full mr-3" />
                      <span>{item}</span>
                  </div>
                      ))}
                  </div>
            </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Events Section */}
      <section id="smart-events" className="py-24 bg-black scroll-section">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 border border-amber-400/20 rounded-full px-4 py-2 mb-8">
              <div className="w-1 h-1 bg-amber-400 rounded-full" />
              <span className="text-amber-400 text-xs font-light tracking-widest">EVENTOS</span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-thin text-white mb-4 tracking-wider">
              EVENTOS REALIZADOS
            </h2>
            <p className="text-white/50 text-sm font-light tracking-wide max-w-2xl mx-auto">
              Eventos masivos y plantas eléctricas que hemos energizado con soluciones técnicas especializadas
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Carnaval de Barranquilla 2024",
                category: "Evento Masivo",
                location: "Barranquilla",
                description: "Suministro eléctrico completo para 4 días del Carnaval con 500KW de potencia y logística 24/7",
                features: ["Plantas Eléctricas Móviles", "Distribución de Potencia", "Monitoreo 24/7"]
              },
              {
                title: "Concierto Maluma - Estadio Romelio",
                category: "Concierto",
                location: "Barranquilla",
                description: "Instalación eléctrica para concierto masivo con 45,000 asistentes y equipos de sonido profesionales",
                features: ["Sistema de Sonido", "Iluminación Profesional", "Backup de Emergencia"]
              },
              {
                title: "Festival de Verano Puerto Colombia",
                category: "Festival",
                location: "Puerto Colombia",
                description: "Planta eléctrica de 300KW para festival de 3 días con iluminación especial y escenarios múltiples",
                features: ["Iluminación Especial", "Escenarios Múltiples", "Gestión Continua"]
              }
            ].map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="border border-white/10 hover:border-amber-400/30 transition-all duration-500 p-6 bg-black/50 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 border border-amber-400/30 rounded-full flex items-center justify-center">
                    <Brain className="w-4 h-4 text-amber-400" />
                  </div>
                  <span className="text-amber-400 text-xs font-light tracking-wider">{event.category}</span>
                </div>
                
                <h3 className="text-white text-lg font-light mb-3 tracking-wide">
                  {event.title}
                </h3>
                
                <p className="text-white/50 text-sm font-light leading-relaxed mb-4">
                  {event.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 text-white/40 text-xs">
                    <MapPin className="w-3 h-3" />
                    <span>{event.location}</span>
                  </div>
                  <div className="w-6 h-px bg-amber-400/30" />
                    </div>

                <div className="space-y-2">
                  {event.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-white/60 text-xs">
                      <div className="w-1 h-1 bg-amber-400 rounded-full mr-3" />
                      <span>{feature}</span>
                  </div>
                      ))}
                    </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Gallery Section */}
      <section id="ai-gallery" className="py-24 bg-black scroll-section">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 border border-amber-400/20 rounded-full px-4 py-2 mb-8">
              <div className="w-1 h-1 bg-amber-400 rounded-full" />
              <span className="text-amber-400 text-xs font-light tracking-widest">GALERÍA</span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-thin text-white mb-4 tracking-wider">
              GALERÍA DE EVENTOS
            </h2>
            <p className="text-white/50 text-sm font-light tracking-wide max-w-2xl mx-auto">
              Momentos únicos de nuestros eventos masivos, conciertos y proyectos industriales
            </p>
          </motion.div>

          <EventGallery photos={[
            {
              id: 'carnaval-2024-ai',
              src: '',
              alt: 'Carnaval de Barranquilla 2024',
              title: 'Carnaval de Barranquilla 2024',
              date: 'Febrero 2024',
              attendees: '500,000+',
              location: 'Barranquilla',
              category: 'Carnaval'
            },
            {
              id: 'maluma-concert-ai',
              src: '',
              alt: 'Concierto Maluma - Estadio Romelio',
              title: 'Concierto Maluma - Estadio Romelio',
              date: 'Marzo 2024',
              attendees: '45,000',
              location: 'Barranquilla',
              category: 'Concierto'
            },
            {
              id: 'festival-verano-ai',
              src: '',
              alt: 'Festival de Verano Puerto Colombia',
              title: 'Festival de Verano Puerto Colombia',
              date: 'Julio 2024',
              attendees: '25,000',
              location: 'Puerto Colombia',
              category: 'Festival'
            }
          ]} />
                      </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-black scroll-section">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 border border-amber-400/20 rounded-full px-4 py-2 mb-8">
              <div className="w-1 h-1 bg-amber-400 rounded-full" />
              <span className="text-amber-400 text-xs font-light tracking-widest">TESTIMONIOS</span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-thin text-white mb-4 tracking-wider">
              CLIENTES SATISFECHOS
            </h2>
            <p className="text-white/50 text-sm font-light tracking-wide max-w-2xl mx-auto">
              La confianza de nuestros clientes respalda nuestra experiencia en eventos masivos
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "María González",
                company: "Alcaldía de Barranquilla",
                event: "Carnaval 2024",
                testimonial: "Excelente trabajo en el Carnaval. El suministro eléctrico fue perfecto durante los 4 días. Profesionales de primera.",
                rating: 5
              },
              {
                name: "Carlos Rodríguez",
                company: "Estadio Romelio Martínez",
                event: "Concierto Maluma",
                testimonial: "Natiag nos salvó el concierto. Su equipo técnico resolvió problemas que parecían imposibles. Totalmente recomendados.",
                rating: 5
              },
              {
                name: "Ana Martínez",
                company: "Festival Puerto Colombia",
                event: "Festival de Verano",
                testimonial: "Servicio impecable. Desde la planificación hasta la ejecución, todo fue perfecto. Ya los tenemos contratados para el próximo año.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="p-6 border border-white/10 rounded-xl bg-black/30 backdrop-blur-sm hover:border-amber-400/30 transition-all duration-300"
              >
                <div className="flex items-center space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                      ))}
                    </div>
                <p className="text-white/80 text-sm font-light leading-relaxed mb-4">
                  "{testimonial.testimonial}"
                </p>
                <div className="border-t border-white/10 pt-4">
                  <h4 className="text-white font-light text-sm mb-1">{testimonial.name}</h4>
                  <p className="text-amber-400 text-xs font-light">{testimonial.company}</p>
                  <p className="text-white/50 text-xs font-light">{testimonial.event}</p>
                    </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black scroll-section">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 border border-amber-400/20 rounded-full px-4 py-2 mb-8">
              <div className="w-1 h-1 bg-amber-400 rounded-full" />
              <span className="text-amber-400 text-xs font-light tracking-widest">CONTACTO</span>
                    </div>

            <h2 className="text-2xl md:text-4xl font-thin text-white mb-4 tracking-wider">
              SOLICITA TU COTIZACIÓN
            </h2>
            <p className="text-white/50 text-sm font-light tracking-wide max-w-2xl mx-auto">
              Obtén una propuesta personalizada para tu evento masivo o planta eléctrica
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="max-w-2xl mx-auto"
              data-scroll-disabled
            >
              {/* Smart Form */}
              <SuperSmartForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chatbot Modal */}
      {chatbotOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setChatbotOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl max-w-md w-full max-h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 p-6 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Zap className="w-6 h-6" />
                <h3 className="font-bold text-lg">Asistente Técnico</h3>
              </div>
              <button
                onClick={() => setChatbotOpen(false)}
                className="text-slate-950 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-white/80 mb-6">
                ¡Hola! Soy tu asistente técnico de Natiag Producciones S.A.S. ¿En qué puedo ayudarte con tu proyecto de mantenimiento eléctrico?
              </p>
              <div className="space-y-3">
                <button
                  onClick={openWhatsApp}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Conectar por WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
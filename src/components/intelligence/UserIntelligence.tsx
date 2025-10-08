"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Zap, MessageSquare, TrendingUp, Clock, Target, Lightbulb, CheckCircle } from 'lucide-react';

interface UserBehavior {
  timeOnSite: number;
  sectionsVisited: string[];
  interactionPattern: 'explorer' | 'focused' | 'comparison' | 'urgent';
  deviceType: 'mobile' | 'desktop' | 'tablet';
  interestLevel: 'low' | 'medium' | 'high' | 'very-high';
}

interface SmartSuggestion {
  id: string;
  type: 'service' | 'contact' | 'info' | 'action';
  title: string;
  description: string;
  priority: number;
  icon: any;
  action?: () => void;
}

export function UserIntelligence() {
  const [userBehavior, setUserBehavior] = useState<UserBehavior>({
    timeOnSite: 0,
    sectionsVisited: [],
    interactionPattern: 'explorer',
    deviceType: 'desktop',
    interestLevel: 'low'
  });

  const [suggestions, setSuggestions] = useState<SmartSuggestion[]>([]);
  const [showIntelligence, setShowIntelligence] = useState(false);

  // Analizar comportamiento del usuario
  useEffect(() => {
    const startTime = Date.now();
    
    const updateBehavior = () => {
      setUserBehavior(prev => ({
        ...prev,
        timeOnSite: Math.floor((Date.now() - startTime) / 1000),
        deviceType: window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop'
      }));
    };

    const interval = setInterval(updateBehavior, 1000);
    
    // Detectar patrones de interacción
    const handleScroll = () => {
      const sections = ['ai-platform', 'energy-ai', 'smart-events', 'ai-gallery'];
      const visitedSections = sections.filter(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top < window.innerHeight && rect.bottom > 0;
        }
        return false;
      });
      
      setUserBehavior(prev => ({
        ...prev,
        sectionsVisited: [...new Set([...prev.sectionsVisited, ...visitedSections])],
        interestLevel: visitedSections.length > 2 ? 'high' : visitedSections.length > 1 ? 'medium' : 'low'
      }));
    };

    window.addEventListener('scroll', handleScroll);
    updateBehavior();

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Generar sugerencias inteligentes basadas en comportamiento
  useEffect(() => {
    const generateSuggestions = () => {
      const newSuggestions: SmartSuggestion[] = [];

      // Sugerencia basada en tiempo en sitio
      if (userBehavior.timeOnSite > 30 && userBehavior.interestLevel === 'low') {
        newSuggestions.push({
          id: 'engagement-boost',
          type: 'action',
          title: '¿Necesitas ayuda específica?',
          description: 'Nuestro asistente IA puede ayudarte a encontrar exactamente lo que buscas',
          priority: 3,
          icon: MessageSquare,
          action: () => window.scrollTo({ top: 0, behavior: 'smooth' })
        });
      }

      // Sugerencia basada en secciones visitadas
      if (userBehavior.sectionsVisited.includes('smart-events') && userBehavior.interestLevel === 'high') {
        newSuggestions.push({
          id: 'event-consultation',
          type: 'service',
          title: 'Consulta Personalizada de Eventos',
          description: 'Basado en tu interés, podemos crear una propuesta específica para tu evento',
          priority: 5,
          icon: Target,
          action: () => document.getElementById('ai-gallery')?.scrollIntoView({ behavior: 'smooth' })
        });
      }

      // Sugerencia basada en dispositivo
      if (userBehavior.deviceType === 'mobile' && userBehavior.timeOnSite > 20) {
        newSuggestions.push({
          id: 'mobile-contact',
          type: 'contact',
          title: 'Contacto Rápido',
          description: '¿Prefieres WhatsApp para una consulta rápida?',
          priority: 4,
          icon: MessageSquare,
          action: () => {
            const phoneNumber = '573014306991';
            const message = encodeURIComponent('Hola, vi su página web y me interesa conocer más sobre sus servicios para eventos masivos');
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
          }
        });
      }

      // Sugerencia basada en patrón de navegación
      if (userBehavior.sectionsVisited.length > 2) {
        newSuggestions.push({
          id: 'comprehensive-solution',
          type: 'info',
          title: 'Solución Integral',
          description: 'Veo que te interesan varios aspectos. Te podemos ofrecer un paquete completo',
          priority: 6,
          icon: Lightbulb,
          action: () => {
            // Scroll to contact form
            const contactSection = document.querySelector('section:last-of-type');
            contactSection?.scrollIntoView({ behavior: 'smooth' });
          }
        });
      }

      // Sugerencia de urgencia (si pasa mucho tiempo)
      if (userBehavior.timeOnSite > 120) {
        newSuggestions.push({
          id: 'urgency-detection',
          type: 'action',
          title: '¿Tienes un evento próximo?',
          description: 'Si tienes un evento en las próximas semanas, podemos acelerar el proceso',
          priority: 7,
          icon: Clock,
          action: () => {
            const phoneNumber = '573014306991';
            const message = encodeURIComponent('URGENTE: Tengo un evento próximo y necesito servicios eléctricos');
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
          }
        });
      }

      setSuggestions(newSuggestions.sort((a, b) => b.priority - a.priority).slice(0, 3));
    };

    generateSuggestions();
  }, [userBehavior]);

  // Mostrar inteligencia después de cierto tiempo
  useEffect(() => {
    if (userBehavior.timeOnSite > 15 && suggestions.length > 0) {
      const timer = setTimeout(() => setShowIntelligence(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [userBehavior.timeOnSite, suggestions.length]);

  if (!showIntelligence || suggestions.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.9 }}
      className="fixed bottom-4 right-4 z-50 max-w-sm"
    >
      <div className="bg-black/90 backdrop-blur-xl border border-amber-400/20 rounded-2xl p-4 shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full flex items-center justify-center">
              <Brain className="w-3 h-3 text-black" />
            </div>
            <span className="text-amber-400 text-sm font-light tracking-wider">IA ASISTENTE</span>
          </div>
          <button
            onClick={() => setShowIntelligence(false)}
            className="text-white/50 hover:text-white transition-colors"
          >
            ×
          </button>
        </div>

        <div className="space-y-3">
          <p className="text-white/80 text-xs font-light">
            Basado en tu navegación, tengo algunas sugerencias:
          </p>

          <AnimatePresence>
            {suggestions.map((suggestion, index) => (
              <motion.div
                key={suggestion.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 bg-white/5 border border-white/10 rounded-lg hover:border-amber-400/30 transition-all duration-300 cursor-pointer"
                onClick={suggestion.action}
              >
                <div className="flex items-start space-x-3">
                  <suggestion.icon className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-white text-sm font-light mb-1">{suggestion.title}</h4>
                    <p className="text-white/60 text-xs leading-relaxed">{suggestion.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

interface SmartFormIntelligenceProps {
  formType: 'contact' | 'quote' | 'event';
  onIntelligenceUpdate: (data: any) => void;
}

export function SmartFormIntelligence({ formType, onIntelligenceUpdate }: SmartFormIntelligenceProps) {
  const [formIntelligence, setFormIntelligence] = useState({
    autoComplete: {},
    suggestions: [],
    validation: {},
    personalization: {}
  });

  const getSmartFields = () => {
    switch (formType) {
      case 'event':
        return {
          name: { placeholder: 'Nombre del organizador', required: true },
          email: { placeholder: 'Email de contacto principal', required: true },
          phone: { placeholder: '+57 300 123 4567', required: false },
          eventType: { placeholder: 'Tipo de evento (Carnaval, Concierto, Festival...)', required: true },
          date: { placeholder: 'Fecha del evento', required: true },
          location: { placeholder: 'Ubicación del evento', required: true },
          attendees: { placeholder: 'Número estimado de asistentes', required: true },
          power: { placeholder: 'Potencia estimada requerida (KW)', required: false },
          message: { placeholder: 'Detalles adicionales del evento...', required: false }
        };
      case 'quote':
        return {
          name: { placeholder: 'Nombre completo', required: true },
          email: { placeholder: 'Email corporativo', required: true },
          phone: { placeholder: '+57 300 123 4567', required: true },
          company: { placeholder: 'Nombre de la empresa', required: false },
          service: { placeholder: 'Tipo de servicio requerido', required: true },
          budget: { placeholder: 'Presupuesto estimado', required: false },
          timeline: { placeholder: 'Timeline del proyecto', required: true },
          message: { placeholder: 'Descripción detallada del proyecto...', required: true }
        };
      default:
        return {
          name: { placeholder: 'Tu nombre completo', required: true },
          email: { placeholder: 'tu@email.com', required: true },
          phone: { placeholder: '+57 300 123 4567', required: false },
          message: { placeholder: '¿En qué podemos ayudarte?', required: true }
        };
    }
  };

  return {
    fields: getSmartFields(),
    intelligence: formIntelligence,
    updateIntelligence: setFormIntelligence
  };
}

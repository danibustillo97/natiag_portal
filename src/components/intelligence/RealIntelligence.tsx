"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Zap, MessageSquare, TrendingUp, Clock, Target, Lightbulb, CheckCircle, Phone, Mail, MapPin } from 'lucide-react';

interface UserBehavior {
  timeOnSite: number;
  sectionsVisited: string[];
  interactionPattern: 'explorer' | 'focused' | 'comparison' | 'urgent';
  deviceType: 'mobile' | 'desktop' | 'tablet';
  interestLevel: 'low' | 'medium' | 'high' | 'very-high';
  lastAction: string;
  scrollDepth: number;
}

interface SmartResponse {
  id: string;
  type: 'suggestion' | 'contact' | 'info' | 'action';
  title: string;
  description: string;
  priority: number;
  icon: any;
  action?: () => void;
  data?: any;
}

export function RealIntelligence() {
  const [userBehavior, setUserBehavior] = useState<UserBehavior>({
    timeOnSite: 0,
    sectionsVisited: [],
    interactionPattern: 'explorer',
    deviceType: 'desktop',
    interestLevel: 'low',
    lastAction: '',
    scrollDepth: 0
  });

  const [responses, setResponses] = useState<SmartResponse[]>([]);
  const [showIntelligence, setShowIntelligence] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Analizar comportamiento del usuario en tiempo real
  useEffect(() => {
    const startTime = Date.now();
    
    const updateBehavior = () => {
      setUserBehavior(prev => ({
        ...prev,
        timeOnSite: Math.floor((Date.now() - startTime) / 1000),
        deviceType: window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop',
        scrollDepth: Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)
      }));
    };

    const interval = setInterval(updateBehavior, 5000); // Reducido de 1000ms a 5000ms
    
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
        interestLevel: visitedSections.length > 2 ? 'high' : visitedSections.length > 1 ? 'medium' : 'low',
        scrollDepth: Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)
      }));
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setUserBehavior(prev => ({
        ...prev,
        lastAction: target.textContent || 'click',
        interactionPattern: prev.sectionsVisited.length > 2 ? 'comparison' : 'focused'
      }));
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('click', handleClick);
    updateBehavior();

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  // Generar respuestas inteligentes basadas en comportamiento real
  useEffect(() => {
    const generateResponses = () => {
      setIsAnalyzing(true);
      
      setTimeout(() => {
        const newResponses: SmartResponse[] = [];

        // Respuesta basada en tiempo en sitio
        if (userBehavior.timeOnSite > 30 && userBehavior.interestLevel === 'low') {
          newResponses.push({
            id: 'engagement-boost',
            type: 'suggestion',
            title: '¿Necesitas ayuda específica?',
            description: 'Veo que llevas tiempo aquí. ¿Te ayudo a encontrar exactamente lo que buscas?',
            priority: 3,
            icon: MessageSquare,
            action: () => {
              const phoneNumber = '573014306991';
              const message = encodeURIComponent('Hola, llevo tiempo en su página web y me interesa conocer más sobre sus servicios eléctricos para eventos masivos');
              window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
            }
          });
        }

        // Respuesta basada en secciones visitadas
        if (userBehavior.sectionsVisited.includes('smart-events') && userBehavior.interestLevel === 'high') {
          newResponses.push({
            id: 'event-consultation',
            type: 'contact',
            title: 'Consulta Personalizada de Eventos',
            description: 'Veo que te interesan nuestros eventos. ¿Tienes un evento próximo? Te puedo ayudar con una propuesta específica.',
            priority: 5,
            icon: Target,
            action: () => {
              const phoneNumber = '573014306991';
              const message = encodeURIComponent('Hola, vi sus eventos realizados y me interesa una consulta personalizada para mi evento');
              window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
            }
          });
        }

        // Respuesta basada en dispositivo
        if (userBehavior.deviceType === 'mobile' && userBehavior.timeOnSite > 20) {
          newResponses.push({
            id: 'mobile-contact',
            type: 'contact',
            title: 'Contacto Rápido por WhatsApp',
            description: '¿Prefieres WhatsApp para una consulta rápida? Es más fácil desde tu móvil.',
            priority: 4,
            icon: MessageSquare,
            action: () => {
              const phoneNumber = '573014306991';
              const message = encodeURIComponent('Hola, vi su página web desde mi móvil y me interesa conocer más sobre sus servicios');
              window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
            }
          });
        }

        // Respuesta basada en patrón de navegación
        if (userBehavior.sectionsVisited.length > 2) {
          newResponses.push({
            id: 'comprehensive-solution',
            type: 'info',
            title: 'Solución Integral',
            description: 'Veo que revisaste varias secciones. Te podemos ofrecer un paquete completo para tu proyecto.',
            priority: 6,
            icon: Lightbulb,
            action: () => {
              const phoneNumber = '573014306991';
              const message = encodeURIComponent('Hola, revisé varias secciones de su página y me interesa una solución integral para mi proyecto');
              window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
            }
          });
        }

        // Respuesta de urgencia (si pasa mucho tiempo)
        if (userBehavior.timeOnSite > 120) {
          newResponses.push({
            id: 'urgency-detection',
            type: 'action',
            title: '¿Tienes un evento próximo?',
            description: 'Si tienes un evento en las próximas semanas, podemos acelerar el proceso. ¡Llamemos ahora!',
            priority: 7,
            icon: Clock,
            action: () => {
              const phoneNumber = '573014306991';
              const message = encodeURIComponent('URGENTE: Tengo un evento próximo y necesito servicios eléctricos');
              window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
            }
          });
        }

        // Respuesta basada en profundidad de scroll
        if (userBehavior.scrollDepth > 80) {
          newResponses.push({
            id: 'deep-engagement',
            type: 'contact',
            title: '¡Veo que te interesa mucho!',
            description: 'Has revisado casi toda la página. ¿Hablamos directamente sobre tu proyecto?',
            priority: 8,
            icon: Phone,
            action: () => {
              const phoneNumber = '573014306991';
              const message = encodeURIComponent('Hola, revisé toda su página web y me interesa mucho su trabajo. ¿Podemos hablar sobre mi proyecto?');
              window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
            }
          });
        }

        setResponses(newResponses.sort((a, b) => b.priority - a.priority).slice(0, 3));
        setIsAnalyzing(false);
      }, 1000);
    };

    // Generar respuestas cada 30 segundos o cuando cambie el comportamiento
    const interval = setInterval(generateResponses, 30000);
    
    // Generar respuestas inmediatamente si hay cambios significativos
    if (userBehavior.timeOnSite > 15 && userBehavior.sectionsVisited.length > 0) {
      generateResponses();
    }

    return () => clearInterval(interval);
  }, [userBehavior]);

  // Mostrar inteligencia después de cierto tiempo
  useEffect(() => {
    if (userBehavior.timeOnSite > 15 && responses.length > 0) {
      const timer = setTimeout(() => setShowIntelligence(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [userBehavior.timeOnSite, responses.length]);

  if (!showIntelligence || responses.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.9 }}
      className="fixed bottom-4 right-4 z-50 max-w-sm"
    >
      <div className="bg-black/95 backdrop-blur-xl border border-amber-400/20 rounded-2xl p-4 shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full flex items-center justify-center">
              <Brain className="w-3 h-3 text-black" />
            </div>
            <span className="text-amber-400 text-sm font-light tracking-wider">ASISTENTE INTELIGENTE</span>
          </div>
          <button
            onClick={() => setShowIntelligence(false)}
            className="text-white/50 hover:text-white transition-colors"
          >
            ×
          </button>
        </div>

        {isAnalyzing ? (
          <div className="flex items-center space-x-3 py-4">
            <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
            <span className="text-white/80 text-sm">Analizando tu comportamiento...</span>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-white/80 text-xs font-light">
              Basado en tu navegación, tengo algunas sugerencias:
            </p>

            <AnimatePresence>
              {responses.map((response, index) => (
                <motion.div
                  key={response.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 bg-white/5 border border-white/10 rounded-lg hover:border-amber-400/30 transition-all duration-300 cursor-pointer"
                  onClick={response.action}
                >
                  <div className="flex items-start space-x-3">
                    <response.icon className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-white text-sm font-light mb-1">{response.title}</h4>
                      <p className="text-white/60 text-xs leading-relaxed">{response.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Información del comportamiento */}
            <div className="mt-4 pt-3 border-t border-white/10">
              <div className="flex items-center justify-between text-xs text-white/40">
                <span>Tiempo en sitio: {Math.floor(userBehavior.timeOnSite / 60)}m {userBehavior.timeOnSite % 60}s</span>
                <span>Secciones: {userBehavior.sectionsVisited.length}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

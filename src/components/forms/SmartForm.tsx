"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SmartFormIntelligence } from '../intelligence/UserIntelligence';
import { Brain, Zap, CheckCircle, AlertCircle, Clock, Target, Users, Calendar, MapPin, DollarSign } from 'lucide-react';

interface SmartFormProps {
  formType: 'contact' | 'quote' | 'event';
  onSubmit: (data: any) => void;
  className?: string;
}

export function SmartForm({ formType, onSubmit, className = "" }: SmartFormProps) {
  const [formData, setFormData] = useState<any>({});
  const [errors, setErrors] = useState<any>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [intelligence, setIntelligence] = useState<any>({});
  const [smartSuggestions, setSmartSuggestions] = useState<string[]>([]);
  const [currentField, setCurrentField] = useState<string>('');

  const { fields, intelligence: formIntelligence, updateIntelligence } = SmartFormIntelligence({ 
    formType, 
    onIntelligenceUpdate: setIntelligence 
  });

  // Generar sugerencias inteligentes basadas en el campo actual
  const generateSmartSuggestions = (fieldName: string, value: string) => {
    const suggestions: string[] = [];
    
    switch (fieldName) {
      case 'eventType':
        suggestions.push(
          'Carnaval de Barranquilla',
          'Concierto masivo',
          'Festival de música',
          'Evento corporativo',
          'Feria comercial',
          'Celebración religiosa'
        );
        break;
      case 'location':
        suggestions.push(
          'Barranquilla',
          'Puerto Colombia',
          'Soledad',
          'Malambo',
          'Cartagena',
          'Santa Marta'
        );
        break;
      case 'service':
        suggestions.push(
          'Suministro eléctrico para eventos',
          'Iluminación profesional',
          'Mantenimiento plantas eléctricas',
          'Instalación sistemas eléctricos',
          'Consultoría energética'
        );
        break;
      case 'timeline':
        suggestions.push(
          'Urgente (1-2 semanas)',
          'Corto plazo (1 mes)',
          'Mediano plazo (2-3 meses)',
          'Largo plazo (6+ meses)'
        );
        break;
    }

    return suggestions.filter(s => 
      s.toLowerCase().includes(value.toLowerCase()) && value.length > 2
    ).slice(0, 3);
  };

  const handleInputChange = (fieldName: string, value: string) => {
    setFormData((prev: Record<string, string>) => ({ ...prev, [fieldName]: value }));
    setCurrentField(fieldName);
    
    // Generar sugerencias inteligentes
    const suggestions = generateSmartSuggestions(fieldName, value);
    setSmartSuggestions(suggestions);
    
    // Validación en tiempo real
    validateField(fieldName, value);
  };

  const validateField = (fieldName: string, value: string) => {
    const field = fields[fieldName as keyof typeof fields];
    if (!field) return;

    const newErrors = { ...errors };
    
    if (field.required && !value.trim()) {
      newErrors[fieldName] = 'Este campo es requerido';
    } else if (fieldName === 'email' && value && !/\S+@\S+\.\S+/.test(value)) {
      newErrors[fieldName] = 'Email inválido';
    } else if (fieldName === 'phone' && value && !/^\+?[\d\s-()]+$/.test(value)) {
      newErrors[fieldName] = 'Teléfono inválido';
    } else {
      delete newErrors[fieldName];
    }
    
    setErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Validar todos los campos
    const newErrors: any = {};
    Object.entries(fields).forEach(([fieldName, field]: [string, any]) => {
      if (field.required && !formData[fieldName]?.trim()) {
        newErrors[fieldName] = 'Este campo es requerido';
      }
    });
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      // Simular envío inteligente
      await new Promise(resolve => setTimeout(resolve, 2000));
      onSubmit(formData);
    }
    
    setIsSubmitting(false);
  };

  const getFieldIcon = (fieldName: string) => {
    switch (fieldName) {
      case 'name': return <Users className="w-4 h-4" />;
      case 'email': return <Zap className="w-4 h-4" />;
      case 'phone': return <Zap className="w-4 h-4" />;
      case 'eventType': return <Target className="w-4 h-4" />;
      case 'date': return <Calendar className="w-4 h-4" />;
      case 'location': return <MapPin className="w-4 h-4" />;
      case 'attendees': return <Users className="w-4 h-4" />;
      case 'budget': return <DollarSign className="w-4 h-4" />;
      case 'timeline': return <Clock className="w-4 h-4" />;
      default: return <Brain className="w-4 h-4" />;
    }
  };

  const getFormTitle = () => {
    switch (formType) {
      case 'event': return 'PLANIFICACIÓN INTELIGENTE DE EVENTOS';
      case 'quote': return 'COTIZACIÓN INTELIGENTE';
      default: return 'CONTACTO INTELIGENTE';
    }
  };

  const getFormDescription = () => {
    switch (formType) {
      case 'event': return 'Nuestro sistema IA analizará tu evento y generará una propuesta optimizada';
      case 'quote': return 'Recibe una cotización personalizada basada en tus necesidades específicas';
      default: return 'Conecta con nuestro equipo de manera inteligente y eficiente';
    }
  };

  return (
    <div className={`border border-white/10 p-8 bg-black/50 backdrop-blur-sm rounded-2xl ${className}`}>
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 border border-amber-400/20 rounded-full px-4 py-2 mb-4">
          <div className="w-1 h-1 bg-amber-400 rounded-full" />
          <span className="text-amber-400 text-xs font-light tracking-widest">FORMULARIO IA</span>
        </div>
        
        <h3 className="text-xl md:text-2xl font-thin text-white mb-2 tracking-wider">
          {getFormTitle()}
        </h3>
        <p className="text-white/50 text-sm font-light tracking-wide">
          {getFormDescription()}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {Object.entries(fields).map(([fieldName, field]: [string, any], index) => (
          <motion.div
            key={fieldName}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon(fieldName)}
                <span>{fieldName.replace(/([A-Z])/g, ' $1').trim()}</span>
                {field.required && <span className="text-amber-400">*</span>}
              </div>
            </label>

            {fieldName === 'message' ? (
              <Textarea
                name={fieldName}
                value={formData[fieldName] || ''}
                onChange={(e) => handleInputChange(fieldName, e.target.value)}
                placeholder={field.placeholder}
                rows={4}
                className={`bg-black/50 border-white/20 text-white placeholder-white/40 text-sm font-light transition-all duration-300 ${
                  errors[fieldName] ? 'border-red-400' : 'focus:border-amber-400'
                }`}
              />
            ) : (
              <Input
                name={fieldName}
                type={fieldName === 'email' ? 'email' : fieldName === 'date' ? 'date' : 'text'}
                value={formData[fieldName] || ''}
                onChange={(e) => handleInputChange(fieldName, e.target.value)}
                placeholder={field.placeholder}
                className={`bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 ${
                  errors[fieldName] ? 'border-red-400' : 'focus:border-amber-400'
                }`}
              />
            )}

            {/* Error Message */}
            <AnimatePresence>
              {errors[fieldName] && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center space-x-2 mt-2 text-red-400 text-xs"
                >
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors[fieldName]}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Smart Suggestions */}
            <AnimatePresence>
              {smartSuggestions.length > 0 && currentField === fieldName && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-2 space-y-1"
                >
                  {smartSuggestions.map((suggestion, suggestionIndex) => (
                    <motion.button
                      key={suggestionIndex}
                      type="button"
                      onClick={() => {
                        handleInputChange(fieldName, suggestion);
                        setSmartSuggestions([]);
                        setCurrentField('');
                      }}
                      className="flex items-center space-x-2 text-amber-400 text-xs hover:text-amber-300 transition-colors"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: suggestionIndex * 0.1 }}
                    >
                      <CheckCircle className="w-3 h-3" />
                      <span>{suggestion}</span>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 pt-4"
        >
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="flex-1 bg-amber-400 text-black hover:bg-amber-300 font-light h-12 text-sm tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>PROCESANDO CON IA...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Brain className="w-4 h-4" />
                <span>ENVIAR CON IA</span>
              </div>
            )}
          </Button>
          
          <Button 
            type="button"
            onClick={() => {
              const phoneNumber = '573014306991';
              const message = encodeURIComponent(`Hola, necesito información sobre ${formType === 'event' ? 'servicios para eventos masivos' : formType === 'quote' ? 'cotización de servicios eléctricos' : 'servicios de Natiag'}`);
              window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
            }}
            variant="outline"
            className="flex-1 border-white/20 text-white/80 hover:bg-white/5 h-12 text-sm font-light tracking-wider"
          >
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span>WHATSAPP IA</span>
            </div>
          </Button>
        </motion.div>
      </form>
    </div>
  );
}

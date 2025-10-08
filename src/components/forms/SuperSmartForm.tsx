"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Brain, Zap, CheckCircle, AlertCircle, Clock, Target, Users, Calendar, MapPin, DollarSign, Phone, Mail, Send, Loader2 } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  eventType: string;
  date: string;
  location: string;
  attendees: string;
  power: string;
  budget: string;
  message: string;
}

interface SmartSuggestion {
  text: string;
  type: 'location' | 'event' | 'service' | 'timeline';
}

export function SuperSmartForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    eventType: '',
    date: '',
    location: '',
    attendees: '',
    power: '',
    budget: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [smartSuggestions, setSmartSuggestions] = useState<SmartSuggestion[]>([]);
  const [currentField, setCurrentField] = useState<string>('');
  const [userBehavior, setUserBehavior] = useState({
    timeOnForm: 0,
    fieldsCompleted: 0,
    lastInteraction: Date.now()
  });

  // Analizar comportamiento del usuario en el formulario
  useEffect(() => {
    const startTime = Date.now();
    
    const updateBehavior = () => {
      const completedFields = Object.values(formData).filter(value => value.trim() !== '').length;
      setUserBehavior(prev => ({
        ...prev,
        timeOnForm: Math.floor((Date.now() - startTime) / 1000),
        fieldsCompleted: completedFields
      }));
    };

    const interval = setInterval(updateBehavior, 1000);
    updateBehavior();

    return () => clearInterval(interval);
  }, [formData]);

  // Generar sugerencias inteligentes
  const generateSmartSuggestions = (fieldName: string, value: string): SmartSuggestion[] => {
    const suggestions: SmartSuggestion[] = [];
    
    switch (fieldName) {
      case 'eventType':
        suggestions.push(
          { text: 'Carnaval de Barranquilla', type: 'event' },
          { text: 'Concierto masivo', type: 'event' },
          { text: 'Festival de música', type: 'event' },
          { text: 'Evento corporativo', type: 'event' },
          { text: 'Feria comercial', type: 'event' },
          { text: 'Celebración religiosa', type: 'event' }
        );
        break;
      case 'location':
        suggestions.push(
          { text: 'Barranquilla', type: 'location' },
          { text: 'Puerto Colombia', type: 'location' },
          { text: 'Soledad', type: 'location' },
          { text: 'Malambo', type: 'location' },
          { text: 'Cartagena', type: 'location' },
          { text: 'Santa Marta', type: 'location' }
        );
        break;
      case 'budget':
        suggestions.push(
          { text: 'Menos de $5,000,000', type: 'service' },
          { text: '$5,000,000 - $15,000,000', type: 'service' },
          { text: '$15,000,000 - $50,000,000', type: 'service' },
          { text: 'Más de $50,000,000', type: 'service' }
        );
        break;
    }

    return suggestions.filter(s => 
      s.text.toLowerCase().includes(value.toLowerCase()) && value.length > 2
    ).slice(0, 3);
  };

  const handleInputChange = (fieldName: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
    setCurrentField(fieldName);
    
    // Generar sugerencias inteligentes
    const suggestions = generateSmartSuggestions(fieldName, value);
    setSmartSuggestions(suggestions);
    
    // Validación en tiempo real
    validateField(fieldName, value);
    
    // Actualizar comportamiento
    setUserBehavior(prev => ({
      ...prev,
      lastInteraction: Date.now()
    }));
  };

  const validateField = (fieldName: keyof FormData, value: string) => {
    const newErrors = { ...errors };
    
    switch (fieldName) {
      case 'name':
        if (!value.trim()) newErrors.name = 'Nombre requerido';
        else if (value.length < 2) newErrors.name = 'Nombre muy corto';
        else delete newErrors.name;
        break;
      case 'email':
        if (!value.trim()) newErrors.email = 'Email requerido';
        else if (!/\S+@\S+\.\S+/.test(value)) newErrors.email = 'Email inválido';
        else delete newErrors.email;
        break;
      case 'phone':
        if (value && !/^\+?[\d\s-()]+$/.test(value)) newErrors.phone = 'Teléfono inválido';
        else delete newErrors.phone;
        break;
      case 'eventType':
        if (!value.trim()) newErrors.eventType = 'Tipo de evento requerido';
        else delete newErrors.eventType;
        break;
      case 'date':
        if (!value.trim()) newErrors.date = 'Fecha requerida';
        else delete newErrors.date;
        break;
      case 'location':
        if (!value.trim()) newErrors.location = 'Ubicación requerida';
        else delete newErrors.location;
        break;
      case 'attendees':
        if (!value.trim()) newErrors.attendees = 'Número de asistentes requerido';
        else if (isNaN(Number(value)) || Number(value) < 1) newErrors.attendees = 'Número inválido';
        else delete newErrors.attendees;
        break;
    }
    
    setErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validar todos los campos requeridos
    const requiredFields: (keyof FormData)[] = ['name', 'email', 'eventType', 'date', 'location', 'attendees'];
    const newErrors: Partial<FormData> = {};
    
    requiredFields.forEach(field => {
      if (!formData[field]?.trim()) {
        newErrors[field] = 'Este campo es requerido';
      }
    });
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      try {
        // Simular envío a servidor
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Enviar a n8n o API
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            userBehavior,
            timestamp: new Date().toISOString(),
            source: 'smart-form'
          })
        });

        if (response.ok) {
          setIsSuccess(true);
          
          // Enviar también por WhatsApp
          const phoneNumber = '573014306991';
          const message = encodeURIComponent(
            `Nueva cotización desde la web:\n\n` +
            `Nombre: ${formData.name}\n` +
            `Email: ${formData.email}\n` +
            `Teléfono: ${formData.phone}\n` +
            `Evento: ${formData.eventType}\n` +
            `Fecha: ${formData.date}\n` +
            `Ubicación: ${formData.location}\n` +
            `Asistentes: ${formData.attendees}\n` +
            `Presupuesto: ${formData.budget}\n` +
            `Mensaje: ${formData.message}`
          );
          
          // Abrir WhatsApp después de 1 segundo
          setTimeout(() => {
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
          }, 1000);
        }
      } catch (error) {
        console.error('Error submitting form:', error);
        // Fallback: enviar por WhatsApp directamente
        const phoneNumber = '573014306991';
        const message = encodeURIComponent(
          `Nueva cotización desde la web:\n\n` +
          `Nombre: ${formData.name}\n` +
          `Email: ${formData.email}\n` +
          `Teléfono: ${formData.phone}\n` +
          `Evento: ${formData.eventType}\n` +
          `Fecha: ${formData.date}\n` +
          `Ubicación: ${formData.location}\n` +
          `Asistentes: ${formData.attendees}\n` +
          `Presupuesto: ${formData.budget}\n` +
          `Mensaje: ${formData.message}`
        );
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
      }
    }
    
    setIsSubmitting(false);
  };

  const getFieldIcon = (fieldName: keyof FormData) => {
    switch (fieldName) {
      case 'name': return <Users className="w-4 h-4" />;
      case 'email': return <Mail className="w-4 h-4" />;
      case 'phone': return <Phone className="w-4 h-4" />;
      case 'eventType': return <Target className="w-4 h-4" />;
      case 'date': return <Calendar className="w-4 h-4" />;
      case 'location': return <MapPin className="w-4 h-4" />;
      case 'attendees': return <Users className="w-4 h-4" />;
      case 'budget': return <DollarSign className="w-4 h-4" />;
      default: return <Brain className="w-4 h-4" />;
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border border-amber-400/20 p-8 bg-black/50 backdrop-blur-sm rounded-2xl text-center"
      >
        <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-black" />
        </div>
        <h3 className="text-2xl font-light text-white mb-4 tracking-wider">
          ¡COTIZACIÓN ENVIADA!
        </h3>
        <p className="text-white/60 text-sm font-light tracking-wide mb-6">
          Tu solicitud ha sido enviada exitosamente. Te contactaremos en menos de 2 horas.
        </p>
        <div className="text-amber-400 text-xs font-light tracking-widest">
          REDIRIGIENDO A WHATSAPP...
        </div>
      </motion.div>
    );
  }

  return (
    <div className="border border-white/10 p-8 bg-black/50 backdrop-blur-sm rounded-2xl">
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 border border-amber-400/20 rounded-full px-4 py-2 mb-4">
          <div className="w-1 h-1 bg-amber-400 rounded-full animate-pulse" />
          <span className="text-amber-400 text-xs font-light tracking-widest">FORMULARIO INTELIGENTE</span>
        </div>
        
        <h3 className="text-xl md:text-2xl font-thin text-white mb-2 tracking-wider">
          COTIZACIÓN PERSONALIZADA
        </h3>
        <p className="text-white/50 text-sm font-light tracking-wide">
          Completa el formulario y recibe una propuesta personalizada en menos de 2 horas
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información Personal */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('name')}
                <span>Nombre Completo *</span>
              </div>
            </label>
            <Input
              name="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Tu nombre completo"
              className={`bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 ${
                errors.name ? 'border-red-400' : 'focus:border-amber-400'
              }`}
            />
            {errors.name && (
              <div className="flex items-center space-x-2 mt-2 text-red-400 text-xs">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.name}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('email')}
                <span>Email *</span>
              </div>
            </label>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="tu@email.com"
              className={`bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 ${
                errors.email ? 'border-red-400' : 'focus:border-amber-400'
              }`}
            />
            {errors.email && (
              <div className="flex items-center space-x-2 mt-2 text-red-400 text-xs">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.email}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('phone')}
                <span>Teléfono</span>
              </div>
            </label>
            <Input
              name="phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+57 301 430 6991"
              className={`bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 ${
                errors.phone ? 'border-red-400' : 'focus:border-amber-400'
              }`}
            />
            {errors.phone && (
              <div className="flex items-center space-x-2 mt-2 text-red-400 text-xs">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.phone}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('eventType')}
                <span>Tipo de Evento *</span>
              </div>
            </label>
            <Input
              name="eventType"
              value={formData.eventType}
              onChange={(e) => handleInputChange('eventType', e.target.value)}
              placeholder="Carnaval, Concierto, Festival..."
              className={`bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 ${
                errors.eventType ? 'border-red-400' : 'focus:border-amber-400'
              }`}
            />
            {errors.eventType && (
              <div className="flex items-center space-x-2 mt-2 text-red-400 text-xs">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.eventType}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('date')}
                <span>Fecha del Evento *</span>
              </div>
            </label>
            <Input
              name="date"
              type="date"
              value={formData.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
              className={`bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 ${
                errors.date ? 'border-red-400' : 'focus:border-amber-400'
              }`}
            />
            {errors.date && (
              <div className="flex items-center space-x-2 mt-2 text-red-400 text-xs">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.date}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('location')}
                <span>Ubicación *</span>
              </div>
            </label>
            <Input
              name="location"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="Barranquilla, Puerto Colombia..."
              className={`bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 ${
                errors.location ? 'border-red-400' : 'focus:border-amber-400'
              }`}
            />
            {errors.location && (
              <div className="flex items-center space-x-2 mt-2 text-red-400 text-xs">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.location}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('attendees')}
                <span>Número de Asistentes *</span>
              </div>
            </label>
            <Input
              name="attendees"
              type="number"
              value={formData.attendees}
              onChange={(e) => handleInputChange('attendees', e.target.value)}
              placeholder="1000, 5000, 10000..."
              className={`bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 ${
                errors.attendees ? 'border-red-400' : 'focus:border-amber-400'
              }`}
            />
            {errors.attendees && (
              <div className="flex items-center space-x-2 mt-2 text-red-400 text-xs">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.attendees}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('budget')}
                <span>Presupuesto Estimado</span>
              </div>
            </label>
            <Input
              name="budget"
              value={formData.budget}
              onChange={(e) => handleInputChange('budget', e.target.value)}
              placeholder="Menos de $5M, $5M-$15M..."
              className="bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 focus:border-amber-400"
            />
          </div>
        </div>

        <div>
          <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
            <div className="flex items-center space-x-2">
              <Brain className="w-4 h-4" />
              <span>Detalles Adicionales</span>
            </div>
          </label>
          <Textarea
            name="message"
            value={formData.message}
            onChange={(e) => handleInputChange('message', e.target.value)}
            placeholder="Describe tu evento, necesidades especiales, equipos requeridos..."
            rows={4}
            className="bg-black/50 border-white/20 text-white placeholder-white/40 text-sm font-light transition-all duration-300 focus:border-amber-400"
          />
        </div>

        {/* Smart Suggestions */}
        <AnimatePresence>
          {smartSuggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-2"
            >
              <p className="text-amber-400 text-xs font-light tracking-wider">SUGERENCIAS INTELIGENTES:</p>
              {smartSuggestions.map((suggestion, index) => (
                <motion.button
                  key={index}
                  type="button"
                  onClick={() => {
                    handleInputChange(currentField as keyof FormData, suggestion.text);
                    setSmartSuggestions([]);
                    setCurrentField('');
                  }}
                  className="flex items-center space-x-2 text-amber-400 text-xs hover:text-amber-300 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle className="w-3 h-3" />
                  <span>{suggestion.text}</span>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit Button */}
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-amber-400 to-yellow-400 text-black hover:from-amber-300 hover:to-yellow-300 font-light h-12 text-sm tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <div className="flex items-center space-x-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>ENVIANDO COTIZACIÓN...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Send className="w-4 h-4" />
              <span>ENVIAR COTIZACIÓN GRATIS</span>
            </div>
          )}
        </Button>

        {/* Progress Indicator */}
        <div className="text-center">
          <div className="text-white/40 text-xs font-light tracking-wide mb-2">
            PROGRESO: {userBehavior.fieldsCompleted}/8 campos completados
          </div>
          <div className="w-full bg-white/10 rounded-full h-1">
            <div 
              className="bg-gradient-to-r from-amber-400 to-yellow-400 h-1 rounded-full transition-all duration-300"
              style={{ width: `${(userBehavior.fieldsCompleted / 8) * 100}%` }}
            />
          </div>
        </div>
      </form>
    </div>
  );
}

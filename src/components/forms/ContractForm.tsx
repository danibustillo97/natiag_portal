"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { 
  Brain, Zap, CheckCircle, AlertCircle, Clock, Target, Users, Calendar, 
  MapPin, DollarSign, Phone, Mail, Send, Loader2, FileText, Shield, 
  Award, Download, Eye, Star, TrendingUp, Building, CreditCard 
} from 'lucide-react';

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
  contractType: string;
  paymentTerms: string;
  warranty: string;
}

interface ContractBenefit {
  icon: any;
  title: string;
  description: string;
  highlight?: boolean;
}

export function ContractForm() {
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
    message: '',
    contractType: '',
    paymentTerms: '',
    warranty: ''
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [userBehavior, setUserBehavior] = useState({
    timeOnForm: 0,
    fieldsCompleted: 0,
    lastInteraction: Date.now()
  });

  const contractBenefits: ContractBenefit[] = [
    {
      icon: Shield,
      title: "Garantía Total",
      description: "Garantía completa de 12 meses en todos nuestros servicios",
      highlight: true
    },
    {
      icon: Award,
      title: "Certificación Técnica",
      description: "Personal certificado y equipos de última generación",
      highlight: true
    },
    {
      icon: Clock,
      title: "Respuesta 24/7",
      description: "Soporte técnico disponible las 24 horas durante el evento",
      highlight: true
    },
    {
      icon: FileText,
      title: "Contrato Digital",
      description: "Contrato digital firmado electrónicamente al instante",
      highlight: false
    },
    {
      icon: CreditCard,
      title: "Pagos Flexibles",
      description: "Opciones de pago: 50% anticipo, 50% al finalizar",
      highlight: false
    },
    {
      icon: TrendingUp,
      title: "Ahorro Garantizado",
      description: "Optimización energética que reduce costos hasta 30%",
      highlight: false
    }
  ];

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

    const interval = setInterval(updateBehavior, 2000);
    updateBehavior();

    return () => clearInterval(interval);
  }, [formData]);

  const handleInputChange = (fieldName: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
    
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
        
        // Enviar a API
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            userBehavior,
            timestamp: new Date().toISOString(),
            source: 'contract-form'
          })
        });

        if (response.ok) {
          setIsSuccess(true);
          
          // Enviar también por WhatsApp
          const phoneNumber = '573014306991';
          const message = encodeURIComponent(
            `Nueva cotización con contrato desde la web:\n\n` +
            `Nombre: ${formData.name}\n` +
            `Email: ${formData.email}\n` +
            `Teléfono: ${formData.phone}\n` +
            `Empresa: ${formData.company}\n` +
            `Evento: ${formData.eventType}\n` +
            `Fecha: ${formData.date}\n` +
            `Ubicación: ${formData.location}\n` +
            `Asistentes: ${formData.attendees}\n` +
            `Presupuesto: ${formData.budget}\n` +
            `Tipo de Contrato: ${formData.contractType}\n` +
            `Términos de Pago: ${formData.paymentTerms}\n` +
            `Garantía: ${formData.warranty}\n` +
            `Mensaje: ${formData.message}`
          );
          
          // Abrir WhatsApp después de 1 segundo
          setTimeout(() => {
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
          }, 1000);
        }
      } catch (error) {
        console.error('Error submitting form:', error);
      }
    }
    
    setIsSubmitting(false);
  };

  const getFieldIcon = (fieldName: keyof FormData) => {
    switch (fieldName) {
      case 'name': return <Users className="w-4 h-4" />;
      case 'email': return <Mail className="w-4 h-4" />;
      case 'phone': return <Phone className="w-4 h-4" />;
      case 'company': return <Building className="w-4 h-4" />;
      case 'eventType': return <Target className="w-4 h-4" />;
      case 'date': return <Calendar className="w-4 h-4" />;
      case 'location': return <MapPin className="w-4 h-4" />;
      case 'attendees': return <Users className="w-4 h-4" />;
      case 'budget': return <DollarSign className="w-4 h-4" />;
      case 'contractType': return <FileText className="w-4 h-4" />;
      case 'paymentTerms': return <CreditCard className="w-4 h-4" />;
      case 'warranty': return <Shield className="w-4 h-4" />;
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
          ¡CONTRATO ENVIADO!
        </h3>
        <p className="text-white/60 text-sm font-light tracking-wide mb-6">
          Tu solicitud con contrato ha sido enviada exitosamente. Te contactaremos en menos de 2 horas con la propuesta contractual.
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
          <span className="text-amber-400 text-xs font-light tracking-widest">CONTRATO INTELIGENTE</span>
        </div>
        
        <h3 className="text-xl md:text-2xl font-thin text-white mb-2 tracking-wider">
          COTIZACIÓN CON CONTRATO
        </h3>
        <p className="text-white/50 text-sm font-light tracking-wide">
          Completa el formulario y recibe un contrato digital personalizado con garantías
        </p>
      </div>

      {/* Contract Benefits */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {contractBenefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-lg border ${
              benefit.highlight 
                ? 'border-amber-400/30 bg-amber-400/5' 
                : 'border-white/10 bg-white/5'
            }`}
          >
            <div className="flex items-center space-x-3 mb-2">
              <benefit.icon className={`w-5 h-5 ${benefit.highlight ? 'text-amber-400' : 'text-white/60'}`} />
              <h4 className={`text-sm font-light ${benefit.highlight ? 'text-amber-400' : 'text-white/80'}`}>
                {benefit.title}
              </h4>
            </div>
            <p className="text-white/50 text-xs leading-relaxed">
              {benefit.description}
            </p>
          </motion.div>
        ))}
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
          </div>

          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('company')}
                <span>Empresa</span>
              </div>
            </label>
            <Input
              name="company"
              value={formData.company}
              onChange={(e) => handleInputChange('company', e.target.value)}
              placeholder="Nombre de la empresa"
              className="bg-black/50 border-white/20 text-white placeholder-white/40 h-10 text-sm font-light transition-all duration-300 focus:border-amber-400"
            />
          </div>
        </div>

        {/* Información del Evento */}
        <div className="grid md:grid-cols-2 gap-4">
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
          </div>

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
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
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
          </div>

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
          </div>
        </div>

        {/* Información Contractual */}
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('contractType')}
                <span>Tipo de Contrato</span>
              </div>
            </label>
            <select
              name="contractType"
              value={formData.contractType}
              onChange={(e) => handleInputChange('contractType', e.target.value)}
              className="bg-black/50 border-white/20 text-white h-10 text-sm font-light transition-all duration-300 focus:border-amber-400 rounded-md px-3 w-full"
            >
              <option value="">Seleccionar...</option>
              <option value="evento-masivo">Evento Masivo</option>
              <option value="concierto">Concierto</option>
              <option value="festival">Festival</option>
              <option value="corporativo">Evento Corporativo</option>
              <option value="mantenimiento">Mantenimiento Industrial</option>
            </select>
          </div>

          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('paymentTerms')}
                <span>Términos de Pago</span>
              </div>
            </label>
            <select
              name="paymentTerms"
              value={formData.paymentTerms}
              onChange={(e) => handleInputChange('paymentTerms', e.target.value)}
              className="bg-black/50 border-white/20 text-white h-10 text-sm font-light transition-all duration-300 focus:border-amber-400 rounded-md px-3 w-full"
            >
              <option value="">Seleccionar...</option>
              <option value="50-50">50% anticipo, 50% al finalizar</option>
              <option value="30-70">30% anticipo, 70% al finalizar</option>
              <option value="100">Pago completo al finalizar</option>
              <option value="mensual">Pago mensual</option>
            </select>
          </div>

          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                {getFieldIcon('warranty')}
                <span>Garantía</span>
              </div>
            </label>
            <select
              name="warranty"
              value={formData.warranty}
              onChange={(e) => handleInputChange('warranty', e.target.value)}
              className="bg-black/50 border-white/20 text-white h-10 text-sm font-light transition-all duration-300 focus:border-amber-400 rounded-md px-3 w-full"
            >
              <option value="">Seleccionar...</option>
              <option value="12-meses">12 meses</option>
              <option value="24-meses">24 meses</option>
              <option value="36-meses">36 meses</option>
              <option value="personalizada">Personalizada</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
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

          <div>
            <label className="block text-white/80 text-sm font-light mb-2 tracking-wide uppercase">
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>Potencia Estimada</span>
              </div>
            </label>
            <Input
              name="power"
              value={formData.power}
              onChange={(e) => handleInputChange('power', e.target.value)}
              placeholder="100KW, 500KW, 1MW..."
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
            placeholder="Describe tu evento, necesidades especiales, equipos requeridos, términos específicos del contrato..."
            rows={4}
            className="bg-black/50 border-white/20 text-white placeholder-white/40 text-sm font-light transition-all duration-300 focus:border-amber-400"
          />
        </div>

        {/* Submit Button */}
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-amber-400 to-yellow-400 text-black hover:from-amber-300 hover:to-yellow-300 font-light h-12 text-sm tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <div className="flex items-center space-x-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>GENERANDO CONTRATO...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>GENERAR CONTRATO DIGITAL</span>
            </div>
          )}
        </Button>

        {/* Progress Indicator */}
        <div className="text-center">
          <div className="text-white/40 text-xs font-light tracking-wide mb-2">
            PROGRESO: {userBehavior.fieldsCompleted}/12 campos completados
          </div>
          <div className="w-full bg-white/10 rounded-full h-1">
            <div 
              className="bg-gradient-to-r from-amber-400 to-yellow-400 h-1 rounded-full transition-all duration-300"
              style={{ width: `${(userBehavior.fieldsCompleted / 12) * 100}%` }}
            />
          </div>
        </div>
      </form>
    </div>
  );
}

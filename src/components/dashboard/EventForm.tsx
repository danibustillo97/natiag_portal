"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Users, DollarSign, FileText, AlertCircle, Sparkles } from "lucide-react";
import { EventTemplates } from "./EventTemplates";

interface EventFormProps {
  event?: any;
  onSave: (event: any) => void;
  onCancel: () => void;
  loading?: boolean;
}

interface Client {
  id: string;
  name: string;
  company: string | null;
}

export function EventForm({ event, onSave, onCancel, loading = false }: EventFormProps) {
  const [clients, setClients] = useState<Client[]>([]);
  const [showTemplates, setShowTemplates] = useState(false);
  const [formData, setFormData] = useState({
    name: event?.name || '',
    description: event?.description || '',
    event_date: event?.event_date || '',
    event_time: event?.event_time || '',
    location: event?.location || '',
    capacity: event?.capacity || '',
    status: event?.status || 'planning',
    event_type: event?.event_type || 'other',
    budget: event?.budget || '',
    client_id: event?.client_id || ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await fetch('/api/clients');
      if (response.ok) {
        const data = await response.json();
        setClients(data);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre del evento es requerido';
    }

    if (!formData.event_date) {
      newErrors.event_date = 'La fecha del evento es requerida';
    } else {
      const eventDate = new Date(formData.event_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (eventDate < today) {
        newErrors.event_date = 'La fecha del evento no puede ser en el pasado';
      }
    }

    if (!formData.location.trim()) {
      newErrors.location = 'La ubicación es requerida';
    }

    if (!formData.client_id) {
      newErrors.client_id = 'Debe seleccionar un cliente';
    }

    if (formData.capacity && (isNaN(Number(formData.capacity)) || Number(formData.capacity) < 0)) {
      newErrors.capacity = 'La capacidad debe ser un número válido';
    }

    if (formData.budget && (isNaN(Number(formData.budget)) || Number(formData.budget) < 0)) {
      newErrors.budget = 'El presupuesto debe ser un número válido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const eventData = {
        ...formData,
        capacity: formData.capacity ? Number(formData.capacity) : null,
        budget: formData.budget ? Number(formData.budget) : null,
        event_date: formData.event_date,
        event_time: formData.event_time || null
      };
      onSave(eventData);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleUseTemplate = (template: any) => {
    setFormData(prev => ({
      ...prev,
      name: template.name,
      description: template.description,
      event_type: template.event_type,
      capacity: template.default_capacity.toString(),
      budget: template.estimated_budget.toString()
    }));
    setShowTemplates(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "confirmed": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "in_progress": return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "completed": return "bg-gray-500/20 text-gray-400 border-gray-500/30";
      case "cancelled": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "planning": return "En Planificación";
      case "confirmed": return "Confirmado";
      case "in_progress": return "En Progreso";
      case "completed": return "Completado";
      case "cancelled": return "Cancelado";
      default: return status;
    }
  };

  if (showTemplates) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Plantillas de Eventos</h1>
            <Button 
              variant="outline" 
              onClick={() => setShowTemplates(false)}
              className="border-gray-600 text-white hover:bg-gray-800"
            >
              Volver al formulario
            </Button>
          </div>
          <EventTemplates onUseTemplate={handleUseTemplate} />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <Card className="border-white/10 bg-gray-900">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {event ? 'Editar Evento' : 'Nuevo Evento'}
              </CardTitle>
              <CardDescription>
                {event ? 'Modifica la información del evento' : 'Planifica un nuevo evento para la empresa'}
              </CardDescription>
            </div>
            {!event && (
              <Button
                variant="outline"
                onClick={() => setShowTemplates(true)}
                className="border-blue-600 text-blue-400 hover:bg-blue-900/20"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Usar Plantilla
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Información básica */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Información Básica
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre del Evento *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="bg-gray-800 border-gray-600 text-white"
                    placeholder="Ej: Festival de Música Electrónica"
                  />
                  {errors.name && (
                    <div className="flex items-center gap-1 text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      {errors.name}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="client_id">Cliente *</Label>
                  <Select value={formData.client_id} onValueChange={(value) => handleChange('client_id', value)}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue placeholder="Seleccionar cliente" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      {clients.map((client) => (
                        <SelectItem key={client.id} value={client.id}>
                          {client.name} {client.company && `- ${client.company}`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.client_id && (
                    <div className="flex items-center gap-1 text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      {errors.client_id}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows={3}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="Describe los detalles del evento..."
                />
              </div>
            </div>

            {/* Fecha y ubicación */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Fecha y Ubicación
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="event_date">Fecha del Evento *</Label>
                  <Input
                    id="event_date"
                    type="date"
                    value={formData.event_date}
                    onChange={(e) => handleChange('event_date', e.target.value)}
                    className="bg-gray-800 border-gray-600 text-white"
                  />
                  {errors.event_date && (
                    <div className="flex items-center gap-1 text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      {errors.event_date}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="event_time">Hora del Evento</Label>
                  <Input
                    id="event_time"
                    type="time"
                    value={formData.event_time}
                    onChange={(e) => handleChange('event_time', e.target.value)}
                    className="bg-gray-800 border-gray-600 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="capacity">Capacidad</Label>
                  <Input
                    id="capacity"
                    type="number"
                    value={formData.capacity}
                    onChange={(e) => handleChange('capacity', e.target.value)}
                    className="bg-gray-800 border-gray-600 text-white"
                    placeholder="Ej: 5000"
                    min="1"
                  />
                  {errors.capacity && (
                    <div className="flex items-center gap-1 text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      {errors.capacity}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Ubicación *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    className="pl-10 bg-gray-800 border-gray-600 text-white"
                    placeholder="Ej: Estadio Metropolitano Roberto Meléndez"
                  />
                </div>
                {errors.location && (
                  <div className="flex items-center gap-1 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {errors.location}
                  </div>
                )}
              </div>
            </div>

            {/* Tipo y presupuesto */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Tipo y Presupuesto
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="event_type">Tipo de Evento</Label>
                  <Select value={formData.event_type} onValueChange={(value) => handleChange('event_type', value)}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      <SelectItem value="concert">Concierto</SelectItem>
                      <SelectItem value="corporate">Corporativo</SelectItem>
                      <SelectItem value="wedding">Boda</SelectItem>
                      <SelectItem value="festival">Festival</SelectItem>
                      <SelectItem value="other">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Presupuesto (USD)</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={formData.budget}
                    onChange={(e) => handleChange('budget', e.target.value)}
                    className="bg-gray-800 border-gray-600 text-white"
                    placeholder="Ej: 50000"
                    min="0"
                    step="0.01"
                  />
                  {errors.budget && (
                    <div className="flex items-center gap-1 text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      {errors.budget}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Estado */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Users className="w-4 h-4" />
                Estado del Evento
              </h3>
              
              <div className="space-y-2">
                <Label htmlFor="status">Estado Actual</Label>
                <Select value={formData.status} onValueChange={(value) => handleChange('status', value)}>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="planning">En Planificación</SelectItem>
                    <SelectItem value="confirmed">Confirmado</SelectItem>
                    <SelectItem value="in_progress">En Progreso</SelectItem>
                    <SelectItem value="completed">Completado</SelectItem>
                    <SelectItem value="cancelled">Cancelado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Preview del estado */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Estado:</span>
                <Badge variant="outline" className={getStatusColor(formData.status)}>
                  {getStatusText(formData.status)}
                </Badge>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-3 pt-6 border-t border-gray-700">
              <Button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 flex-1"
              >
                {loading ? 'Guardando...' : (event ? 'Actualizar Evento' : 'Crear Evento')}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="border-gray-600 text-white hover:bg-gray-800 flex-1"
              >
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}

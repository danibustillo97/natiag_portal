"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, DollarSign, Settings, Copy, Plus } from "lucide-react";

interface EventTemplate {
  id: string;
  name: string;
  description: string;
  event_type: string;
  default_duration: number; // en horas
  default_capacity: number;
  estimated_budget: number;
  required_services: string[];
  setup_time: number; // en horas
  breakdown_time: number; // en horas
  created_at: string;
}

interface EventTemplatesProps {
  onUseTemplate: (template: EventTemplate) => void;
}

const sampleTemplates: EventTemplate[] = [
  {
    id: "1",
    name: "Concierto de Rock",
    description: "Plantilla para conciertos de rock con equipos de sonido e iluminación",
    event_type: "concert",
    default_duration: 4,
    default_capacity: 5000,
    estimated_budget: 50000,
    required_services: ["Sonido", "Iluminación", "Escenario", "Seguridad"],
    setup_time: 8,
    breakdown_time: 4,
    created_at: "2024-01-15"
  },
  {
    id: "2",
    name: "Evento Corporativo",
    description: "Plantilla para eventos corporativos con presentaciones y networking",
    event_type: "corporate",
    default_duration: 6,
    default_capacity: 200,
    estimated_budget: 15000,
    required_services: ["Sonido", "Iluminación", "Proyección", "Catering"],
    setup_time: 4,
    breakdown_time: 2,
    created_at: "2024-01-15"
  },
  {
    id: "3",
    name: "Boda Premium",
    description: "Plantilla para bodas de lujo con ceremonia y recepción",
    event_type: "wedding",
    default_duration: 8,
    default_capacity: 150,
    estimated_budget: 25000,
    required_services: ["Sonido", "Iluminación", "Decoración", "Fotografía"],
    setup_time: 6,
    breakdown_time: 3,
    created_at: "2024-01-15"
  },
  {
    id: "4",
    name: "Festival Musical",
    description: "Plantilla para festivales con múltiples escenarios",
    event_type: "festival",
    default_duration: 12,
    default_capacity: 10000,
    estimated_budget: 100000,
    required_services: ["Sonido", "Iluminación", "Escenarios", "Seguridad", "Logística"],
    setup_time: 24,
    breakdown_time: 12,
    created_at: "2024-01-15"
  }
];

export function EventTemplates({ onUseTemplate }: EventTemplatesProps) {
  const [templates, setTemplates] = useState<EventTemplate[]>(sampleTemplates);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "concert": return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "corporate": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "wedding": return "bg-pink-500/20 text-pink-400 border-pink-500/30";
      case "festival": return "bg-green-500/20 text-green-400 border-green-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getEventTypeText = (type: string) => {
    switch (type) {
      case "concert": return "Concierto";
      case "corporate": return "Corporativo";
      case "wedding": return "Boda";
      case "festival": return "Festival";
      default: return type;
    }
  };

  const handleUseTemplate = (template: EventTemplate) => {
    setSelectedTemplate(template.id);
    onUseTemplate(template);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold">Plantillas de Eventos</h3>
          <p className="text-gray-400 text-sm">
            Selecciona una plantilla para crear un evento rápidamente
          </p>
        </div>
        <Button variant="outline" size="sm" className="border-gray-600 text-white hover:bg-gray-800">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Plantilla
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {templates.map((template) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`cursor-pointer transition-all duration-200 ${
              selectedTemplate === template.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => handleUseTemplate(template)}
          >
            <Card className="border-white/10 bg-gray-900 hover:bg-gray-800/50 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <CardDescription className="text-gray-400">
                      {template.description}
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className={getEventTypeColor(template.event_type)}>
                    {getEventTypeText(template.event_type)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Información básica */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="mr-2 h-4 w-4" />
                    {template.default_duration}h duración
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Users className="mr-2 h-4 w-4" />
                    {template.default_capacity.toLocaleString()} personas
                  </div>
                </div>

                {/* Presupuesto estimado */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Presupuesto estimado:</span>
                  <span className="font-semibold text-green-400">
                    ${template.estimated_budget.toLocaleString()}
                  </span>
                </div>

                {/* Servicios requeridos */}
                <div className="space-y-2">
                  <span className="text-sm text-muted-foreground">Servicios incluidos:</span>
                  <div className="flex flex-wrap gap-1">
                    {template.required_services.map((service, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-gray-600 text-gray-300">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Tiempos de montaje */}
                <div className="pt-2 border-t border-gray-700">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <Settings className="mr-2 h-4 w-4" />
                      Montaje: {template.setup_time}h
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Settings className="mr-2 h-4 w-4" />
                      Desmontaje: {template.breakdown_time}h
                    </div>
                  </div>
                </div>

                {/* Botón de usar plantilla */}
                <div className="pt-2">
                  <Button 
                    size="sm" 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUseTemplate(template);
                    }}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Usar Plantilla
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Información adicional */}
      <Card className="border-blue-500/20 bg-blue-500/5">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
            <div>
              <h4 className="font-medium text-blue-400 mb-1">Automatización Inteligente</h4>
              <p className="text-sm text-gray-400">
                Las plantillas incluyen tiempos de montaje, servicios requeridos y presupuestos estimados 
                para acelerar la planificación de eventos. En el futuro, el sistema podrá sugerir 
                automáticamente proveedores y generar cronogramas detallados.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

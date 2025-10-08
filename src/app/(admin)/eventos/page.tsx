"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EventForm } from "@/components/dashboard/EventForm";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Users, Clock, Search, Plus, Filter, Edit, Trash2, Eye, Calendar, DollarSign } from "lucide-react";

interface Event {
  id: string;
  name: string;
  description: string | null;
  event_date: string;
  event_time: string | null;
  location: string;
  capacity: number | null;
  status: 'planning' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  event_type: 'concert' | 'corporate' | 'wedding' | 'festival' | 'other';
  budget: number | null;
  client_id: string;
  clients?: {
    id: string;
    name: string;
    company: string | null;
  };
  created_at: string;
  updated_at: string;
}

export default function EventosPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch('/api/events');
      if (response.ok) {
        const data = await response.json();
        setEvents(data);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEvent = async (eventData: any) => {
    setFormLoading(true);
    try {
      const url = editingEvent ? `/api/events/${editingEvent.id}` : '/api/events';
      const method = editingEvent ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventData)
      });

      if (response.ok) {
        await fetchEvents();
        setShowForm(false);
        setEditingEvent(null);
      }
    } catch (error) {
      console.error('Error saving event:', error);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este evento?')) {
      try {
        const response = await fetch(`/api/events/${id}`, { method: 'DELETE' });
        if (response.ok) {
          await fetchEvents();
        }
      } catch (error) {
        console.error('Error deleting event:', error);
      }
    }
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  const handleNewEvent = () => {
    setEditingEvent(null);
    setShowForm(true);
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.clients?.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "todos") return matchesSearch;
    if (activeTab === "proximos") {
      const eventDate = new Date(event.event_date);
      const today = new Date();
      return matchesSearch && eventDate >= today && ['planning', 'confirmed'].includes(event.status);
    }
    if (activeTab === "completados") return matchesSearch && event.status === 'completed';
    if (activeTab === "planificacion") return matchesSearch && event.status === 'planning';
    if (activeTab === "confirmados") return matchesSearch && event.status === 'confirmed';
    
    return matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "planning": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "in_progress": return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "completed": return "bg-gray-500/20 text-gray-400 border-gray-500/30";
      case "cancelled": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed": return "Confirmado";
      case "planning": return "En Planificación";
      case "in_progress": return "En Progreso";
      case "completed": return "Completado";
      case "cancelled": return "Cancelado";
      default: return status;
    }
  };

  const getEventTypeText = (type: string) => {
    switch (type) {
      case "concert": return "Concierto";
      case "corporate": return "Corporativo";
      case "wedding": return "Boda";
      case "festival": return "Festival";
      case "other": return "Otro";
      default: return type;
    }
  };

  if (showForm) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Gestión de Eventos</h1>
          <Button 
            variant="outline" 
            onClick={() => setShowForm(false)}
            className="border-gray-600 text-white hover:bg-gray-800"
          >
            Volver a la lista
          </Button>
        </div>
        <EventForm
          event={editingEvent}
          onSave={handleSaveEvent}
          onCancel={() => setShowForm(false)}
          loading={formLoading}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gestión de Eventos</h1>
          <p className="text-muted-foreground">
            Planifica y administra todos los eventos de la empresa
          </p>
        </div>
        <Button 
          onClick={handleNewEvent}
          className="w-fit"
        >
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Evento
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar eventos por nombre, ubicación o cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-600 text-white"
          />
        </div>
        <Button variant="outline" size="sm" className="border-gray-600 text-white hover:bg-gray-800">
          <Filter className="mr-2 h-4 w-4" />
          Filtros
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5 lg:w-[600px]">
          <TabsTrigger value="todos">Todos</TabsTrigger>
          <TabsTrigger value="proximos">Próximos</TabsTrigger>
          <TabsTrigger value="planificacion">Planificación</TabsTrigger>
          <TabsTrigger value="confirmados">Confirmados</TabsTrigger>
          <TabsTrigger value="completados">Completados</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {loading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="border-white/10 bg-gray-900">
                  <CardContent className="p-6">
                    <div className="animate-pulse">
                      <div className="h-4 bg-gray-700 rounded mb-2"></div>
                      <div className="h-3 bg-gray-700 rounded mb-4"></div>
                      <div className="h-3 bg-gray-700 rounded w-2/3"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredEvents.length === 0 ? (
            <Card className="border-white/10 bg-gray-900">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CalendarDays className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No hay eventos</h3>
                <p className="text-muted-foreground text-center">
                  {searchTerm ? "No se encontraron eventos que coincidan con tu búsqueda." : "Aún no tienes eventos registrados."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-white/10 bg-gray-900 hover:bg-gray-800/50 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-lg">{event.name}</CardTitle>
                          {event.description && (
                            <CardDescription className="text-gray-400">
                              {event.description}
                            </CardDescription>
                          )}
                        </div>
                        <Badge variant="outline" className={getStatusColor(event.status)}>
                          {getStatusText(event.status)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <CalendarDays className="mr-2 h-4 w-4" />
                          {new Date(event.event_date).toLocaleDateString('es-ES', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                        {event.event_time && (
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="mr-2 h-4 w-4" />
                            {event.event_time}
                          </div>
                        )}
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="mr-2 h-4 w-4" />
                          {event.location}
                        </div>
                        {event.capacity && (
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Users className="mr-2 h-4 w-4" />
                            {event.capacity.toLocaleString()} personas
                          </div>
                        )}
                      </div>
                      
                      <div className="pt-2 border-t border-gray-700">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Tipo:</span>
                          <span className="font-medium">{getEventTypeText(event.event_type)}</span>
                        </div>
                        {event.budget && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Presupuesto:</span>
                            <span className="font-semibold">${event.budget.toLocaleString()}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-sm mt-1">
                          <span className="text-muted-foreground">Cliente:</span>
                          <span>{event.clients?.name || 'Sin cliente'}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 border-gray-600 text-white hover:bg-gray-800"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Ver
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleEditEvent(event)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700"
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Editar
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleDeleteEvent(event.id)}
                          className="border-red-600 text-red-400 hover:bg-red-900/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
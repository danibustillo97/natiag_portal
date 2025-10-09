"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  Clock,
  MapPin,
  Users,
  Filter
} from "lucide-react";

interface CalendarEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  status: 'planning' | 'confirmed' | 'in_progress' | 'completed';
  type: 'concert' | 'corporate' | 'wedding' | 'festival';
}

export default function CalendarioPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');

  useEffect(() => {
    // Simular carga de eventos
    const mockEvents: CalendarEvent[] = [
      {
        id: "1",
        name: "Concierto de Rock - Festival Primavera",
        date: "2024-03-15",
        time: "20:00",
        location: "Estadio Nacional",
        status: "confirmed",
        type: "concert"
      },
      {
        id: "2",
        name: "Evento Corporativo - Lanzamiento",
        date: "2024-02-28",
        time: "18:30",
        location: "Hotel Marriott",
        status: "planning",
        type: "corporate"
      },
      {
        id: "3",
        name: "Boda Premium - María y Carlos",
        date: "2024-04-20",
        time: "16:00",
        location: "Hacienda San José",
        status: "confirmed",
        type: "wedding"
      },
      {
        id: "4",
        name: "Festival de Música Electrónica",
        date: "2024-05-10",
        time: "22:00",
        location: "Parque Central",
        status: "planning",
        type: "festival"
      }
    ];
    setEvents(mockEvents);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "planning": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "in_progress": return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "completed": return "bg-gray-500/20 text-gray-400 border-gray-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed": return "Confirmado";
      case "planning": return "Planificación";
      case "in_progress": return "En Progreso";
      case "completed": return "Completado";
      default: return status;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "concert": return "bg-purple-500/20 text-purple-400";
      case "corporate": return "bg-blue-500/20 text-blue-400";
      case "wedding": return "bg-pink-500/20 text-pink-400";
      case "festival": return "bg-green-500/20 text-green-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case "concert": return "Concierto";
      case "corporate": return "Corporativo";
      case "wedding": return "Boda";
      case "festival": return "Festival";
      default: return type;
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Días del mes anterior
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const prevMonthDay = new Date(year, month, -i);
      days.push({
        date: prevMonthDay,
        isCurrentMonth: false,
        isToday: false
      });
    }

    // Días del mes actual
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDay = new Date(year, month, day);
      const isToday = currentDay.toDateString() === new Date().toDateString();
      days.push({
        date: currentDay,
        isCurrentMonth: true,
        isToday
      });
    }

    // Días del mes siguiente para completar la cuadrícula
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      const nextMonthDay = new Date(year, month + 1, day);
      days.push({
        date: nextMonthDay,
        isCurrentMonth: false,
        isToday: false
      });
    }

    return days;
  };

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

  const days = getDaysInMonth(currentDate);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Calendario de Eventos</h1>
          <p className="text-muted-foreground">
            Visualiza y gestiona todos tus eventos en un calendario
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filtros
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Evento
          </Button>
        </div>
      </div>

      {/* Vista del calendario */}
      <Card className="border-white/10 bg-gray-900">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-xl font-semibold">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-2">
              <Button 
                variant={view === 'month' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setView('month')}
              >
                Mes
              </Button>
              <Button 
                variant={view === 'week' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setView('week')}
              >
                Semana
              </Button>
              <Button 
                variant={view === 'day' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setView('day')}
              >
                Día
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {view === 'month' && (
            <div className="space-y-4">
              {/* Días de la semana */}
              <div className="grid grid-cols-7 gap-1">
                {dayNames.map((day) => (
                  <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Días del mes */}
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                  const dayEvents = getEventsForDate(day.date);
                  return (
                    <motion.div
                      key={index}
                      className={`min-h-[100px] p-2 border border-white/10 rounded-lg ${
                        day.isCurrentMonth ? 'bg-gray-800' : 'bg-gray-900/50'
                      } ${day.isToday ? 'ring-2 ring-blue-500' : ''}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.01 }}
                    >
                      <div className={`text-sm font-medium ${
                        day.isCurrentMonth ? 'text-white' : 'text-white/40'
                      } ${day.isToday ? 'text-blue-400' : ''}`}>
                        {day.date.getDate()}
                      </div>
                      <div className="mt-1 space-y-1">
                        {dayEvents.slice(0, 2).map((event) => (
                          <div
                            key={event.id}
                            className={`text-xs p-1 rounded truncate ${getTypeColor(event.type)}`}
                          >
                            {event.name}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-xs text-muted-foreground">
                            +{dayEvents.length - 2} más
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Lista de eventos próximos */}
      <Card className="border-white/10 bg-gray-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5" />
            Próximos Eventos
          </CardTitle>
          <CardDescription>Eventos programados para los próximos días</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {events.map((event) => (
              <motion.div
                key={event.id}
                className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold">
                      {new Date(event.date).getDate()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {monthNames[new Date(event.date).getMonth()].slice(0, 3)}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium">{event.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getStatusColor(event.status)}>
                    {getStatusText(event.status)}
                  </Badge>
                  <Badge variant="outline" className={getTypeColor(event.type)}>
                    {getTypeText(event.type)}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

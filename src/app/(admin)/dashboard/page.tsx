"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DashboardStats } from "@/components/dashboard/DashboardStats";

export default function DashboardPage() {
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [eventsRes, paymentsRes] = await Promise.all([
          fetch('/api/events?upcoming=true'),
          fetch('/api/payments')
        ]);

        const [events, payments] = await Promise.all([
          eventsRes.json(),
          paymentsRes.json()
        ]);

        setUpcomingEvents(events.slice(0, 3));
        
        // Simular actividades recientes basadas en pagos
        const activities = payments.slice(0, 4).map((payment: any, index: number) => ({
          id: index + 1,
          accion: payment.status === 'completed' ? 'Pago recibido' : 'Pago pendiente',
          descripcion: `$${payment.amount.toLocaleString()} de ${payment.clients?.name || 'Cliente'}`,
          tiempo: index === 0 ? 'Hace 2 horas' : index === 1 ? 'Hace 5 horas' : index === 2 ? 'Ayer' : 'Hace 2 días'
        }));
        
        setRecentActivities(activities);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
          <p className="text-white/60">Bienvenido al panel de administración de Natiag Producciones</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
            <path d="M5 12h14" />
            <path d="M12 5v14" />
          </svg>
          Nuevo Evento
        </Button>
      </div>

      {/* Estadísticas dinámicas */}
      <DashboardStats />

      {/* Próximos eventos y actividades recientes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-white/10 bg-gray-900">
          <CardHeader>
            <CardTitle>Próximos Eventos</CardTitle>
            <CardDescription>Los eventos programados para los próximos días</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-gray-700 rounded mb-2"></div>
                    <div className="h-3 bg-gray-700 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingEvents.length === 0 ? (
                  <p className="text-white/60 text-center py-4">No hay eventos próximos</p>
                ) : (
                  upcomingEvents.map((evento, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div>
                        <p className="font-medium">{evento.name}</p>
                        <div className="flex items-center gap-2 text-sm text-white/60">
                          <span>{new Date(evento.event_date).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>{evento.clients?.name || 'Sin cliente'}</span>
                        </div>
                      </div>
                      <div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          evento.status === "confirmed" 
                            ? "bg-green-500/20 text-green-400" 
                            : "bg-amber-500/20 text-amber-400"
                        }`}>
                          {evento.status === "confirmed" ? "Confirmado" : "Pendiente"}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
            <Button variant="outline" className="w-full mt-4 border-white/10 hover:bg-white/5">
              Ver todos los eventos
            </Button>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-gray-900">
          <CardHeader>
            <CardTitle>Actividades Recientes</CardTitle>
            <CardDescription>Las últimas actualizaciones y cambios</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-start gap-4 animate-pulse">
                    <div className="w-2 h-2 mt-2 rounded-full bg-gray-700"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-700 rounded mb-2"></div>
                      <div className="h-3 bg-gray-700 rounded w-3/4 mb-1"></div>
                      <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {recentActivities.length === 0 ? (
                  <p className="text-white/60 text-center py-4">No hay actividades recientes</p>
                ) : (
                  recentActivities.map((actividad, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-2 h-2 mt-2 rounded-full bg-blue-400"></div>
                      <div>
                        <p className="font-medium">{actividad.accion}</p>
                        <p className="text-sm text-white/60">{actividad.descripcion}</p>
                        <p className="text-xs text-white/40 mt-1">{actividad.tiempo}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
            <Button variant="outline" className="w-full mt-4 border-white/10 hover:bg-white/5">
              Ver todas las actividades
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
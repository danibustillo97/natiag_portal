"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

interface DashboardStats {
  totalEvents: number;
  activeEvents: number;
  completedEvents: number;
  totalClients: number;
  totalPayments: number;
  pendingPayments: number;
  totalRevenue: number;
  pendingRevenue: number;
}

export function DashboardStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [eventsRes, clientsRes, paymentsRes] = await Promise.all([
          fetch('/api/events'),
          fetch('/api/clients'),
          fetch('/api/payments')
        ]);

        const [eventsData, clientsData, paymentsData] = await Promise.all([
          eventsRes.json(),
          clientsRes.json(),
          paymentsRes.json()
        ]);

        // Verificar que los datos son arrays
        const events = Array.isArray(eventsData) ? eventsData : [];
        const clients = Array.isArray(clientsData) ? clientsData : [];
        const payments = Array.isArray(paymentsData) ? paymentsData : [];

        const activeEvents = events.filter((e: any) => 
          ['planning', 'confirmed', 'in_progress'].includes(e.status)
        ).length;

        const completedEvents = events.filter((e: any) => 
          e.status === 'completed'
        ).length;

        const pendingPayments = payments.filter((p: any) => 
          p.status === 'pending'
        );

        const totalRevenue = payments
          .filter((p: any) => p.status === 'completed')
          .reduce((sum: number, p: any) => sum + (p.amount || 0), 0);

        const pendingRevenue = pendingPayments
          .reduce((sum: number, p: any) => sum + (p.amount || 0), 0);

        setStats({
          totalEvents: events.length,
          activeEvents,
          completedEvents,
          totalClients: clients.length,
          totalPayments: payments.length,
          pendingPayments: pendingPayments.length,
          totalRevenue,
          pendingRevenue
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        // Establecer valores por defecto en caso de error
        setStats({
          totalEvents: 0,
          activeEvents: 0,
          completedEvents: 0,
          totalClients: 0,
          totalPayments: 0,
          pendingPayments: 0,
          totalRevenue: 0,
          pendingRevenue: 0
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="border-white/10 bg-gray-900">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-700 rounded mb-2"></div>
                <div className="h-8 bg-gray-700 rounded"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      title: "Eventos Totales",
      value: stats.totalEvents,
      icon: "📅",
      color: "blue"
    },
    {
      title: "Eventos Activos",
      value: stats.activeEvents,
      icon: "⚡",
      color: "amber"
    },
    {
      title: "Clientes",
      value: stats.totalClients,
      icon: "👥",
      color: "green"
    },
    {
      title: "Ingresos Totales",
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: "💰",
      color: "purple"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <Card className="border-white/10 bg-gray-900 hover:bg-gray-800/50 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/60 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}


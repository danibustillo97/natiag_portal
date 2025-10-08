"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Zap, Cpu, Sparkles, MessageSquare, TrendingUp, Target, Lightbulb } from 'lucide-react';

interface AIInsight {
  id: string;
  type: 'energy' | 'efficiency' | 'prediction' | 'optimization';
  title: string;
  description: string;
  value: string;
  trend: 'up' | 'down' | 'stable';
  confidence: number;
}

interface AIEngineProps {
  onInsightGenerated?: (insight: AIInsight) => void;
}

export function AIEngine({ onInsightGenerated }: AIEngineProps) {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentFocus, setCurrentFocus] = useState<string>('');

  const generateInsight = () => {
    setIsAnalyzing(true);
    
    const insightTypes = [
      {
        type: 'energy' as const,
        title: 'Optimización Energética',
        description: 'Análisis de consumo eléctrico en tiempo real',
        value: '15% más eficiente',
        trend: 'up' as const,
        confidence: 94
      },
      {
        type: 'efficiency' as const,
        title: 'Predicción de Fallas',
        description: 'IA detecta posibles fallas antes de que ocurran',
        value: '99.2% precisión',
        trend: 'up' as const,
        confidence: 98
      },
      {
        type: 'prediction' as const,
        title: 'Demanda Futura',
        description: 'Predicción de demanda eléctrica para eventos',
        value: '3.2MW proyectado',
        trend: 'stable' as const,
        confidence: 87
      },
      {
        type: 'optimization' as const,
        title: 'Distribución Óptima',
        description: 'Optimización automática de distribución eléctrica',
        value: '23% reducción costos',
        trend: 'up' as const,
        confidence: 91
      }
    ];

    setTimeout(() => {
      const randomInsight = insightTypes[Math.floor(Math.random() * insightTypes.length)];
      const newInsight: AIInsight = {
        id: Date.now().toString(),
        ...randomInsight
      };
      
      setInsights(prev => [newInsight, ...prev.slice(0, 2)]);
      setIsAnalyzing(false);
      onInsightGenerated?.(newInsight);
    }, 2000);
  };

  useEffect(() => {
    const interval = setInterval(generateInsight, 8000);
    return () => clearInterval(interval);
  }, []);

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'energy': return <Zap className="w-4 h-4" />;
      case 'efficiency': return <Target className="w-4 h-4" />;
      case 'prediction': return <TrendingUp className="w-4 h-4" />;
      case 'optimization': return <Lightbulb className="w-4 h-4" />;
      default: return <Brain className="w-4 h-4" />;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'energy': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'efficiency': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'prediction': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'optimization': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      default: return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    }
  };

  return (
    <div className="fixed top-20 right-4 z-40 max-w-sm">
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4"
      >
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full flex items-center justify-center">
            <Brain className="w-4 h-4 text-black" />
          </div>
          <div>
            <h3 className="text-white font-light text-sm tracking-wider">IA ENGINE</h3>
            <p className="text-white/50 text-xs">Análisis en tiempo real</p>
          </div>
        </div>

        <AnimatePresence>
          {insights.map((insight, index) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-lg border mb-3 ${getInsightColor(insight.type)}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getInsightIcon(insight.type)}
                  <span className="text-xs font-light tracking-wider">{insight.title}</span>
                </div>
                <div className="text-xs font-light">{insight.confidence}%</div>
              </div>
              <p className="text-xs text-white/70 mb-2">{insight.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-light">{insight.value}</span>
                <div className={`w-2 h-2 rounded-full ${
                  insight.trend === 'up' ? 'bg-green-400' : 
                  insight.trend === 'down' ? 'bg-red-400' : 'bg-yellow-400'
                }`} />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-3 rounded-lg border border-amber-400/20 bg-amber-400/5"
          >
            <div className="flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-amber-400 animate-pulse" />
              <span className="text-xs text-amber-400 font-light">Analizando datos...</span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

interface SmartDashboardProps {
  className?: string;
}

export function SmartDashboard({ className = "" }: SmartDashboardProps) {
  const [metrics, setMetrics] = useState({
    energyEfficiency: 94,
    systemHealth: 98,
    costOptimization: 87,
    predictiveAccuracy: 92
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        energyEfficiency: Math.min(100, prev.energyEfficiency + (Math.random() - 0.5) * 2),
        systemHealth: Math.min(100, prev.systemHealth + (Math.random() - 0.5) * 1),
        costOptimization: Math.min(100, prev.costOptimization + (Math.random() - 0.5) * 3),
        predictiveAccuracy: Math.min(100, prev.predictiveAccuracy + (Math.random() - 0.5) * 2)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`grid grid-cols-2 gap-4 ${className}`}>
      {Object.entries(metrics).map(([key, value], index) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className="bg-black/50 border border-white/10 rounded-lg p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-white/60 font-light tracking-wider uppercase">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </span>
            <span className="text-lg font-light text-amber-400">{Math.round(value)}%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1">
            <motion.div
              className="bg-gradient-to-r from-amber-400 to-yellow-400 h-1 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${value}%` }}
              transition={{ duration: 1, delay: index * 0.2 }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

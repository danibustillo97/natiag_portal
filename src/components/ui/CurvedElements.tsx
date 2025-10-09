"use client";

import { motion } from "framer-motion";

interface CurvedDividerProps {
  direction?: 'up' | 'down';
  color?: string;
  height?: number;
}

export function CurvedDivider({ direction = 'down', color = '#0f172a', height = 100 }: CurvedDividerProps) {
  const path = direction === 'down' 
    ? "M0,0 L0,60 Q50,80 100,60 L100,0 Z"
    : "M0,100 L0,40 Q50,20 100,40 L100,100 Z";

  return (
    <div className="relative w-full" style={{ height: `${height}px` }}>
      <svg
        className="absolute bottom-0 left-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ transform: direction === 'up' ? 'rotate(180deg)' : 'none' }}
      >
        <motion.path
          d={path}
          fill={color}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}

interface FloatingShapeProps {
  type: 'circle' | 'triangle' | 'hexagon' | 'wave';
  size?: number;
  color?: string;
  delay?: number;
  duration?: number;
}

export function FloatingShape({ 
  type, 
  size = 100, 
  color = '#fbbf24', 
  delay = 0, 
  duration = 4 
}: FloatingShapeProps) {
  const getShape = () => {
    switch (type) {
      case 'circle':
        return (
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            fill={color}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1, 0.8, 1],
              opacity: [0, 0.3, 0.1, 0.3],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration, 
              delay, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        );
      case 'triangle':
        return (
          <motion.polygon
            points="50,10 90,80 10,80"
            fill={color}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1, 0.7, 1],
              opacity: [0, 0.2, 0.05, 0.2],
              rotate: [0, 120, 240, 360]
            }}
            transition={{ 
              duration, 
              delay, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        );
      case 'hexagon':
        return (
          <motion.polygon
            points="50,5 85,25 85,65 50,85 15,65 15,25"
            fill={color}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1, 0.8, 1],
              opacity: [0, 0.15, 0.05, 0.15],
              rotate: [0, 60, 120, 180, 240, 300, 360]
            }}
            transition={{ 
              duration, 
              delay, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        );
      case 'wave':
        return (
          <motion.path
            d="M0,50 Q25,20 50,50 T100,50 L100,100 L0,100 Z"
            fill={color}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 0.8, 1],
              opacity: [0, 0.2, 0.1, 0.2]
            }}
            transition={{ 
              duration, 
              delay, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ 
        width: `${size}px`, 
        height: `${size}px`,
        zIndex: 1
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
    >
      <svg width="100%" height="100%" viewBox="0 0 100 100">
        {getShape()}
      </svg>
    </motion.div>
  );
}

interface AnimatedLineProps {
  startX?: number;
  startY?: number;
  endX?: number;
  endY?: number;
  color?: string;
  thickness?: number;
  delay?: number;
}

export function AnimatedLine({ 
  startX = 0, 
  startY = 50, 
  endX = 100, 
  endY = 50, 
  color = '#fbbf24',
  thickness = 2,
  delay = 0
}: AnimatedLineProps) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ zIndex: 1 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
    >
      <svg width="100%" height="100%" viewBox="0 0 100 100" className="absolute inset-0">
        <motion.line
          x1={startX}
          y1={startY}
          x2={endX}
          y2={endY}
          stroke={color}
          strokeWidth={thickness}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay, ease: "easeInOut" }}
        />
      </svg>
    </motion.div>
  );
}

interface GeometricPatternProps {
  pattern: 'grid' | 'dots' | 'lines' | 'circuits';
  color?: string;
  opacity?: number;
  size?: number;
}

export function GeometricPattern({ 
  pattern, 
  color = '#fbbf24', 
  opacity = 0.1, 
  size = 20 
}: GeometricPatternProps) {
  const getPattern = () => {
    switch (pattern) {
      case 'grid':
        return (
          <defs>
            <pattern id="grid" width={size} height={size} patternUnits="userSpaceOnUse">
              <path d={`M ${size} 0 L 0 0 0 ${size}`} fill="none" stroke={color} strokeWidth="1" opacity={opacity}/>
            </pattern>
          </defs>
        );
      case 'dots':
        return (
          <defs>
            <pattern id="dots" width={size} height={size} patternUnits="userSpaceOnUse">
              <circle cx={size/2} cy={size/2} r="1" fill={color} opacity={opacity}/>
            </pattern>
          </defs>
        );
      case 'lines':
        return (
          <defs>
            <pattern id="lines" width={size} height={size} patternUnits="userSpaceOnUse">
              <path d={`M 0 ${size/2} L ${size} ${size/2}`} stroke={color} strokeWidth="1" opacity={opacity}/>
            </pattern>
          </defs>
        );
      case 'circuits':
        return (
          <defs>
            <pattern id="circuits" width={size} height={size} patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width={size} height={size} fill="none" stroke={color} strokeWidth="0.5" opacity={opacity}/>
              <circle cx={size/2} cy={size/2} r="2" fill={color} opacity={opacity}/>
            </pattern>
          </defs>
        );
      default:
        return null;
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <svg width="100%" height="100%" className="absolute inset-0">
        {getPattern()}
        <rect width="100%" height="100%" fill={`url(#${pattern})`} />
      </svg>
    </div>
  );
}

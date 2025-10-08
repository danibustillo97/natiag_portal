"use client";

import { useEffect, useRef } from 'react';

interface ElectricEffectsProps {
  intensity?: number;
  color?: string;
  speed?: number;
}

export function ElectricEffects({ intensity = 1, color = '#fbbf24', speed = 1 }: ElectricEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const drawElectricField = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.016 * speed;

      // Electric field lines
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.strokeStyle = `${color}${Math.floor(20 * intensity).toString(16).padStart(2, '0')}`;
        ctx.lineWidth = 1;
        
        const startX = (canvas.width / 9) * (i + 1);
        const startY = 0;
        let x = startX;
        let y = startY;
        
        ctx.moveTo(x, y);
        
        for (let step = 0; step < 50; step++) {
          x += (Math.sin(time + i) * 20 * intensity) + (Math.random() - 0.5) * 10;
          y += 15 + Math.sin(time * 0.5 + i) * 5;
          
          if (x < 0) x = 0;
          if (x > canvas.width) x = canvas.width;
          if (y > canvas.height) break;
          
          ctx.lineTo(x, y);
        }
        
        ctx.stroke();
      }

      // Electric particles
      for (let i = 0; i < 20; i++) {
        const x = (canvas.width / 20) * i + Math.sin(time + i) * 30;
        const y = canvas.height / 2 + Math.sin(time * 0.7 + i * 0.5) * 100 * intensity;
        
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `${color}${Math.floor(40 * intensity).toString(16).padStart(2, '0')}`;
        ctx.fill();
      }

      // Electric sparks
      for (let i = 0; i < 5; i++) {
        const sparkX = Math.random() * canvas.width;
        const sparkY = Math.random() * canvas.height;
        
        ctx.beginPath();
        ctx.arc(sparkX, sparkY, 1, 0, Math.PI * 2);
        ctx.fillStyle = `${color}${Math.floor(60 * intensity).toString(16).padStart(2, '0')}`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(drawElectricField);
    };

    resizeCanvas();
    drawElectricField();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [intensity, color, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}

interface PowerGridProps {
  intensity?: number;
  color?: string;
  speed?: number;
}

export function PowerGrid({ intensity = 1, color = '#fbbf24', speed = 1 }: PowerGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!canvas) return;

    let animationId: number;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const drawGrid = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.016 * speed;

      const gridSize = 60;
      const cols = Math.ceil(canvas.width / gridSize);
      const rows = Math.ceil(canvas.height / gridSize);

      // Draw grid lines
      ctx.strokeStyle = `${color}${Math.floor(15 * intensity).toString(16).padStart(2, '0')}`;
      ctx.lineWidth = 1;

      // Vertical lines
      for (let i = 0; i <= cols; i++) {
        const x = i * gridSize;
        const opacity = Math.sin(time + i * 0.1) * 0.5 + 0.5;
        ctx.globalAlpha = opacity * intensity;
        
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let i = 0; i <= rows; i++) {
        const y = i * gridSize;
        const opacity = Math.sin(time + i * 0.1) * 0.5 + 0.5;
        ctx.globalAlpha = opacity * intensity;
        
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Power nodes
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize;
          const y = j * gridSize;
          const pulse = Math.sin(time + i + j) * 0.5 + 0.5;
          
          ctx.beginPath();
          ctx.arc(x, y, 1 * pulse * intensity, 0, Math.PI * 2);
          ctx.fillStyle = `${color}${Math.floor(pulse * 30 * intensity).toString(16).padStart(2, '0')}`;
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;

      animationId = requestAnimationFrame(drawGrid);
    };

    resizeCanvas();
    drawGrid();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [intensity, color, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}

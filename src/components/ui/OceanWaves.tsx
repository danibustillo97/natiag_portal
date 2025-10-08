"use client";

import { useEffect, useRef } from 'react';

interface OceanWavesProps {
  intensity?: number;
  color?: string;
  speed?: number;
}

export function OceanWaves({ intensity = 1, color = '#fbbf24', speed = 1 }: OceanWavesProps) {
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

    const drawWave = (amplitude: number, frequency: number, phase: number, color: string, opacity: number) => {
      ctx.beginPath();
      ctx.strokeStyle = `${color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`;
      ctx.lineWidth = 2;
      
      for (let x = 0; x < canvas.width; x += 2) {
        const y = canvas.height / 2 + 
          Math.sin(x * frequency + phase + time * speed) * amplitude +
          Math.sin(x * frequency * 0.5 + phase * 1.5 + time * speed * 0.7) * amplitude * 0.3 +
          Math.sin(x * frequency * 2 + phase * 0.5 + time * speed * 1.3) * amplitude * 0.1;
        
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    };

    const drawOceanWaves = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.016;

      // Multiple wave layers for depth
      const waves = [
        { amplitude: 80 * intensity, frequency: 0.01, phase: 0, color, opacity: 0.1 },
        { amplitude: 60 * intensity, frequency: 0.015, phase: Math.PI / 3, color, opacity: 0.15 },
        { amplitude: 40 * intensity, frequency: 0.02, phase: Math.PI / 2, color, opacity: 0.2 },
        { amplitude: 30 * intensity, frequency: 0.025, phase: Math.PI, color, opacity: 0.25 },
        { amplitude: 20 * intensity, frequency: 0.03, phase: Math.PI * 1.5, color, opacity: 0.3 },
      ];

      waves.forEach((wave, index) => {
        drawWave(wave.amplitude, wave.frequency, wave.phase, wave.color, wave.opacity);
      });

      // Add foam effect
      ctx.beginPath();
      ctx.fillStyle = `${color}20`;
      for (let x = 0; x < canvas.width; x += 4) {
        const y = canvas.height / 2 + 
          Math.sin(x * 0.01 + time * speed) * 80 * intensity +
          Math.sin(x * 0.015 + time * speed * 0.7) * 60 * intensity * 0.3;
        
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.closePath();
      ctx.fill();

      animationId = requestAnimationFrame(drawOceanWaves);
    };

    resizeCanvas();
    drawOceanWaves();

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

interface FloatingParticlesProps {
  count?: number;
  color?: string;
  speed?: number;
}

export function FloatingParticles({ count = 20, color = '#fbbf24', speed = 1 }: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: any[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5 * speed,
          vy: (Math.random() - 0.5) * 0.5 * speed,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.5 + 0.2,
          life: Math.random() * 100 + 50
        });
      }
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;

        if (particle.life <= 0 || particle.x < 0 || particle.x > canvas.width || 
            particle.y < 0 || particle.y > canvas.height) {
          particles[index] = {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5 * speed,
            vy: (Math.random() - 0.5) * 0.5 * speed,
            size: Math.random() * 3 + 1,
            opacity: Math.random() * 0.5 + 0.2,
            life: Math.random() * 100 + 50
          };
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `${color}${Math.floor(particle.opacity * 255).toString(16).padStart(2, '0')}`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animateParticles);
    };

    resizeCanvas();
    createParticles();
    animateParticles();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [count, color, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  );
}

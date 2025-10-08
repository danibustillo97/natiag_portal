"use client";

import { useEffect, useRef } from 'react';

interface CanvasEffectsProps {
  type: 'particles' | 'waves' | 'circuits' | 'energy';
  intensity?: number;
  color?: string;
}

export function CanvasEffects({ type, intensity = 1, color = '#fbbf24' }: CanvasEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: any[] = [];
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      const particleCount = Math.floor(50 * intensity);
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.2,
          life: Math.random() * 100 + 50
        });
      }
    };

    const createWaves = () => {
      particles = [];
      const waveCount = Math.floor(8 * intensity);
      
      for (let i = 0; i < waveCount; i++) {
        particles.push({
          x: 0,
          y: (canvas.height / waveCount) * i,
          amplitude: Math.random() * 100 + 50,
          frequency: Math.random() * 0.02 + 0.01,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.02 + 0.01
        });
      }
    };

    const createCircuits = () => {
      particles = [];
      const nodeCount = Math.floor(20 * intensity);
      
      for (let i = 0; i < nodeCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          connections: [],
          pulse: Math.random() * Math.PI * 2
        });
      }

      // Create connections
      particles.forEach((particle, i) => {
        particles.forEach((other, j) => {
          if (i !== j) {
            const distance = Math.sqrt(
              Math.pow(particle.x - other.x, 2) + 
              Math.pow(particle.y - other.y, 2)
            );
            if (distance < 200) {
              particle.connections.push({ target: j, distance });
            }
          }
        });
      });
    };

    const createEnergy = () => {
      particles = [];
      const energyCount = Math.floor(15 * intensity);
      
      for (let i = 0; i < energyCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          angle: Math.random() * Math.PI * 2,
          speed: Math.random() * 2 + 1,
          size: Math.random() * 3 + 1,
          energy: Math.random() * 100 + 50
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.016;

      switch (type) {
        case 'particles':
          animateParticles();
          break;
        case 'waves':
          animateWaves();
          break;
        case 'circuits':
          animateCircuits();
          break;
        case 'energy':
          animateEnergy();
          break;
      }

      animationId = requestAnimationFrame(animate);
    };

    const animateParticles = () => {
      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;

        if (particle.life <= 0 || particle.x < 0 || particle.x > canvas.width || 
            particle.y < 0 || particle.y > canvas.height) {
          particles[index] = {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.5 + 0.2,
            life: Math.random() * 100 + 50
          };
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `${color}${Math.floor(particle.opacity * 255).toString(16).padStart(2, '0')}`;
        ctx.fill();
      });
    };

    const animateWaves = () => {
      particles.forEach((wave, index) => {
        ctx.beginPath();
        ctx.strokeStyle = `${color}40`;
        ctx.lineWidth = 2;
        
        for (let x = 0; x < canvas.width; x += 2) {
          const y = wave.y + Math.sin(x * wave.frequency + wave.phase + time * wave.speed) * wave.amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      });
    };

    const animateCircuits = () => {
      particles.forEach((node) => {
        node.pulse += 0.05;
        const pulseSize = Math.sin(node.pulse) * 0.5 + 1;
        
        ctx.beginPath();
        ctx.arc(node.x, node.y, 3 * pulseSize, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        node.connections.forEach((connection: any) => {
          const target = particles[connection.target];
          const opacity = Math.max(0, 1 - connection.distance / 200);
          
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = `${color}${Math.floor(opacity * 40).toString(16).padStart(2, '0')}`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      });
    };

    const animateEnergy = () => {
      particles.forEach((energy) => {
        energy.x += Math.cos(energy.angle) * energy.speed;
        energy.y += Math.sin(energy.angle) * energy.speed;
        energy.energy -= 0.5;

        if (energy.x < 0 || energy.x > canvas.width || energy.y < 0 || energy.y > canvas.height || energy.energy <= 0) {
          energy.x = Math.random() * canvas.width;
          energy.y = Math.random() * canvas.height;
          energy.angle = Math.random() * Math.PI * 2;
          energy.energy = Math.random() * 100 + 50;
        }

        ctx.beginPath();
        ctx.arc(energy.x, energy.y, energy.size, 0, Math.PI * 2);
        ctx.fillStyle = `${color}${Math.floor((energy.energy / 150) * 255).toString(16).padStart(2, '0')}`;
        ctx.fill();
      });
    };

    resizeCanvas();
    
    switch (type) {
      case 'particles':
        createParticles();
        break;
      case 'waves':
        createWaves();
        break;
      case 'circuits':
        createCircuits();
        break;
      case 'energy':
        createEnergy();
        break;
    }

    animate();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [type, intensity, color]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}

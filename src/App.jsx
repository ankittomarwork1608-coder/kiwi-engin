import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PlatformView from './components/views/PlatformView';
import SchemaForgeView from './components/views/SchemaForgeView';
import QueryPlaygroundView from './components/views/QueryPlaygroundView';
import EndpointVaultView from './components/views/EndpointVaultView';
import ArchitectureView from './components/views/ArchitectureView';
import FunctionsView from './components/views/FunctionsView';
import DocsView from './components/views/DocsView';
import AuthView from './components/views/AuthView';
import { ToastProvider } from './context/ToastContext';

export default function App() {
  const [currentView, setCurrentView] = useState('forge');
  const [activePlaygroundEndpoint, setActivePlaygroundEndpoint] = useState(null);
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);

  // Background Constellation Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.5 + 0.8,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Move & draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(184, 255, 44, 0.25)';
        ctx.fill();
      });

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(184, 255, 44, ${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Spotlight follow cursor
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleNavigate = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPlayground = (endpoint) => {
    setActivePlaygroundEndpoint(endpoint || null);
    setCurrentView('playground');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenForge = () => {
    setCurrentView('forge');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#090A0F] text-zinc-100 flex flex-col relative selection:bg-kiwi selection:text-black">
        {/* Background Ambience & Grid */}
        <div className="grid-backdrop" />
        <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />

        {/* Cursor Spotlight Glow */}
        <div
          ref={spotlightRef}
          className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full bg-kiwi/5 blur-[120px] pointer-events-none transition-transform duration-75 ease-out z-0 hidden lg:block"
        />

        {/* Main App Container */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar currentView={currentView} onNavigate={handleNavigate} />
          
          <main className="flex-1">
            {currentView === 'forge' && (
              <SchemaForgeView 
                onOpenPlayground={handleOpenPlayground} 
                onOpenVault={() => handleNavigate('vault')} 
              />
            )}
            {currentView === 'playground' && (
              <QueryPlaygroundView 
                initialEndpoint={activePlaygroundEndpoint} 
                onOpenForge={handleOpenForge} 
              />
            )}
            {currentView === 'vault' && (
              <EndpointVaultView 
                onOpenPlayground={handleOpenPlayground} 
                onOpenForge={handleOpenForge} 
              />
            )}
            {currentView === 'platform' && <PlatformView onNavigate={handleNavigate} />}
            {currentView === 'architecture' && <ArchitectureView />}
            {currentView === 'functions' && <FunctionsView />}
            {currentView === 'docs' && <DocsView onNavigate={handleNavigate} />}
            {currentView === 'auth' && <AuthView />}
          </main>

          <Footer onNavigate={handleNavigate} />
        </div>
      </div>
    </ToastProvider>
  );
}

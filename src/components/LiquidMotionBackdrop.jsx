import React, { useState } from 'react';

export default function LiquidMotionBackdrop({ children, className = '' }) {
  const [ripples, setRipples] = useState([]);

  // Spawn organic liquid ripple on click
  const handleContainerClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newRipple = {
      id: Date.now() + Math.random(),
      x,
      y,
    };

    setRipples((prev) => [...prev.slice(-6), newRipple]);

    // Clean up ripple after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 2200);
  };

  return (
    <div 
      onClick={handleContainerClick}
      className={`relative min-h-[85vh] flex items-center justify-center overflow-hidden py-10 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {/* SVG Gooey Liquid Filter Definition */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="liquidGoo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -9"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>

          {/* Liquid Gradients */}
          <linearGradient id="liquidGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A3E635" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#10B981" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#064E3B" stopOpacity="0.10" />
          </linearGradient>

          <linearGradient id="liquidGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.40" />
            <stop offset="60%" stopColor="#65A30D" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.05" />
          </linearGradient>
        </defs>
      </svg>

      {/* Layer 1: Gooey Morphing Liquid Background Blobs */}
      <div 
        className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
        style={{ filter: 'url(#liquidGoo)' }}
      >
        {/* Blob 1: Top-Left Organic Morph */}
        <div 
          className="absolute w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] -top-16 -left-12 bg-gradient-to-tr from-lime-500/25 via-emerald-500/20 to-teal-900/10 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-liquid-blob-1 blur-md"
        />

        {/* Blob 2: Bottom-Right Organic Morph */}
        <div 
          className="absolute w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] -bottom-16 -right-12 bg-gradient-to-bl from-kiwi/20 via-emerald-600/15 to-transparent rounded-[60%_40%_30%_70%/50%_60%_30%_60%] animate-liquid-blob-2 blur-md"
        />

        {/* Blob 3: Center Drifting Liquid Metaball */}
        <div 
          className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] top-1/3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-400/15 via-lime-400/20 to-cyan-500/10 rounded-[50%_50%_40%_60%/40%_60%_50%_50%] animate-liquid-blob-3 blur-md"
        />
      </div>

      {/* Layer 2: Interactive Liquid Ripple Waves on Click */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            style={{
              left: ripple.x - 40,
              top: ripple.y - 40,
            }}
            className="absolute w-20 h-20 rounded-full border-2 border-kiwi/50 bg-kiwi/15 animate-liquid-ripple pointer-events-none"
          />
        ))}
      </div>

      {/* Layer 3: Smooth Animated Liquid Wave Underlay */}
      <div className="absolute bottom-0 left-0 right-0 h-36 pointer-events-none overflow-hidden opacity-35 z-0">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full animate-liquid-wave"
        >
          <path
            d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,60 L1200,120 L0,120 Z"
            fill="url(#liquidGrad1)"
          />
          <path
            d="M0,30 C200,10 400,80 650,30 C900,-20 1050,70 1200,40 L1200,120 L0,120 Z"
            fill="url(#liquidGrad2)"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Layer 4: Content Container with Glassmorphic Fluid Sheen */}
      <div className="relative z-10 w-full max-w-xl">
        {children}
      </div>
    </div>
  );
}

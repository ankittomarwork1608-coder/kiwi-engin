import React from 'react';

export default function NeonLogo({ size = 'md', className = '' }) {
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  const dimension = isSm ? 28 : isLg ? 44 : 34;

  return (
    <div className={`flex items-center gap-2.5 group select-none ${className}`}>
      {/* SVG Cyber Neon Emblem */}
      <div className="relative flex items-center justify-center">
        {/* Ambient Neon Backlight Halo */}
        <div 
          className="absolute inset-0 rounded-xl bg-kiwi/25 blur-md group-hover:bg-kiwi/40 transition-all duration-300 pointer-events-none" 
        />

        <svg
          width={dimension}
          height={dimension}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 transition-transform duration-300 group-hover:scale-105"
        >
          <defs>
            {/* Neon Glow Filter */}
            <filter id="neonFilter" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="1.8" result="blur1" />
              <feGaussianBlur stdDeviation="3.5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Neon Linear Gradients */}
            <linearGradient id="neonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#CDFF6A" />
              <stop offset="50%" stopColor="#B8FF2C" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>

            <linearGradient id="coreGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#B8FF2C" />
            </linearGradient>
          </defs>

          {/* Dark Glass Hex Background */}
          <polygon
            points="24,3 43,14 43,34 24,45 5,34 5,14"
            fill="#090B10"
            stroke="#1E2638"
            strokeWidth="1.5"
            className="transition-colors group-hover:stroke-kiwi/40"
          />

          {/* Outer Neon Orbit Circuit */}
          <polygon
            points="24,6 40,15 40,33 24,42 8,33 8,15"
            fill="none"
            stroke="url(#neonGrad)"
            strokeWidth="1.5"
            strokeDasharray="18 4"
            filter="url(#neonFilter)"
            opacity="0.85"
            className="animate-pulse"
          />

          {/* Inner Quantum Core Grid */}
          <circle
            cx="24"
            cy="24"
            r="8"
            fill="#0E121A"
            stroke="#B8FF2C"
            strokeWidth="1"
            opacity="0.6"
          />

          {/* Neon Lightning / Reactor Filament */}
          <path
            d="M26 13L17 25H24L22 35L31 23H24L26 13Z"
            fill="url(#coreGlow)"
            filter="url(#neonFilter)"
            stroke="#FFFFFF"
            strokeWidth="0.5"
          />

          {/* Hotspot Spark */}
          <circle cx="24" cy="24" r="1.5" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Typography with Neon Highlights */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className="font-extrabold text-white text-[15px] tracking-tight font-sans">
            APIFORGE
          </span>
          <span className="font-extrabold text-kiwi text-[15px] tracking-tight font-sans neon-text-glow">
            PORTAL
          </span>
          <span className="ml-1 px-1.5 py-0.5 text-[9px] font-mono font-bold rounded bg-kiwi/15 border border-kiwi/40 text-kiwi shadow-[0_0_8px_rgba(184,255,44,0.3)]">
            v1.0
          </span>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 mt-0.5 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-kiwi animate-ping" />
          <span>REST ➔ GraphQL Engine</span>
        </span>
      </div>
    </div>
  );
}

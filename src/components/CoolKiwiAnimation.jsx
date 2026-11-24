import React, { useState, useEffect } from 'react';

export default function CoolKiwiAnimation({ isPasswordFocused = false, isTyping = false, mode = 'login' }) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWinking, setIsWinking] = useState(false);

  // Natural blinking interval
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 3500);

    return () => clearInterval(blinkInterval);
  }, []);

  const handleKiwiClick = () => {
    setIsWinking(true);
    setTimeout(() => setIsWinking(false), 800);
  };

  return (
    <div 
      onClick={handleKiwiClick}
      className="relative flex flex-col items-center justify-center cursor-pointer select-none group"
      title="Click me!"
    >
      {/* Ambient Soft Neon Ground Shadow */}
      <div className="absolute -bottom-2 w-28 h-5 bg-kiwi/15 rounded-full blur-md group-hover:bg-kiwi/25 transition-all duration-300" />

      {/* Floating Bobbing Wrapper */}
      <div className="relative animate-bounce" style={{ animationDuration: '3.2s' }}>
        
        {/* Steam / Cooking Aroma Particles (Cook Kiwi feature) */}
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 flex items-center gap-1.5 pointer-events-none">
          <span className="w-1.5 h-3 bg-kiwi/40 rounded-full animate-pulse blur-[0.5px]" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-4 bg-lime-300/60 rounded-full animate-pulse blur-[0.5px]" style={{ animationDelay: '300ms' }} />
          <span className="w-1.5 h-3 bg-kiwi/40 rounded-full animate-pulse blur-[0.5px]" style={{ animationDelay: '600ms' }} />
        </div>

        {/* SVG Animated Cool Kiwi */}
        <svg
          width="130"
          height="130"
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          <defs>
            {/* Outer fuzzy kiwi shell gradient */}
            <radialGradient id="kiwiSkin" cx="50%" cy="50%" r="50%">
              <stop offset="65%" stopColor="#78350F" />
              <stop offset="95%" stopColor="#451A03" />
            </radialGradient>

            {/* Vibrant kiwi meat gradient */}
            <radialGradient id="kiwiFlesh" cx="50%" cy="50%" r="50%">
              <stop offset="45%" stopColor="#A3E635" />
              <stop offset="85%" stopColor="#65A30D" />
              <stop offset="100%" stopColor="#4D7C0F" />
            </radialGradient>

            {/* Inner creamy white core */}
            <radialGradient id="kiwiCore" cx="50%" cy="50%" r="50%">
              <stop offset="20%" stopColor="#FEF9C3" />
              <stop offset="70%" stopColor="#ECFCCB" />
              <stop offset="100%" stopColor="#D9F99D" />
            </radialGradient>

            {/* Soft Kiwi Glow Filter */}
            <filter id="softKiwiGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Top Leaf / Cyber Antenna */}
          <path
            d="M80 20C82 10 94 8 98 14C96 22 86 24 80 25"
            fill="#84CC16"
            stroke="#4D7C0F"
            strokeWidth="1.5"
          />
          <path
            d="M78 20C74 12 65 11 62 17C66 23 74 24 78 25"
            fill="#65A30D"
            stroke="#365314"
            strokeWidth="1.5"
          />

          {/* Outer Shell (Fuzzy Brown Kiwi Border) */}
          <ellipse
            cx="80"
            cy="88"
            rx="66"
            ry="60"
            fill="url(#kiwiSkin)"
            stroke="#291205"
            strokeWidth="3"
            filter="drop-shadow(0 8px 16px rgba(0,0,0,0.45))"
          />

          {/* Sliced Kiwi Green Flesh */}
          <ellipse
            cx="80"
            cy="88"
            rx="56"
            ry="50"
            fill="url(#kiwiFlesh)"
            stroke="#365314"
            strokeWidth="2"
          />

          {/* Flesh Starburst Rays */}
          {Array.from({ length: 14 }).map((_, i) => {
            const angle = (i * 360) / 14;
            const rad = (angle * Math.PI) / 180;
            const x1 = 80 + Math.cos(rad) * 22;
            const y1 = 88 + Math.sin(rad) * 19;
            const x2 = 80 + Math.cos(rad) * 44;
            const y2 = 88 + Math.sin(rad) * 38;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#BEF264"
                strokeWidth="1.5"
                opacity="0.45"
                strokeLinecap="round"
              />
            );
          })}

          {/* Radial Black Kiwi Seeds */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 360) / 12 + 15;
            const rad = (angle * Math.PI) / 180;
            const cx = 80 + Math.cos(rad) * 26;
            const cy = 88 + Math.sin(rad) * 22;
            return (
              <ellipse
                key={i}
                cx={cx}
                cy={cy}
                rx="2"
                ry="3.5"
                transform={`rotate(${angle + 90} ${cx} ${cy})`}
                fill="#18181B"
              />
            );
          })}

          {/* Creamy White Center Core */}
          <ellipse
            cx="80"
            cy="88"
            rx="20"
            ry="17"
            fill="url(#kiwiCore)"
          />

          {/* Blushing Cheeks */}
          <ellipse cx="68" cy="94" rx="4.5" ry="2.5" fill="#F472B6" opacity="0.65" />
          <ellipse cx="92" cy="94" rx="4.5" ry="2.5" fill="#F472B6" opacity="0.65" />

          {/* === INTERACTIVE EYES === */}
          {isPasswordFocused ? (
            /* Peek-a-boo: covering / peeking eyes when typing password */
            <g>
              {/* Cute squinting peeking eyes */}
              <path d="M70 85Q74 88 78 85" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M82 85Q86 88 90 85" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" fill="none" />

              {/* Cute little hands covering eyes */}
              <ellipse cx="68" cy="85" rx="7" ry="5" fill="#65A30D" stroke="#365314" strokeWidth="1.5" />
              <ellipse cx="92" cy="85" rx="7" ry="5" fill="#65A30D" stroke="#365314" strokeWidth="1.5" />
            </g>
          ) : isBlinking ? (
            /* Closed Blinking Eyes */
            <g>
              <line x1="70" y1="86" x2="77" y2="86" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="83" y1="86" x2="90" y2="86" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          ) : isWinking ? (
            /* Winking Eye */
            <g>
              {/* Left Eye Open */}
              <circle cx="73" cy="86" r="4.5" fill="#18181B" />
              <circle cx="71.5" cy="84.5" r="1.5" fill="#FFFFFF" />
              {/* Right Eye Wink */}
              <path d="M83 87Q86 83 90 87" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            /* Normal Cute Big Eyes */
            <g>
              {/* Left Eye */}
              <circle cx="73" cy="86" r="4.5" fill="#18181B" />
              <circle cx="71.5" cy="84.5" r="1.8" fill="#FFFFFF" />
              <circle cx="74.5" cy="87.5" r="0.8" fill="#FFFFFF" />

              {/* Right Eye */}
              <circle cx="87" cy="86" r="4.5" fill="#18181B" />
              <circle cx="85.5" cy="84.5" r="1.8" fill="#FFFFFF" />
              <circle cx="88.5" cy="87.5" r="0.8" fill="#FFFFFF" />
            </g>
          )}

          {/* Cute Smile Mouth */}
          {isPasswordFocused ? (
            <path d="M77 92Q80 95 83 92" stroke="#18181B" strokeWidth="2" strokeLinecap="round" fill="none" />
          ) : (
            <path d="M76 92Q80 96 84 92" stroke="#18181B" strokeWidth="2" strokeLinecap="round" fill="none" />
          )}

          {/* Little Cyber Headset or Chef Hat Accent */}
          <circle cx="58" cy="72" r="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1" />
          <path d="M58 72Q80 62 102 72" stroke="#3B82F6" strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
          <circle cx="102" cy="72" r="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1" />
        </svg>
      </div>

      {/* Floating Status Tag */}
      <div className="mt-1 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#111420] border border-[#232b3f] shadow-md">
        <span className="w-1.5 h-1.5 rounded-full bg-kiwi animate-ping" />
        <span className="font-mono text-[10px] text-zinc-400">
          {isPasswordFocused 
            ? '🙈 Shh! Keeping secrets safe...' 
            : mode === 'create' 
            ? '✨ Welcome to Kiwi Engine!' 
            : '🥝 Ready to compile!'}
        </span>
      </div>
    </div>
  );
}

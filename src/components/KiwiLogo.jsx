import React from 'react';

/**
 * Custom geometric vector monogram logo for Kiwi Engine.
 * Crisp angular prism "K" mark in Signature Orange (#FF7900).
 */
export function KiwiMark({ className = 'w-8 h-8', color = '#FF7900' }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kiwi Engine Logo Mark"
    >
      {/* Left vertical chamfered stem */}
      <path
        d="M6 6H20V22L14 28V50H6V6Z"
        fill={color}
      />
      {/* Central prism core */}
      <path
        d="M14 28L26 16V40L14 28Z"
        fill={color}
      />
      {/* Upper directional vector wing */}
      <path
        d="M24 23L41 6H58L34 29L24 23Z"
        fill={color}
      />
      {/* Lower directional vector wing */}
      <path
        d="M24 33L34 27L58 50H41L24 33Z"
        fill={color}
      />
    </svg>
  );
}

export default function KiwiLogo({
  size = 'md',
  showWordmark = true,
  wordmarkText = 'KIWI ENGINE',
  badge = false,
  className = '',
}) {
  const sizes = {
    sm: { box: 'w-7 h-7', mark: 'w-4 h-4', text: 'text-base' },
    md: { box: 'w-9 h-9', mark: 'w-5 h-5', text: 'text-xl' },
    lg: { box: 'w-12 h-12', mark: 'w-7 h-7', text: 'text-3xl' },
    poster: { box: 'w-16 h-16', mark: 'w-12 h-12', text: 'text-5xl sm:text-6xl' },
  };

  const s = sizes[size] || sizes.md;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {badge ? (
        <div
          className={`${s.box} bg-[#171717] border border-[#FF7900]/40 rounded-[2px] flex items-center justify-center shrink-0`}
        >
          <KiwiMark className={s.mark} color="#FF7900" />
        </div>
      ) : (
        <KiwiMark className={`${s.mark} shrink-0`} color="#FF7900" />
      )}

      {showWordmark && (
        <span className={`font-bold text-white tracking-tight leading-none font-sans ${s.text}`}>
          {wordmarkText === 'KIWI ENGINE' ? (
            <>
              KIWI <span className="text-[#FF7900]">ENGINE</span>
            </>
          ) : (
            wordmarkText
          )}
        </span>
      )}
    </div>
  );
}

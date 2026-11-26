import React from 'react';
import { LayoutGrid } from 'lucide-react';
import { KiwiMark } from './KiwiLogo';

export default function Navbar({ currentView, onNavigate }) {
  const handleSelect = (id) => {
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#080808]/75 backdrop-blur-xl border-b border-white/10 select-none">
      {/* Primary Brand & Top Actions Row */}
      <div className="w-full px-6 sm:px-10 lg:px-16 h-18 py-3.5 flex items-center justify-between gap-4">

        {/* Brand: Kiwi Engine — Vivid Motion style serif */}
        <div
          onClick={() => handleSelect('platform')}
          className="flex items-center gap-3 cursor-pointer shrink-0"
        >
          <KiwiMark className="w-6 h-6" color="#FF7900" />
          <span
            className="text-xl sm:text-2xl text-white tracking-tight"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Kiwi Engine<sup className="text-[10px] font-sans ml-0.5 text-white/40">®</sup>
          </span>
        </div>

        {/* Right Action Section */}
        <div className="flex items-center justify-end gap-3.5 shrink-0">
          {/* HOME / Sign In pill button */}
          <button
            onClick={() => handleSelect('login')}
            className="px-4 py-2 bg-transparent hover:bg-white/[0.06] text-white/90 hover:text-white border border-white/15 font-mono text-xs tracking-wider uppercase rounded-[2px] transition-all duration-300 flex items-center gap-2"
          >
            <span>HOME</span>
            <LayoutGrid className="w-3.5 h-3.5 text-[#FF7900]" />
          </button>
        </div>
      </div>
    </header>
  );
}

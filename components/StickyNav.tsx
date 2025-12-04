import React from 'react';
import Link from 'next/link';

export const StickyNav: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference text-paper px-6 py-4 flex justify-between items-center border-b border-paper/10 backdrop-blur-sm">
      <div className="font-art font-bold text-xl tracking-tighter">
        K & V
      </div>
      <div className="hidden md:flex gap-8 font-mono text-xs uppercase tracking-widest">
      
      </div>
      <button className="border border-paper px-4 py-2 rounded-full text-xs font-mono uppercase hover:bg-paper hover:text-black transition-all">
        Get In Touch
      </button>
    </nav>
  );
};

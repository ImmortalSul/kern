'use client';

import React, { useEffect, useState } from 'react';

export const HeroSection: React.FC = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20">
      
      {/* Background kinetic elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20 select-none flex flex-col justify-between">
        <div 
          className="whitespace-nowrap text-[20vw] font-art font-bold leading-none text-outline opacity-30"
          style={{ transform: `translateX(-${offset * 0.2}px)` }}
        >
          WEIGHT WEIGHT WEIGHT
        </div>
        <div 
          className="whitespace-nowrap text-[20vw] font-art font-bold leading-none text-outline opacity-30 self-end"
          style={{ transform: `translateX(${offset * 0.2}px)` }}
        >
          SPACE SPACE SPACE
        </div>
      </div>

      <div className="z-10 text-center px-4 mix-blend-normal">
        <h1 className="font-serif italic text-6xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-6 animate-float">
          <span className="block hover:text-accent-lime transition-colors duration-500 cursor-default">WORDS</span>
          <span className="block text-outline hover:text-paper hover:text-outline-none transition-colors duration-500 cursor-default">ARE</span>
          <span className="block chromatic-text hover:text-accent-pink transition-colors duration-500 cursor-default">MATTER</span>
        </h1>
        
        <div className="mt-12 max-w-md mx-auto">
          <p className="font-grotesk text-sm md:text-base uppercase tracking-widest border-t border-paper/30 pt-4 text-justify">
            We do not write content. We engineer typographic landscapes where meaning is structural. Welcome to the architecture of language.
          </p>
        </div>
      </div>

      <div className="absolute bottom-10 animate-bounce">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
};

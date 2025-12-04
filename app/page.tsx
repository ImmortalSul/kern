import React from 'react';
import { StickyNav } from '../components/StickyNav';
import { HeroSection } from '../components/HeroSection';
import { ManifestoSection } from '../components/ManifestoSection';
import { GallerySection } from '../components/GallerySection';
import { AIConsultant } from '../components/AIConsultant';

export default function Page() {
  return (
    <div className="bg-void text-paper min-h-screen selection:bg-accent-lime selection:text-void scroll-smooth">
      <StickyNav />
      
      <main>
        <HeroSection />
        <ManifestoSection />
        
        {/* Transitional Banner */}
        <div className="bg-accent-pink overflow-hidden py-4">
          <div className="animate-marquee whitespace-nowrap font-grotesk text-4xl font-bold text-void uppercase tracking-tight">
            Structure — Rhythm — Tension — Release — Structure — Rhythm — Tension — Release — Structure — Rhythm — Tension — Release —
          </div>
        </div>

        <GallerySection />
        <AIConsultant />
      </main>

      <footer className="bg-void py-12 border-t border-paper/10 text-center font-mono text-xs text-paper/40">
        <p>KERN & VOID &copy; 2025. All Type Reserved.</p>
        <p className="mt-2">Sul do be coding</p>
      </footer>
    </div>
  );
}

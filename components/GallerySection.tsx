import React from 'react';

const GalleryItem: React.FC<{ letter: string; font: string; desc: string; color?: string }> = ({ letter, font, desc, color }) => (
  <div className="group relative border border-paper/20 h-96 flex flex-col justify-between p-6 overflow-hidden transition-all duration-500 hover:bg-paper hover:text-void">
    <div className="font-mono text-xs uppercase opacity-50 flex justify-between">
      <span>{font}</span>
      <span>{desc}</span>
    </div>
    
    <div className={`text-9xl self-center transition-transform duration-700 group-hover:scale-150 group-hover:rotate-12 ${color}`}>
      {letter}
    </div>
    
    <div className="translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
      <p className="font-sans text-sm leading-tight max-w-[80%]">
        An exploration of negative space and structural integrity within the glyph.
      </p>
    </div>
  </div>
);

export const GallerySection: React.FC = () => {
  return (
    <section id="gallery" className="min-h-screen py-32 px-6">
      <div className="mb-20 text-center">
        <h2 className="font-art text-6xl md:text-8xl mb-4">GLYPHIC STUDY</h2>
        <p className="font-mono text-accent-lime uppercase tracking-widest">Specimens 2024</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 max-w-7xl mx-auto border border-paper/20">
        <GalleryItem letter="Aa" font="Playfair Display" desc="Modern Serif" />
        <GalleryItem letter="Gg" font="Space Grotesk" desc="Humanist Sans" color="text-accent-lime" />
        <GalleryItem letter="Q" font="Syne" desc="Art Nouveau" />
        <GalleryItem letter="&" font="Inter" desc="Strict Utility" color="text-accent-pink" />
        <GalleryItem letter="Br" font="Playfair" desc="Ligature" />
        <GalleryItem letter="?" font="Syne" desc="Inquiry" color="text-accent-blue" />
      </div>
    </section>
  );
};

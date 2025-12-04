import React from 'react';

export const ManifestoSection: React.FC = () => {
  return (
    <section id="manifesto" className="min-h-screen bg-paper text-void py-32 px-6 md:px-24 flex flex-col justify-center relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          <div className="md:col-span-4 sticky top-32">
            <span className="font-mono text-xs uppercase tracking-[0.3em] border-b border-void pb-2 block mb-6">
              01 — The Philosophy
            </span>
            <h2 className="font-grotesk text-5xl font-bold leading-none mb-8">
              Typography is not <span className="text-accent-blue italic font-serif">invisible.</span>
            </h2>
          </div>

          <div className="md:col-span-8 space-y-16">
            <p className="font-serif text-3xl md:text-5xl leading-tight">
              We reject the notion that type should be a crystal goblet. In our world, the vessel colors the wine. The curve of a 'Q' can dictate the emotional resonance of a brand more effectively than the copy itself.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans text-lg text-void/80 leading-relaxed">
              <p>
                Every pixel of whitespace is a decision. Every ligature is a handshake. We treat letterforms as sculpture, carving away the unnecessary to reveal the inherent authority of the word.
              </p>
              <p>
                From the microscopic tension of kerning pairs to the monumental impact of display headers, we orchestrate reading experiences that feel like inhaling specific, curated air.
              </p>
            </div>
          </div>

        </div>
      </div>
      
      {/* Decorative large glyph */}
      <div className="absolute right-[-5%] top-[20%] text-[40rem] font-serif italic text-void/5 pointer-events-none select-none">
        &
      </div>
    </section>
  );
};

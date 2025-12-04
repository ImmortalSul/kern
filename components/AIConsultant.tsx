'use client';

import React, { useState } from 'react';
import { getTypographicConsultation } from '../services/geminiService';
import { TypoConsultation } from '../types';

export const AIConsultant: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TypoConsultation | null>(null);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResult(null);
    const data = await getTypographicConsultation(input);
    setResult(data);
    setLoading(false);
  };

  return (
    <section id="consultant" className="min-h-screen bg-accent-lime text-void py-32 px-6 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full">
        
        <div className="mb-12 text-center">
          <h2 className="font-grotesk text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            THE TYPOGRAPHER'S EYE
          </h2>
          <p className="font-serif italic text-2xl md:text-3xl max-w-2xl mx-auto">
            Let our AI curator analyze the soul of your project and prescribe its typographic voice.
          </p>
        </div>

        <form onSubmit={handleConsult} className="relative mb-16">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your brand or project..."
            className="w-full bg-transparent border-b-2 border-void text-2xl md:text-4xl py-4 focus:outline-none focus:border-void/50 placeholder:text-void/40 font-mono"
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-0 top-1/2 -translate-y-1/2 font-bold uppercase tracking-widest hover:opacity-60 disabled:opacity-30"
          >
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </form>

        {loading && (
          <div className="flex justify-center my-12">
            <div className="font-art text-4xl animate-pulse">Calculating Kerning Pairs...</div>
          </div>
        )}

        {result && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-float" style={{ animationDuration: '1s', animationIterationCount: 1 }}>
            
            <div className="bg-white p-8 shadow-2xl rotate-1">
              <h3 className="font-mono text-xs uppercase tracking-widest mb-4 text-gray-500">Analysis</h3>
              <p className="font-serif text-xl leading-relaxed">
                "{result.analysis}"
              </p>
            </div>

            <div className="space-y-6">
              {result.recommendations.map((rec, idx) => (
                <div key={idx} className="bg-void text-paper p-8 shadow-2xl -rotate-1 hover:rotate-0 transition-transform duration-300">
                  <div className="flex justify-between items-baseline border-b border-paper/20 pb-4 mb-4">
                    <span className="font-art text-2xl">{rec.vibe}</span>
                    <span className="font-mono text-xs text-accent-lime">Option 0{idx + 1}</span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="text-4xl font-serif">{rec.headerFont}</div>
                    <div className="text-lg font-sans opacity-80">{rec.bodyFont}</div>
                  </div>
                  <p className="text-sm font-mono opacity-60 leading-relaxed">
                    {rec.rationale}
                  </p>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </section>
  );
};

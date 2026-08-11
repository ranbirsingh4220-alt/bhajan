import React, { useState, useEffect } from 'react';
import { NOSTALGIC_QUOTES } from '../data/bhajansData';
import { Radio } from 'lucide-react';

export const NostalgicQuotes: React.FC = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % NOSTALGIC_QUOTES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto my-3 px-4 text-center">
      <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-2xl px-5 py-2.5 rounded-full border border-white/10 shadow-2xl">
        <Radio className="w-4 h-4 text-amber-500 animate-pulse shrink-0" />
        <p key={quoteIndex} className="font-kalam text-amber-200/90 text-xs sm:text-sm transition-all duration-700 italic border-l border-amber-500/40 pl-3 leading-relaxed">
          "{NOSTALGIC_QUOTES[quoteIndex]}"
        </p>
      </div>
    </div>
  );
};

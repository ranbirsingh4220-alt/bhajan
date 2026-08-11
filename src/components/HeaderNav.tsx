import React from 'react';
import { Search, Plus, Disc, Sun, Sparkles, Music } from 'lucide-react';

interface HeaderNavProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenMalaCounter: () => void;
  onOpenCustomModal: () => void;
  onOfferPetals: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenMalaCounter,
  onOpenCustomModal,
  onOfferPetals
}) => {
  const categories = [
    { id: 'all', label: 'Sabhi Bhakti (All)' },
    { id: 'bhajan', label: 'Bhajans' },
    { id: 'aarti', label: 'Subah Ki Aarti' },
    { id: 'mantra', label: 'Mantras' },
    { id: 'raga', label: 'Morning Ragas' },
    { id: 'stotram', label: 'Stotram' }
  ];

  return (
    <header className="w-full max-w-6xl mx-auto px-4 pt-8 pb-3 z-20 flex flex-col items-center">
      {/* Top Header Badge & Title */}
      <div className="flex flex-col items-center text-center mb-6 gap-3">
        <div className="px-4 py-1 border border-amber-500/40 bg-amber-500/5 rounded-full text-[11px] uppercase tracking-[0.2em] text-amber-500 font-sans font-semibold flex items-center gap-2 backdrop-blur-md">
          <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
          <span>Nostalgic Morning Selection</span>
        </div>

        <h1 className="text-4xl sm:text-7xl font-bold font-yatra text-amber-100 tracking-tight text-center leading-tight drop-shadow-[0_4px_25px_rgba(217,119,6,0.3)]">
          Subah Ke <span className="text-amber-500 italic">Bhajan</span>
        </h1>
        <p className="font-kalam text-amber-200/70 text-sm sm:text-base tracking-wide">
          Nostalgic 90s Cassette Deck • Mandir Ghanti • Prabhatiya Morning Ragas
        </p>
      </div>

      {/* Action Bar: Search & Spiritual Tools */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 bg-white/5 backdrop-blur-2xl border border-white/10 p-3 sm:p-4 rounded-3xl shadow-2xl">
        {/* Search Field */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500/80" />
          <input
            type="text"
            placeholder="Search Bhajans, Mantras..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-black/40 border border-amber-500/30 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-amber-100 placeholder:text-amber-200/40 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 transition-all"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={onOpenMalaCounter}
            className="flex items-center gap-1.5 bg-white/5 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap active:scale-95"
            title="Open 108 Bead Mantra Jaap Counter"
          >
            <Disc className="w-3.5 h-3.5 text-amber-400" />
            <span>108 Mala</span>
          </button>

          <button
            onClick={onOpenCustomModal}
            className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] whitespace-nowrap active:scale-95"
            title="Add Custom YouTube Bhakti Video"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Add Cassette</span>
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="w-full flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-amber-500 text-stone-950 font-bold shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                : 'bg-white/5 text-amber-200/80 hover:text-amber-200 border border-white/10 hover:border-amber-500/40'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </header>
  );
};

import React from 'react';
import { Track } from '../types';
import { playCassetteClick } from '../utils/soundEffects';
import { RotateCw, Disc, Sparkles } from 'lucide-react';

interface VintageCassetteProps {
  track: Track;
  isPlaying: boolean;
  progressPercent: number; // 0 to 100
  activeSide: 'A' | 'B';
  onFlipSide: () => void;
  onCassetteClick?: (e: React.MouseEvent) => void;
  cassetteBrand?: string;
}

export const VintageCassette: React.FC<VintageCassetteProps> = ({
  track,
  isPlaying,
  progressPercent,
  activeSide,
  onFlipSide,
  onCassetteClick,
  cassetteBrand = 'T-Series Bhakti'
}) => {
  // Calculate reel tape roll sizes based on progress (0% to 100%)
  // Left tape shrinks from ~42px down to ~18px
  // Right tape grows from ~18px up to ~42px
  const leftTapeRadius = Math.max(16, 42 - (progressPercent / 100) * 24);
  const rightTapeRadius = Math.max(16, 18 + (progressPercent / 100) * 24);

  // Color scheme variants for the cassette body & sticker
  const getColorClasses = () => {
    switch (track.cassetteColor) {
      case 'saffron':
        return {
          sticker: 'bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white',
          border: 'border-amber-500/30',
          accent: 'text-amber-300',
          badge: 'bg-amber-950 text-amber-300 border-amber-500/50'
        };
      case 'gold':
        return {
          sticker: 'bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-amber-950 font-bold',
          border: 'border-yellow-400/40',
          accent: 'text-amber-950',
          badge: 'bg-amber-900 text-yellow-300 border-yellow-500/50'
        };
      case 'vintage-red':
        return {
          sticker: 'bg-gradient-to-r from-red-700 via-rose-800 to-red-900 text-white',
          border: 'border-red-500/30',
          accent: 'text-red-200',
          badge: 'bg-stone-950 text-red-400 border-red-500/40'
        };
      case 'blue':
        return {
          sticker: 'bg-gradient-to-r from-indigo-800 via-blue-700 to-sky-800 text-white',
          border: 'border-blue-400/30',
          accent: 'text-sky-200',
          badge: 'bg-slate-950 text-sky-300 border-sky-500/40'
        };
      case 'black':
      default:
        return {
          sticker: 'bg-gradient-to-r from-stone-900 via-neutral-800 to-stone-900 text-amber-200 border border-amber-500/20',
          border: 'border-amber-500/20',
          accent: 'text-amber-400',
          badge: 'bg-amber-950 text-amber-400 border-amber-500/30'
        };
    }
  };

  const colors = getColorClasses();

  const handleSideToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    playCassetteClick();
    onFlipSide();
  };

  return (
    <div className="relative z-10 flex flex-col items-center my-6 group select-none">
      {/* Cassette Main Visualization Deck */}
      <div
        onClick={onCassetteClick}
        title="Click cassette deck to ring temple bell & offer flowers"
        className="w-[340px] sm:w-[440px] h-[220px] sm:h-[280px] bg-[#e2e2e2] rounded-[18px] p-4 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.8)] border-b-4 border-gray-400 relative overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99]"
      >
        {/* Cassette Screw Details */}
        <div className="absolute top-3 left-3 w-3 h-3 bg-gray-400 rounded-full shadow-inner flex items-center justify-center">
          <div className="w-1.5 h-0.5 bg-gray-600 rotate-45"></div>
        </div>
        <div className="absolute top-3 right-3 w-3 h-3 bg-gray-400 rounded-full shadow-inner flex items-center justify-center">
          <div className="w-1.5 h-0.5 bg-gray-600 -rotate-45"></div>
        </div>
        <div className="absolute bottom-3 left-3 w-3 h-3 bg-gray-400 rounded-full shadow-inner flex items-center justify-center">
          <div className="w-1.5 h-0.5 bg-gray-600 rotate-12"></div>
        </div>
        <div className="absolute bottom-3 right-3 w-3 h-3 bg-gray-400 rounded-full shadow-inner flex items-center justify-center">
          <div className="w-1.5 h-0.5 bg-gray-600 -rotate-30"></div>
        </div>

        {/* Label Sticker */}
        <div className={`w-full h-[140px] sm:h-[180px] rounded-lg p-3 sm:p-4 flex flex-col justify-between shadow-inner relative overflow-hidden ${colors.sticker}`}>
          <div className="flex justify-between items-start font-sans font-black text-[10px] text-white/90">
            <span>{activeSide} • SIDE</span>
            <span className="px-2 py-0.5 bg-black/90 text-amber-300 rounded italic font-yatra tracking-wider">{cassetteBrand}</span>
            <span>STEREO</span>
          </div>

          {/* Spools Area */}
          <div className="flex justify-center items-center gap-8 sm:gap-12 py-1 sm:py-2">
            {/* Left Spool */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center border-4 border-black/10 shadow-inner relative">
              <div
                className="absolute rounded-full bg-zinc-950/80 transition-all duration-300"
                style={{ width: `${leftTapeRadius}px`, height: `${leftTapeRadius}px` }}
              ></div>
              <div className={`w-11 h-11 sm:w-14 sm:h-14 bg-zinc-900 rounded-full flex items-center justify-center z-10 ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
                <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-zinc-400 rounded-full"></div>
              </div>
              <div className="absolute inset-0 border-4 border-dashed border-zinc-300/60 rounded-full pointer-events-none"></div>
            </div>

            {/* Right Spool */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center border-4 border-black/10 shadow-inner relative">
              <div
                className="absolute rounded-full bg-zinc-950/80 transition-all duration-300"
                style={{ width: `${rightTapeRadius}px`, height: `${rightTapeRadius}px` }}
              ></div>
              <div className={`w-11 h-11 sm:w-14 sm:h-14 bg-zinc-900 rounded-full flex items-center justify-center z-10 ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
                <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-zinc-400 rounded-full"></div>
              </div>
              <div className="absolute inset-0 border-4 border-dashed border-zinc-300/60 rounded-full pointer-events-none"></div>
            </div>
          </div>

          {/* Title on Sticker */}
          <div className="text-center text-white text-base sm:text-xl font-bold tracking-wide mt-1 truncate" style={{ fontFamily: "'Palatino', 'Georgia', serif" }}>
            {track.title}
          </div>
        </div>

        {/* Tape Opening */}
        <div className="mt-2 sm:mt-3 w-[240px] sm:w-[300px] mx-auto h-[36px] sm:h-[45px] bg-[#d1d1d1] flex items-center justify-around px-8 [clip-path:polygon(8%_0,92%_0,100%_100%,0%_100%)] shadow-inner">
          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-zinc-800 shadow-inner"></div>
          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-zinc-800 shadow-inner"></div>
        </div>
      </div>

      {/* Now Playing Subtitle */}
      <p className="mt-6 font-sans text-amber-200/70 text-xs sm:text-sm tracking-[0.3em] uppercase text-center">
        Now playing: <span className="text-amber-400 font-semibold">{track.title}</span>
      </p>

      {/* Side Flip & Interactive Controls below Cassette */}
      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={handleSideToggle}
          className="flex items-center gap-1.5 bg-white/5 hover:bg-amber-500/20 text-amber-200 text-xs px-3.5 py-1.5 rounded-full border border-white/10 hover:border-amber-500/40 backdrop-blur-md transition-all shadow-md active:scale-95"
          title="Flip Cassette to Side A/B"
        >
          <RotateCw className="w-3.5 h-3.5 text-amber-400" />
          <span>Flip to Side {activeSide === 'A' ? 'B' : 'A'}</span>
        </button>

        <div className="flex items-center gap-1.5 text-[11px] text-amber-300/80 bg-black/40 px-3.5 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-md">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>Tap cassette deck for temple bells & petals</span>
        </div>
      </div>
    </div>
  );
};

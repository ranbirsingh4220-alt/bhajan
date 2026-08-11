import React, { useState } from 'react';
import { playTempleBell, playShankhSound, toggleTanpuraDrone, playCassetteClick } from '../utils/soundEffects';
import { Bell, Flame, Wind, Sparkles, Volume2, VolumeX } from 'lucide-react';

interface TempleDecorationProps {
  onOfferPetals: (x?: number, y?: number) => void;
}

export const TempleDecoration: React.FC<TempleDecorationProps> = ({ onOfferPetals }) => {
  const [isBellRinging, setIsBellRinging] = useState(false);
  const [isDiyaLit, setIsDiyaLit] = useState(true);
  const [isTanpuraActive, setIsTanpuraActive] = useState(false);
  const [isIncenseActive, setIsIncenseActive] = useState(true);

  const handleRingBell = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBellRinging(true);
    playTempleBell();
    onOfferPetals(e.clientX, e.clientY);
    setTimeout(() => setIsBellRinging(false), 1200);
  };

  const handleBlowShankh = (e: React.MouseEvent) => {
    e.stopPropagation();
    playShankhSound();
    onOfferPetals(e.clientX, e.clientY);
  };

  const handleToggleTanpura = (e: React.MouseEvent) => {
    e.stopPropagation();
    playCassetteClick();
    const newState = toggleTanpuraDrone(!isTanpuraActive);
    setIsTanpuraActive(newState);
  };

  const handleToggleDiya = (e: React.MouseEvent) => {
    e.stopPropagation();
    playCassetteClick();
    setIsDiyaLit(!isDiyaLit);
  };

  const handleToggleIncense = (e: React.MouseEvent) => {
    e.stopPropagation();
    playCassetteClick();
    setIsIncenseActive(!isIncenseActive);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-2 my-2 z-20">
      {/* Hanging Overhead Brass Bell */}
      <div className="flex items-center gap-3 bg-white/5 backdrop-blur-2xl p-2.5 px-4 rounded-3xl border border-white/10 shadow-2xl">
        <button
          onClick={handleRingBell}
          className="group relative flex flex-col items-center justify-center p-2 hover:bg-amber-500/10 rounded-2xl transition-all active:scale-95"
          title="Click to ring Mandir Ghanti (Temple Bell)"
        >
          {/* Bell Rope Hanging */}
          <div className="w-0.5 h-3 bg-gradient-to-b from-amber-600 to-amber-400 mb-0.5"></div>
          {/* Brass Bell Icon */}
          <div className={`text-amber-400 transform origin-top transition-transform ${isBellRinging ? 'animate-bell text-yellow-300' : 'group-hover:scale-110'}`}>
            <Bell className="w-7 h-7 fill-amber-400/20" />
          </div>
          <span className="text-[11px] font-kalam text-amber-300 mt-1 font-semibold">Ghanti (Bell)</span>
        </button>

        {/* Shankh / Conch Shell */}
        <button
          onClick={handleBlowShankh}
          className="group flex flex-col items-center justify-center p-2 hover:bg-amber-500/10 rounded-2xl transition-all active:scale-95"
          title="Blow Sankh (Conch Shell)"
        >
          <div className="text-amber-300 group-hover:scale-110 transition-transform">
            <Wind className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-kalam text-amber-300 mt-1 font-semibold">Shankh</span>
        </button>
      </div>

      {/* Diya & Agarbatti Center Altar Display */}
      <div className="flex items-center gap-6 bg-white/5 backdrop-blur-2xl py-2.5 px-6 rounded-3xl border border-white/10 shadow-2xl">
        {/* Interactive Diya */}
        <div
          onClick={handleToggleDiya}
          className="relative cursor-pointer flex flex-col items-center group"
          title={isDiyaLit ? 'Click to blow out Diya' : 'Click to light Aarti Diya'}
        >
          {/* Flame */}
          {isDiyaLit && (
            <div className="relative w-4 h-6 mb-0.5 animate-flame">
              <div className="w-full h-full bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-200 rounded-full [clip-path:polygon(50%_0%,100%_70%,50%_100%,0%_70%)] shadow-[0_0_15px_#f59e0b]"></div>
              <div className="absolute inset-1 bg-yellow-100 rounded-full blur-[1px] opacity-80"></div>
            </div>
          )}
          {!isDiyaLit && <div className="w-1 h-3 bg-stone-600 mb-0.5 rounded-full"></div>}

          {/* Diya Brass Vessel */}
          <div className="w-9 h-4 bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800 rounded-b-full border-t border-amber-400 shadow-md"></div>
          <span className="text-[10px] font-kalam text-amber-300/80 mt-1">Aarti Diya</span>
        </div>

        {/* Agarbatti (Incense Stick) with Smoke */}
        <div
          onClick={handleToggleIncense}
          className="relative cursor-pointer flex flex-col items-center group"
          title="Click to toggle Agarbatti fragrance & smoke"
        >
          {/* Smoke Animation */}
          {isIncenseActive && (
            <div className="relative w-4 h-8 mb-0.5 flex items-center justify-center overflow-visible">
              <div className="absolute w-1 h-1 bg-red-500 rounded-full animate-ping top-6"></div>
              <div className="absolute bottom-1 w-2 h-6 bg-stone-300/30 rounded-full blur-[2px] animate-[incense-smoke_2.5s_infinite_ease-out]"></div>
              <div className="absolute bottom-2 w-1.5 h-7 bg-amber-100/20 rounded-full blur-[1px] animate-[incense-smoke_3.2s_infinite_ease-out_0.5s]"></div>
            </div>
          )}
          {!isIncenseActive && <div className="h-8"></div>}

          {/* Agarbatti Stick & Brass Stand */}
          <div className="w-0.5 h-6 bg-stone-700 mb-0.5"></div>
          <div className="w-5 h-2 bg-amber-600 rounded-full border border-amber-400/50"></div>
          <span className="text-[10px] font-kalam text-amber-300/80 mt-1">Agarbatti</span>
        </div>
      </div>

      {/* Flower Petals & Tanpura Ambient Drone Controls */}
      <div className="flex items-center gap-3 bg-white/5 backdrop-blur-2xl p-2.5 px-4 rounded-3xl border border-white/10 shadow-2xl">
        {/* Offer Genda Phool / Flowers */}
        <button
          onClick={(e) => onOfferPetals(e.clientX, e.clientY)}
          className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-3.5 py-2.5 rounded-2xl transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] active:scale-95"
          title="Offer Genda Phool & Rose Petals"
        >
          <Sparkles className="w-4 h-4 fill-stone-950" />
          <span>Genda Phool</span>
        </button>

        {/* Tanpura Drone Toggle */}
        <button
          onClick={handleToggleTanpura}
          className={`flex items-center gap-1.5 text-xs px-3.5 py-2.5 rounded-2xl border transition-all active:scale-95 ${
            isTanpuraActive
              ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold shadow-[0_0_15px_rgba(245,158,11,0.5)]'
              : 'bg-white/5 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
          }`}
          title="Continuous 432Hz Tanpura Meditation Drone"
        >
          {isTanpuraActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span>Tanpura Drone</span>
        </button>
      </div>
    </div>
  );
};

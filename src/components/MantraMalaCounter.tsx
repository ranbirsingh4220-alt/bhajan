import React, { useState } from 'react';
import { playTempleBell, playCassetteClick } from '../utils/soundEffects';
import { RotateCcw, X, CheckCircle, Disc } from 'lucide-react';

interface MantraMalaCounterProps {
  isOpen: boolean;
  onClose: () => void;
  onOfferPetals: () => void;
}

const MANTRAS = [
  'ॐ भूर्भुवः स्वः (Gayatri Mantra)',
  'ॐ नमः शिवाय (Om Namah Shivaya)',
  'हरे कृष्ण हरे राम (Hare Krishna Hare Rama)',
  'ॐ त्र्यम्बकं यजामहे (Mahamrityunjaya Mantra)',
  'श्री राम जय राम जय जय राम (Shri Ram Jai Ram)'
];

export const MantraMalaCounter: React.FC<MantraMalaCounterProps> = ({ isOpen, onClose, onOfferPetals }) => {
  const [selectedMantra, setSelectedMantra] = useState(MANTRAS[0]);
  const [beadCount, setBeadCount] = useState(0);
  const [completedMalas, setCompletedMalas] = useState(0);

  if (!isOpen) return null;

  const handleIncrementBead = () => {
    playCassetteClick();
    const nextCount = beadCount + 1;
    if (nextCount >= 108) {
      setBeadCount(0);
      setCompletedMalas(prev => prev + 1);
      playTempleBell();
      onOfferPetals();
    } else {
      setBeadCount(nextCount);
    }
  };

  const handleReset = () => {
    playCassetteClick();
    setBeadCount(0);
  };

  // Calculate bead positions on circular ring for visual 108 mala loop
  const totalBeadsVisible = 24; // visual ring representation
  const activeBeadIndex = Math.floor((beadCount / 108) * totalBeadsVisible);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-stone-900 border border-amber-500/40 rounded-3xl p-6 shadow-2xl text-amber-50 flex flex-col items-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-amber-300 rounded-full hover:bg-stone-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-2 text-amber-400 font-yatra text-2xl mb-1">
          <Disc className="w-6 h-6" />
          <span>108 Mantra Mala</span>
        </div>
        <p className="text-xs text-amber-200/70 font-kalam mb-4">Tap anywhere on the mala ring or press Spacebar</p>

        {/* Mantra Selector */}
        <select
          value={selectedMantra}
          onChange={(e) => setSelectedMantra(e.target.value)}
          className="w-full bg-stone-950 border border-amber-500/30 text-amber-200 text-xs rounded-xl p-2.5 mb-6 focus:outline-none focus:border-amber-400"
        >
          {MANTRAS.map((m, idx) => (
            <option key={idx} value={m}>{m}</option>
          ))}
        </select>

        {/* Circular Mala Ring Visualizer */}
        <div
          onClick={handleIncrementBead}
          className="relative w-56 h-56 rounded-full bg-stone-950 border-2 border-amber-500/30 flex items-center justify-center cursor-pointer shadow-[inset_0_0_20px_rgba(245,158,11,0.15)] group transition-transform active:scale-95"
        >
          {/* Beads placed around circle */}
          {Array.from({ length: totalBeadsVisible }).map((_, i) => {
            const angle = (i / totalBeadsVisible) * 2 * Math.PI;
            const radius = 95; // radius in px
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const isCompletedBead = i <= activeBeadIndex;

            return (
              <div
                key={i}
                style={{
                  transform: `translate(${x}px, ${y}px)`
                }}
                className={`absolute w-4 h-4 rounded-full transition-all duration-200 shadow-sm ${
                  isCompletedBead
                    ? 'bg-amber-500 border border-yellow-200 shadow-[0_0_8px_#f59e0b] scale-110'
                    : 'bg-amber-950 border border-amber-800/60'
                }`}
              ></div>
            );
          })}

          {/* Center Counter Digit */}
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-5xl font-yatra font-bold text-amber-400 tracking-tight">
              {beadCount}
            </span>
            <span className="text-xs font-mono text-amber-200/60 mt-1">/ 108 Beads</span>
          </div>
        </div>

        {/* Completed Malas Counter & Reset */}
        <div className="w-full flex items-center justify-between mt-6 pt-4 border-t border-amber-500/20">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-amber-200/80 font-medium">
              Completed Malas: <strong className="text-amber-400 text-sm font-yatra">{completedMalas}</strong>
            </span>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-amber-300 bg-stone-800 px-3 py-1.5 rounded-lg border border-stone-700 hover:border-amber-500/30 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Track } from '../types';
import { X, BookOpen, Type, Sparkles } from 'lucide-react';

interface LyricsModalProps {
  track: Track | null;
  isOpen: boolean;
  onClose: () => void;
}

export const LyricsModal: React.FC<LyricsModalProps> = ({ track, isOpen, onClose }) => {
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');
  const [activeTab, setActiveTab] = useState<'hindi' | 'english'>('hindi');

  if (!isOpen || !track || !track.lyrics) return null;

  const getFontSizeClass = () => {
    if (fontSize === 'normal') return 'text-sm sm:text-base leading-relaxed';
    if (fontSize === 'large') return 'text-base sm:text-lg leading-loose';
    return 'text-lg sm:text-xl leading-loose';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-stone-900 border border-amber-500/40 rounded-3xl p-5 sm:p-7 shadow-2xl text-amber-50 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-amber-500/20">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-yatra text-xl sm:text-2xl">
              <BookOpen className="w-5 h-5" />
              <span>{track.title}</span>
            </div>
            <p className="text-xs text-amber-200/70 font-mono mt-1">{track.artist} • {track.deity || 'Devotional'}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-amber-300 rounded-full hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls: Script Switcher & Font Size */}
        <div className="flex items-center justify-between my-4 gap-2 bg-stone-950/80 p-2 rounded-xl border border-amber-500/20">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('hindi')}
              className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition-all ${
                activeTab === 'hindi'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-amber-200/70 hover:text-amber-200'
              }`}
            >
              हिन्दी (Devanagari)
            </button>
            <button
              onClick={() => setActiveTab('english')}
              className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition-all ${
                activeTab === 'english'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-amber-200/70 hover:text-amber-200'
              }`}
            >
              English Transliteration
            </button>
          </div>

          <div className="flex items-center gap-1 text-stone-400 text-xs">
            <Type className="w-3.5 h-3.5 mr-1" />
            <button
              onClick={() => setFontSize('normal')}
              className={`px-2 py-0.5 rounded ${fontSize === 'normal' ? 'bg-amber-500/20 text-amber-300' : 'hover:text-amber-200'}`}
            >
              A
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`px-2 py-0.5 rounded font-bold ${fontSize === 'large' ? 'bg-amber-500/20 text-amber-300' : 'hover:text-amber-200'}`}
            >
              A+
            </button>
            <button
              onClick={() => setFontSize('xlarge')}
              className={`px-2 py-0.5 rounded font-black ${fontSize === 'xlarge' ? 'bg-amber-500/20 text-amber-300' : 'hover:text-amber-200'}`}
            >
              A++
            </button>
          </div>
        </div>

        {/* Scrollable Lyrics Body */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-4 my-2 text-center sm:text-left">
          {activeTab === 'hindi' && track.lyrics.hindi.map((line, idx) => (
            <p
              key={idx}
              className={`font-yatra text-amber-100 ${getFontSizeClass()} ${
                line.startsWith('॥') ? 'text-amber-400 font-bold my-3 text-center' : ''
              }`}
            >
              {line}
            </p>
          ))}

          {activeTab === 'english' && track.lyrics.english.map((line, idx) => (
            <p
              key={idx}
              className={`font-sans tracking-wide text-amber-100 ${getFontSizeClass()}`}
            >
              {line}
            </p>
          ))}

          {track.lyrics.meaning && (
            <div className="mt-6 p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-xs sm:text-sm text-amber-200/90 leading-relaxed">
              <div className="flex items-center gap-1.5 text-amber-400 font-semibold mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Meaning & Spiritual Significance:</span>
              </div>
              <p className="font-kalam text-amber-200 text-sm sm:text-base">
                {track.lyrics.meaning}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

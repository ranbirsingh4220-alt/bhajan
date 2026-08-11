import React, { useState } from 'react';
import { Track } from '../types';
import { X, Plus, Music, Sparkles } from 'lucide-react';

interface CustomTrackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTrack: (newTrack: Track) => void;
}

export const CustomTrackModal: React.FC<CustomTrackModalProps> = ({ isOpen, onClose, onAddTrack }) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('My Morning Bhakti');
  const [youtubeInput, setYoutubeInput] = useState('');
  const [deity, setDeity] = useState('Lord Krishna');
  const [cassetteColor, setCassetteColor] = useState<'gold' | 'saffron' | 'vintage-red' | 'blue' | 'black'>('saffron');

  if (!isOpen) return null;

  // Extract YouTube ID from input string or URL
  const extractYoutubeId = (urlOrId: string): string => {
    const trimmed = urlOrId.trim();
    if (trimmed.length === 11 && !trimmed.includes('/')) {
      return trimmed;
    }
    const match = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    return match ? match[1] : 'AETFvQor8Bw'; // fallback to Hanuman Chalisa
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const ytId = extractYoutubeId(youtubeInput);
    const newTrack: Track = {
      id: `custom-track-${Date.now()}`,
      title: title.trim(),
      artist: artist.trim() || 'Custom Devotional',
      category: 'bhajan',
      youtubeId: ytId,
      duration: 360,
      deity: deity.trim() || 'Bhagwan',
      cassetteColor,
      side: 'A'
    };

    onAddTrack(newTrack);
    setTitle('');
    setYoutubeInput('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-stone-900 border border-amber-500/40 rounded-3xl p-6 shadow-2xl text-amber-50">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-amber-300 rounded-full hover:bg-stone-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-amber-400 font-yatra text-2xl mb-1">
          <Plus className="w-6 h-6" />
          <span>Add Custom Cassette</span>
        </div>
        <p className="text-xs text-amber-200/70 font-kalam mb-5">
          Paste any YouTube Bhakti video link to load onto your cassette tape!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-amber-300 font-semibold mb-1">Bhajan / Mantra Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Om Jai Lakshmi Mata Aarti"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-stone-950 border border-amber-500/30 rounded-xl p-3 text-amber-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-amber-300 font-semibold mb-1">YouTube Video Link or Video ID</label>
            <input
              type="text"
              placeholder="e.g. https://www.youtube.com/watch?v=..."
              value={youtubeInput}
              onChange={(e) => setYoutubeInput(e.target.value)}
              className="w-full bg-stone-950 border border-amber-500/30 rounded-xl p-3 text-amber-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-400 font-mono text-[11px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-amber-300 font-semibold mb-1">Singer / Artist</label>
              <input
                type="text"
                placeholder="e.g. Anuradha Paudwal"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                className="w-full bg-stone-950 border border-amber-500/30 rounded-xl p-2.5 text-amber-100 focus:outline-none focus:border-amber-400"
              />
            </div>
            <div>
              <label className="block text-amber-300 font-semibold mb-1">Deity / Festival</label>
              <input
                type="text"
                placeholder="e.g. Mata Lakshmi"
                value={deity}
                onChange={(e) => setDeity(e.target.value)}
                className="w-full bg-stone-950 border border-amber-500/30 rounded-xl p-2.5 text-amber-100 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-amber-300 font-semibold mb-1">Cassette Tape Color Theme</label>
            <div className="flex items-center gap-2 mt-1">
              {(['saffron', 'gold', 'vintage-red', 'blue', 'black'] as const).map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setCassetteColor(color)}
                  className={`w-8 h-8 rounded-full border-2 capitalize text-[10px] font-bold flex items-center justify-center transition-transform ${
                    cassetteColor === color ? 'scale-110 border-white ring-2 ring-amber-400' : 'border-transparent opacity-70 hover:opacity-100'
                  } ${
                    color === 'saffron' ? 'bg-orange-600' :
                    color === 'gold' ? 'bg-amber-500' :
                    color === 'vintage-red' ? 'bg-red-700' :
                    color === 'blue' ? 'bg-blue-600' : 'bg-stone-800'
                  }`}
                >
                  {color[0].toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 text-sm"
          >
            <Sparkles className="w-4 h-4 fill-stone-950" />
            <span>Load onto Cassette Deck</span>
          </button>
        </form>
      </div>
    </div>
  );
};

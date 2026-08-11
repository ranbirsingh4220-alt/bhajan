import React, { useState } from 'react';
import { Track } from '../types';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Moon, BookOpen, Repeat, Shuffle } from 'lucide-react';

interface PlayerControlsProps {
  track: Track;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  sleepTimerMinutes: number | null;
  onTogglePlay: () => void;
  onPreviousTrack: () => void;
  onNextTrack: () => void;
  onSeek: (seconds: number) => void;
  onChangeVolume: (vol: number) => void;
  onToggleMute: () => void;
  onSetSleepTimer: (minutes: number | null) => void;
  onOpenLyrics: () => void;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  track,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  sleepTimerMinutes,
  onTogglePlay,
  onPreviousTrack,
  onNextTrack,
  onSeek,
  onChangeVolume,
  onToggleMute,
  onSetSleepTimer,
  onOpenLyrics
}) => {
  const [showSleepMenu, setShowSleepMenu] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);

  const formatTime = (secs: number) => {
    if (!secs || isNaN(secs)) return '0:00';
    const mins = Math.floor(secs / 60);
    const remainingSecs = Math.floor(secs % 60);
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-4xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.9)] text-amber-50">
      <div className="flex flex-col gap-4">
        {/* Track Info Header & Time */}
        <div className="flex justify-between items-center px-1">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 font-yatra font-bold text-base shrink-0">
              {track.side || 'A'}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-amber-500 font-sans text-[10px] font-bold uppercase tracking-widest">
                {track.deity || 'Devotional Artist'}
              </span>
              <span className="text-white text-sm sm:text-lg font-medium truncate">
                {track.title}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {track.lyrics && (
              <button
                onClick={onOpenLyrics}
                className="px-2.5 py-1 text-amber-300 hover:text-white bg-white/5 hover:bg-amber-500/20 border border-amber-500/30 rounded-xl transition-all text-xs flex items-center gap-1 shrink-0 font-semibold"
                title="Read Lyrics / Stotram"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Lyrics</span>
              </button>
            )}
            <div className="text-zinc-400 font-mono text-xs sm:text-sm tracking-tighter shrink-0">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative w-full h-1.5 bg-white/10 rounded-full cursor-pointer flex items-center">
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime || 0}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
          />
          <div
            className="h-full bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)] transition-all"
            style={{ width: `${progressPercent}%` }}
          ></div>
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-amber-500 pointer-events-none transition-all"
            style={{ left: `${progressPercent}%` }}
          ></div>
        </div>

        {/* Controls Bar */}
        <div className="flex items-center justify-between px-1">
          {/* Repeat & Sleep Timer Left */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsRepeat(!isRepeat)}
              className={`p-2 rounded-full transition-colors ${
                isRepeat ? 'text-amber-400 bg-amber-500/20' : 'text-zinc-400 hover:text-white'
              }`}
              title="Repeat Track"
            >
              <Repeat className="w-4 h-4" />
            </button>

            {/* Sleep Timer */}
            <div className="relative">
              <button
                onClick={() => setShowSleepMenu(!showSleepMenu)}
                className={`p-2 rounded-full transition-colors flex items-center gap-1 ${
                  sleepTimerMinutes
                    ? 'text-amber-300 bg-amber-500/30 border border-amber-400/50 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
                title="Sleep Timer"
              >
                <Moon className="w-4 h-4" />
                {sleepTimerMinutes && <span className="text-[10px]">{sleepTimerMinutes}m</span>}
              </button>

              {/* Sleep Menu Dropdown */}
              {showSleepMenu && (
                <div className="absolute bottom-10 left-0 w-36 bg-zinc-900 border border-white/20 rounded-2xl p-2 shadow-2xl z-50 text-xs backdrop-blur-xl">
                  <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider mb-1.5 px-2">Sleep Timer</div>
                  {[15, 30, 45, 60].map(mins => (
                    <button
                      key={mins}
                      onClick={() => {
                        onSetSleepTimer(mins);
                        setShowSleepMenu(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-amber-500/20 transition-colors ${
                        sleepTimerMinutes === mins ? 'text-amber-300 font-bold bg-amber-500/10' : 'text-stone-300'
                      }`}
                    >
                      {mins} Minutes
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      onSetSleepTimer(null);
                      setShowSleepMenu(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-xl text-red-400 hover:bg-red-500/20 transition-colors mt-1 border-t border-white/10"
                  >
                    Turn Off
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Center Playback Controls */}
          <div className="flex items-center gap-6 sm:gap-8">
            <button
              onClick={onPreviousTrack}
              className="text-2xl sm:text-3xl text-amber-100 hover:text-amber-400 active:scale-95 transition-all"
              title="Previous Track"
            >
              <SkipBack className="w-6 h-6 fill-amber-100 hover:fill-amber-400" />
            </button>

            <button
              onClick={onTogglePlay}
              className="w-14 h-14 sm:w-16 sm:h-16 bg-amber-500 rounded-full flex items-center justify-center text-stone-950 shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-7 h-7 fill-stone-950" /> : <Play className="w-7 h-7 fill-stone-950 ml-1" />}
            </button>

            <button
              onClick={onNextTrack}
              className="text-2xl sm:text-3xl text-amber-100 hover:text-amber-400 active:scale-95 transition-all"
              title="Next Track"
            >
              <SkipForward className="w-6 h-6 fill-amber-100 hover:fill-amber-400" />
            </button>
          </div>

          {/* Right Volume Control & Visualizer */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-end gap-0.5 h-4 mr-1">
              {[0.4, 0.8, 0.5, 1, 0.7].map((h, i) => (
                <div
                  key={i}
                  className={`w-0.5 rounded-full bg-amber-400 transition-all duration-300 ${
                    isPlaying ? 'animate-pulse' : 'opacity-40'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.max(3, h * 16)}px` : '3px',
                    animationDelay: `${i * 150}ms`
                  }}
                ></div>
              ))}
            </div>

            <button onClick={onToggleMute} className="text-zinc-400 hover:text-white transition-colors">
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => onChangeVolume(Number(e.target.value))}
              className="w-16 sm:w-24 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-amber-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

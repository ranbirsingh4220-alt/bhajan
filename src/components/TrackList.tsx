import React from 'react';
import { Track, Playlist } from '../types';
import { Play, Pause, Music, Sparkles, BookOpen } from 'lucide-react';

interface TrackListProps {
  tracks: Track[];
  playlists: Playlist[];
  currentTrack: Track;
  isPlaying: boolean;
  onSelectTrack: (track: Track) => void;
  onOpenLyrics: (track: Track) => void;
  selectedPlaylistId: string | null;
  onSelectPlaylist: (playlist: Playlist) => void;
}

export const TrackList: React.FC<TrackListProps> = ({
  tracks,
  playlists,
  currentTrack,
  isPlaying,
  onSelectTrack,
  onOpenLyrics,
  selectedPlaylistId,
  onSelectPlaylist
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 my-6 z-20 pb-36">
      {/* Featured Playlists Section */}
      <div className="mb-8">
        <h2 className="font-yatra text-xl text-amber-300 mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Curated Devotional Cassettes</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {playlists.map((pl) => {
            const isSelected = selectedPlaylistId === pl.id;
            return (
              <div
                key={pl.id}
                onClick={() => onSelectPlaylist(pl)}
                className={`relative rounded-3xl p-4 border transition-all cursor-pointer overflow-hidden group shadow-2xl backdrop-blur-2xl ${
                  isSelected
                    ? 'border-amber-400 bg-amber-500/10 ring-1 ring-amber-400/50 scale-[1.02]'
                    : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-amber-500/40'
                }`}
              >
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${pl.coverColor} flex items-center justify-center text-white mb-3 shadow-md`}>
                  <Music className="w-5 h-5" />
                </div>
                <h3 className="font-yatra text-amber-100 text-base group-hover:text-amber-400 transition-colors">
                  {pl.title}
                </h3>
                <p className="text-xs text-amber-300/80 font-mono mt-0.5">{pl.subtitle}</p>
                <p className="text-[11px] text-amber-100/60 font-kalam mt-2 line-clamp-2">
                  {pl.description}
                </p>
                <div className="mt-3 text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest">
                  {pl.tracks.length} Cassette Tracks
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Track List Section */}
      <div className="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-4 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
          <h3 className="font-yatra text-lg text-amber-300">
            Morning Cassette Tracklist ({tracks.length})
          </h3>
          <span className="text-xs font-mono text-amber-200/60 uppercase tracking-wider">Select track to load</span>
        </div>

        {tracks.length === 0 ? (
          <div className="text-center py-12 text-amber-200/60 font-kalam text-base">
            No Bhajans found matching your search. Try adding a custom YouTube link!
          </div>
        ) : (
          <div className="space-y-2.5">
            {tracks.map((track) => {
              const isCurrent = currentTrack.id === track.id;
              return (
                <div
                  key={track.id}
                  onClick={() => onSelectTrack(track)}
                  className={`flex items-center justify-between p-3 sm:p-4 rounded-2xl border transition-all cursor-pointer group ${
                    isCurrent
                      ? 'bg-amber-500/15 border-amber-400/80 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                      : 'bg-black/20 border-white/5 hover:bg-white/10 hover:border-amber-500/30'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    {/* Play/Pause Number Badge */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectTrack(track);
                      }}
                      className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 transition-transform ${
                        isCurrent
                          ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                          : 'bg-white/10 text-amber-300 group-hover:bg-amber-500 group-hover:text-stone-950'
                      }`}
                    >
                      {isCurrent && isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>

                    {/* Track Info */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-yatra text-sm sm:text-base text-amber-100 group-hover:text-amber-400 truncate">
                          {track.title}
                        </span>
                        {isCurrent && (
                          <span className="bg-amber-500 text-stone-950 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest shrink-0">
                            PLAYING
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-amber-200/70 font-mono truncate mt-0.5">
                        {track.artist} {track.deity ? `• ${track.deity}` : ''}
                      </p>
                    </div>
                  </div>

                  {/* Actions & Side Label */}
                  <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-2">
                    {track.lyrics && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenLyrics(track);
                        }}
                        className="p-2 text-zinc-400 hover:text-amber-300 hover:bg-white/10 rounded-xl transition-colors text-xs flex items-center gap-1"
                        title="View Lyrics"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span className="hidden sm:inline font-mono">Text</span>
                      </button>
                    )}

                    <span className="text-xs font-mono font-bold text-amber-400 bg-black/40 px-3 py-1 rounded-xl border border-amber-500/30">
                      SIDE {track.side}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

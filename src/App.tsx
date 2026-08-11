import React, { useState, useEffect, useRef } from 'react';
import { ALL_TRACKS, PLAYLISTS } from './data/bhajansData';
import { Track, Playlist, PetalInstance } from './types';
import { VintageCassette } from './components/VintageCassette';
import { TempleDecoration } from './components/TempleDecoration';
import { HeaderNav } from './components/HeaderNav';
import { NostalgicQuotes } from './components/NostalgicQuotes';
import { PlayerControls } from './components/PlayerControls';
import { TrackList } from './components/TrackList';
import { MantraMalaCounter } from './components/MantraMalaCounter';
import { LyricsModal } from './components/LyricsModal';
import { CustomTrackModal } from './components/CustomTrackModal';
import { playTempleBell, playCassetteClick } from './utils/soundEffects';

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        config: {
          height?: string;
          width?: string;
          videoId?: string;
          playerVars?: Record<string, unknown>;
          events?: {
            onReady?: (event: { target: YTPlayerTarget }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerTarget }) => void;
          };
        }
      ) => YTPlayerTarget;
      PlayerState: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerTarget {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  getDuration: () => number;
  getCurrentTime: () => number;
  getVideoData: () => { title?: string; author?: string };
  loadVideoById: (videoId: string) => void;
}

export default function App() {
  const [tracks, setTracks] = useState<Track[]>(ALL_TRACKS);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [activeSide, setActiveSide] = useState<'A' | 'B'>('A');

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [petals, setPetals] = useState<PetalInstance[]>([]);
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<number | null>(null);
  const [isMalaOpen, setIsMalaOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [lyricsTrack, setLyricsTrack] = useState<Track | null>(null);

  const playerRef = useRef<YTPlayerTarget | null>(null);
  const progressIntervalRef = useRef<number | null>(null);

  const currentTrack = tracks[currentTrackIndex] || ALL_TRACKS[0];

  // Helper functions for safe YouTube API invocations
  const safePlayVideo = () => {
    if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
      try { playerRef.current.playVideo(); } catch (e) { console.warn(e); }
    }
  };

  const safePauseVideo = () => {
    if (playerRef.current && typeof playerRef.current.pauseVideo === 'function') {
      try { playerRef.current.pauseVideo(); } catch (e) { console.warn(e); }
    }
  };

  // 1. Initialize YouTube IFrame API
  useEffect(() => {
    const initPlayer = () => {
      if (!window.YT || !window.YT.Player) return;

      playerRef.current = new window.YT.Player('yt-player', {
        height: '10',
        width: '10',
        videoId: currentTrack.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          rel: 0
        },
        events: {
          onReady: (event) => {
            playerRef.current = event.target;
            setIsPlayerReady(true);
            try {
              event.target.setVolume(volume * 100);
              const dur = event.target.getDuration();
              if (dur) setDuration(dur);
            } catch (e) {
              console.warn('onReady setup error:', e);
            }
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              try {
                const dur = event.target.getDuration();
                if (dur) setDuration(dur);
              } catch (e) {}

              // Track progress
              if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
              progressIntervalRef.current = window.setInterval(() => {
                if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
                  try {
                    const time = playerRef.current.getCurrentTime();
                    if (typeof time === 'number' && !isNaN(time)) {
                      setCurrentTime(time);
                    }
                  } catch (e) {}
                }
              }, 500);
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
              if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
            } else if (event.data === window.YT.PlayerState.ENDED) {
              setIsPlaying(false);
              if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
              // Auto play next track
              handleNextTrack();
            }
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, []);

  // 2. Switch track in YT Player when currentTrackIndex changes
  useEffect(() => {
    if (isPlayerReady && playerRef.current && typeof playerRef.current.loadVideoById === 'function' && currentTrack) {
      try {
        playerRef.current.loadVideoById(currentTrack.youtubeId);
        setCurrentTime(0);
        setActiveSide(currentTrack.side);
        if (isPlaying) {
          safePlayVideo();
        }
      } catch (e) {
        console.warn('loadVideoById error:', e);
      }
    }
  }, [currentTrackIndex, currentTrack?.youtubeId, isPlayerReady]);

  // 3. Sleep Timer countdown effect
  useEffect(() => {
    if (!sleepTimerMinutes) return;
    const timer = setTimeout(() => {
      if (isPlaying) {
        safePauseVideo();
        setIsPlaying(false);
      }
      setSleepTimerMinutes(null);
      playTempleBell();
    }, sleepTimerMinutes * 60 * 1000);

    return () => clearTimeout(timer);
  }, [sleepTimerMinutes, isPlaying]);

  // 4. Playback Controls
  const handleTogglePlay = () => {
    playCassetteClick();
    if (isPlaying) {
      safePauseVideo();
      setIsPlaying(false);
    } else {
      safePlayVideo();
      setIsPlaying(true);
    }
  };

  const handlePreviousTrack = () => {
    playCassetteClick();
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  const handleNextTrack = () => {
    playCassetteClick();
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  const handleSeek = (secs: number) => {
    setCurrentTime(secs);
    if (playerRef.current && typeof playerRef.current.seekTo === 'function') {
      try {
        playerRef.current.seekTo(secs, true);
      } catch (e) {
        console.warn('seekTo error:', e);
      }
    }
  };

  const handleVolumeChange = (vol: number) => {
    setVolume(vol);
    setIsMuted(vol === 0);
    if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
      try {
        playerRef.current.setVolume(vol * 100);
      } catch (e) {
        console.warn('setVolume error:', e);
      }
    }
  };

  const handleToggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
        try { playerRef.current.setVolume(volume * 100); } catch (e) {}
      }
    } else {
      setIsMuted(true);
      if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
        try { playerRef.current.setVolume(0); } catch (e) {}
      }
    }
  };

  // 5. Flower Petals Shower Engine
  const offerFlowerPetals = (x?: number, y?: number) => {
    const originX = x ?? window.innerWidth / 2;
    const originY = y ?? 150;

    const newPetals: PetalInstance[] = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      x: originX + (Math.random() - 0.5) * 120,
      y: originY + (Math.random() - 0.5) * 20,
      size: Math.floor(Math.random() * 8) + 10, // 10px to 18px
      color: Math.random() > 0.4 ? '#f59e0b' : '#ef4444', // Genda phool orange/gold or rose red
      duration: Math.random() * 2 + 2.5,
      rotation: Math.floor(Math.random() * 360)
    }));

    setPetals((prev) => [...prev, ...newPetals]);

    // Clean up petals after animation
    setTimeout(() => {
      setPetals((prev) => prev.filter((p) => !newPetals.includes(p)));
    }, 4500);
  };

  // 6. Global Click Petals & Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === 'ArrowRight') {
        handleNextTrack();
      } else if (e.code === 'ArrowLeft') {
        handlePreviousTrack();
      } else if (e.code === 'KeyB') {
        playTempleBell();
        offerFlowerPetals();
      } else if (e.code === 'KeyF') {
        offerFlowerPetals();
      } else if (e.code === 'KeyM') {
        handleToggleMute();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, tracks.length, volume, isMuted]);

  // 7. Filter tracks based on Category & Search Query
  const filteredTracks = tracks.filter((track) => {
    const matchesCategory = selectedCategory === 'all' || track.category === selectedCategory;
    const matchesSearch =
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (track.deity && track.deity.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSelectTrack = (track: Track) => {
    const idx = tracks.findIndex((t) => t.id === track.id);
    if (idx !== -1) {
      setCurrentTrackIndex(idx);
      setIsPlaying(true);
      safePlayVideo();
    }
  };

  const handleSelectPlaylist = (playlist: Playlist) => {
    playCassetteClick();
    setSelectedPlaylistId(playlist.id);
    setTracks(playlist.tracks);
    setCurrentTrackIndex(0);
    setIsPlaying(true);
  };

  const handleAddCustomTrack = (newTrack: Track) => {
    setTracks((prev) => [newTrack, ...prev]);
    setCurrentTrackIndex(0);
    setIsPlaying(true);
  };

  const handleFlipCassetteSide = () => {
    const nextSide = activeSide === 'A' ? 'B' : 'A';
    setActiveSide(nextSide);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      onClick={(e) => {
        // If user clicks background, spawn petals & bell sound
        if ((e.target as HTMLElement).closest('.player-container, button, input, select, textarea, .cassette-wrapper')) return;
        playTempleBell(1.1);
        offerFlowerPetals(e.clientX, e.clientY);
      }}
      className="relative min-h-screen bg-[#1a0b08] text-amber-50 font-sans overflow-x-hidden flex flex-col items-center select-none"
      style={{
        background: 'radial-gradient(circle at center, #3d140b 0%, #1a0b08 100%)'
      }}
    >
      {/* Atmospheric Background Elements */}
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed -top-20 -left-20 w-80 h-80 bg-red-900/20 rounded-full blur-[80px] pointer-events-none z-0"></div>

      {/* Background Vintage Grain Overlay */}
      <div className="fixed inset-0 bg-vintage-grain pointer-events-none z-10 opacity-30"></div>

      {/* Falling Flower Petals Container */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {petals.map((p) => (
          <div
            key={p.id}
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              animationDuration: `${p.duration}s`,
              transform: `rotate(${p.rotation}deg)`
            }}
            className="absolute rounded-tl-xl rounded-br-xl shadow-[inset_0_0_4px_rgba(0,0,0,0.3)] animate-[fall-petal_linear_forwards]"
          ></div>
        ))}
      </div>

      {/* Main App Container */}
      <div className="relative z-20 w-full flex flex-col items-center">
        {/* Top Navigation & Category Filter */}
        <HeaderNav
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setSelectedPlaylistId(null);
            setTracks(ALL_TRACKS);
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMalaCounter={() => setIsMalaOpen(true)}
          onOpenCustomModal={() => setIsCustomModalOpen(true)}
          onOfferPetals={() => offerFlowerPetals()}
        />

        {/* Nostalgic Morning Memory Quotes Bar */}
        <NostalgicQuotes />

        {/* Main Center Display: 90s Vintage Cassette Player */}
        <VintageCassette
          track={currentTrack}
          isPlaying={isPlaying}
          progressPercent={progressPercent}
          activeSide={activeSide}
          onFlipSide={handleFlipCassetteSide}
          onCassetteClick={(e) => {
            playTempleBell();
            offerFlowerPetals(e.clientX, e.clientY);
          }}
        />

        {/* Temple Altar: Bells, Diya, Agarbatti, Tanpura */}
        <TempleDecoration onOfferPetals={offerFlowerPetals} />

        {/* Track List & Featured Playlists Grid */}
        <TrackList
          tracks={filteredTracks}
          playlists={PLAYLISTS}
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          onSelectTrack={handleSelectTrack}
          onOpenLyrics={(track) => setLyricsTrack(track)}
          selectedPlaylistId={selectedPlaylistId}
          onSelectPlaylist={handleSelectPlaylist}
        />
      </div>

      {/* Glassmorphic Audio Player Controls Bar */}
      <PlayerControls
        track={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMuted={isMuted}
        sleepTimerMinutes={sleepTimerMinutes}
        onTogglePlay={handleTogglePlay}
        onPreviousTrack={handlePreviousTrack}
        onNextTrack={handleNextTrack}
        onSeek={handleSeek}
        onChangeVolume={handleVolumeChange}
        onToggleMute={handleToggleMute}
        onSetSleepTimer={(mins) => setSleepTimerMinutes(mins)}
        onOpenLyrics={() => setLyricsTrack(currentTrack)}
      />

      {/* Modals */}
      <MantraMalaCounter
        isOpen={isMalaOpen}
        onClose={() => setIsMalaOpen(false)}
        onOfferPetals={() => offerFlowerPetals()}
      />

      <LyricsModal
        track={lyricsTrack}
        isOpen={!!lyricsTrack}
        onClose={() => setLyricsTrack(null)}
      />

      <CustomTrackModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        onAddTrack={handleAddCustomTrack}
      />

      {/* Hidden YouTube IFrame Player Container */}
      <div className="absolute top-0 left-0 w-1 h-1 overflow-hidden opacity-0 pointer-events-none">
        <div id="yt-player"></div>
      </div>
    </div>
  );
}

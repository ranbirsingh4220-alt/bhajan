export interface Track {
  id: string;
  title: string;
  artist: string;
  category: 'bhajan' | 'mantra' | 'aarti' | 'raga' | 'stotram';
  youtubeId: string;
  duration: number; // in seconds
  deity?: string;
  cassetteColor?: 'gold' | 'saffron' | 'vintage-red' | 'blue' | 'black';
  side: 'A' | 'B';
  lyrics?: {
    hindi: string[];
    english: string[];
    meaning?: string;
  };
}

export interface Playlist {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  coverColor: string;
  tracks: Track[];
}

export interface PetalInstance {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  rotation: number;
}

export interface SleepTimerOption {
  label: string;
  minutes: number | null;
}

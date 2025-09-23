export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  audioSrc: string;
  albumArt?: string;
  year?: number;
  genre?: string;
}

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  volume: number;
  isLoading: boolean;
}

export interface UIPreferences {
  volume: number;
  lastPlayedSongId?: string;
  sortBy: 'title' | 'artist' | 'duration';
  sortOrder: 'asc' | 'desc';
}
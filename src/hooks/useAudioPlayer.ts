import { useState, useRef, useEffect, useCallback } from 'react';
import { Song, PlayerState, UIPreferences } from '../types/Song';

const STORAGE_KEY = 'music-player-preferences';

export const useAudioPlayer = (songs: Song[]) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playerState, setPlayerState] = useState<PlayerState>({
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    volume: 0.7,
    isLoading: false
  });

  // Load preferences from localStorage
  useEffect(() => {
    const savedPrefs = localStorage.getItem(STORAGE_KEY);
    if (savedPrefs) {
      try {
        const prefs: UIPreferences = JSON.parse(savedPrefs);
        setPlayerState(prev => ({ ...prev, volume: prefs.volume }));
        
        // Load last played song if available
        if (prefs.lastPlayedSongId) {
          const lastSong = songs.find(s => s.id === prefs.lastPlayedSongId);
          if (lastSong) {
            setPlayerState(prev => ({ ...prev, currentSong: lastSong }));
          }
        }
      } catch (error) {
        console.error('Error loading preferences:', error);
      }
    }
  }, [songs]);

  // Save preferences to localStorage
  const savePreferences = useCallback((updates: Partial<UIPreferences>) => {
    const currentPrefs = localStorage.getItem(STORAGE_KEY);
    const prefs: UIPreferences = currentPrefs ? JSON.parse(currentPrefs) : {
      volume: 0.7,
      sortBy: 'title',
      sortOrder: 'asc'
    };
    
    const newPrefs = { ...prefs, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPrefs));
  }, []);

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadStart = () => setPlayerState(prev => ({ ...prev, isLoading: true }));
    const handleCanPlay = () => setPlayerState(prev => ({ ...prev, isLoading: false }));
    const handleTimeUpdate = () => setPlayerState(prev => ({ ...prev, currentTime: audio.currentTime }));
    const handleEnded = () => playNext();

    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Update audio volume when state changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = playerState.volume;
    }
  }, [playerState.volume]);

  const playSong = useCallback((song: Song) => {
    const audio = audioRef.current;
    if (!audio) return;

    setPlayerState(prev => ({
      ...prev,
      currentSong: song,
      isLoading: true
    }));

    audio.src = song.audioSrc;
    audio.load();
    
    // Save last played song
    savePreferences({ lastPlayedSongId: song.id });
  }, [savePreferences]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !playerState.currentSong) return;

    try {
      await audio.play();
      setPlayerState(prev => ({ ...prev, isPlaying: true }));
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  }, [playerState.currentSong]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.pause();
    setPlayerState(prev => ({ ...prev, isPlaying: false }));
  }, []);

  const togglePlayPause = useCallback(() => {
    if (playerState.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [playerState.isPlaying, play, pause]);

  const getCurrentSongIndex = useCallback(() => {
    return playerState.currentSong 
      ? songs.findIndex(s => s.id === playerState.currentSong!.id)
      : -1;
  }, [playerState.currentSong, songs]);

  const playNext = useCallback(() => {
    const currentIndex = getCurrentSongIndex();
    if (currentIndex === -1) return;
    
    const nextIndex = (currentIndex + 1) % songs.length;
    playSong(songs[nextIndex]);
  }, [getCurrentSongIndex, songs, playSong]);

  const playPrevious = useCallback(() => {
    const currentIndex = getCurrentSongIndex();
    if (currentIndex === -1) return;
    
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    playSong(songs[prevIndex]);
  }, [getCurrentSongIndex, songs, playSong]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = time;
    setPlayerState(prev => ({ ...prev, currentTime: time }));
  }, []);

  const setVolume = useCallback((volume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, volume));
    setPlayerState(prev => ({ ...prev, volume: clampedVolume }));
    savePreferences({ volume: clampedVolume });
  }, [savePreferences]);

  return {
    audioRef,
    playerState,
    playSong,
    play,
    pause,
    togglePlayPause,
    playNext,
    playPrevious,
    seek,
    setVolume
  };
};
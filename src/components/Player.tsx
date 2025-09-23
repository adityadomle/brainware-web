import React from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX 
} from 'lucide-react';
import { Song, PlayerState } from '../types/Song';

interface PlayerProps {
  playerState: PlayerState;
  onTogglePlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const Player: React.FC<PlayerProps> = ({
  playerState,
  onTogglePlayPause,
  onNext,
  onPrevious,
  onSeek,
  onVolumeChange
}) => {
  const { currentSong, isPlaying, currentTime, volume, isLoading } = playerState;

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    onSeek(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    onVolumeChange(vol);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case ' ':
        e.preventDefault();
        onTogglePlayPause();
        break;
      case 'ArrowRight':
        e.preventDefault();
        onNext();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        onPrevious();
        break;
      case 'ArrowUp':
        e.preventDefault();
        onVolumeChange(Math.min(1, volume + 0.1));
        break;
      case 'ArrowDown':
        e.preventDefault();
        onVolumeChange(Math.max(0, volume - 0.1));
        break;
    }
  };

  if (!currentSong) {
    return (
      <div className="bg-white border-t border-gray-200 p-6">
        <div className="max-w-4xl mx-auto text-center text-gray-500">
          Select a song to start playing
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-white border-t border-gray-200 p-6"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Music player controls"
    >
      <div className="max-w-4xl mx-auto">
        {/* Song Info */}
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
            {currentSong.albumArt ? (
              <img 
                src={currentSong.albumArt} 
                alt={`${currentSong.album} cover`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling!.style.display = 'flex';
                }}
              />
            ) : null}
            <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-500">
              <span className="text-xs">♪</span>
            </div>
          </div>
          <div className="ml-4 flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate" title={currentSong.title}>
              {currentSong.title}
            </h3>
            <p className="text-sm text-gray-600 truncate" title={currentSong.artist}>
              {currentSong.artist}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center mb-4">
          <button
            onClick={onPrevious}
            className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label="Previous song"
            disabled={isLoading}
          >
            <SkipBack className="w-5 h-5" />
          </button>
          
          <button
            onClick={onTogglePlayPause}
            className="mx-4 p-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors disabled:opacity-50"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </button>
          
          <button
            onClick={onNext}
            className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label="Next song"
            disabled={isLoading}
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center mb-4">
          <span className="text-sm text-gray-500 w-12 text-right">
            {formatTime(currentTime)}
          </span>
          <div className="flex-1 mx-4">
            <input
              type="range"
              min={0}
              max={currentSong.duration}
              value={currentTime}
              onChange={handleSeekChange}
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              aria-label="Song progress"
              disabled={isLoading}
            />
          </div>
          <span className="text-sm text-gray-500 w-12">
            {formatTime(currentSong.duration)}
          </span>
        </div>

        {/* Volume Control */}
        <div className="flex items-center justify-center">
          <button
            onClick={() => onVolumeChange(volume === 0 ? 0.7 : 0)}
            className="p-1 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label={volume === 0 ? 'Unmute' : 'Mute'}
          >
            {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <div className="ml-2 w-24">
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={handleVolumeChange}
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              aria-label="Volume"
            />
          </div>
          <span className="ml-2 text-sm text-gray-500 w-8">
            {Math.round(volume * 100)}
          </span>
        </div>
      </div>
    </div>
  );
};
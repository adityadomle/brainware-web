import React, { useEffect } from 'react';
import { Music } from 'lucide-react';
import { songs } from './data/songs';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { Player } from './components/Player';
import { SongList } from './components/SongList';

function App() {
  const {
    audioRef,
    playerState,
    playSong,
    togglePlayPause,
    playNext,
    playPrevious,
    seek,
    setVolume
  } = useAudioPlayer(songs);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle shortcuts when not focused on an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case ' ':
          e.preventDefault();
          togglePlayPause();
          break;
        case 'ArrowRight':
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault();
            playNext();
          }
          break;
        case 'ArrowLeft':
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault();
            playPrevious();
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [togglePlayPause, playNext, playPrevious]);

  const handleSongSelect = (song: typeof songs[0]) => {
    playSong(song);
    // Auto-play when a new song is selected
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().catch(console.error);
      }
    }, 100);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        preload="metadata"
        aria-hidden="true"
      />

      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center">
          <Music className="w-8 h-8 text-gray-900 mr-3" />
          <h1 className="text-xl font-semibold text-gray-900">Music Player</h1>
          <div className="ml-auto text-sm text-gray-500">
            {songs.length} songs
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <SongList
          songs={songs}
          currentSong={playerState.currentSong}
          onSongSelect={handleSongSelect}
        />
      </main>

      {/* Player Controls */}
      <Player
        playerState={playerState}
        onTogglePlayPause={togglePlayPause}
        onNext={playNext}
        onPrevious={playPrevious}
        onSeek={seek}
        onVolumeChange={setVolume}
      />
    </div>
  );
}

export default App;
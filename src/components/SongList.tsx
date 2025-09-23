import React, { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown } from 'lucide-react';
import { Song } from '../types/Song';

interface SongListProps {
  songs: Song[];
  currentSong: Song | null;
  onSongSelect: (song: Song) => void;
}

type SortField = 'title' | 'artist' | 'duration';
type SortOrder = 'asc' | 'desc';

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const SongList: React.FC<SongListProps> = ({
  songs,
  currentSong,
  onSongSelect
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('title');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const filteredAndSortedSongs = useMemo(() => {
    let filtered = songs.filter(song => 
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.album.toLowerCase().includes(searchTerm.toLowerCase())
    );

    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortField) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'artist':
          aValue = a.artist.toLowerCase();
          bValue = b.artist.toLowerCase();
          break;
        case 'duration':
          aValue = a.duration;
          bValue = b.duration;
          break;
        default:
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [songs, searchTerm, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const SortButton: React.FC<{ field: SortField; children: React.ReactNode }> = ({ field, children }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
      aria-label={`Sort by ${field} ${sortField === field ? (sortOrder === 'asc' ? 'descending' : 'ascending') : 'ascending'}`}
    >
      <span>{children}</span>
      {sortField === field && (
        sortOrder === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
      )}
    </button>
  );

  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* Search and Sort Controls */}
      <div className="p-6 border-b border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto">
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search songs, artists, or albums..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Search songs"
            />
          </div>

          {/* Sort Controls */}
          <div className="flex space-x-6">
            <SortButton field="title">Title</SortButton>
            <SortButton field="artist">Artist</SortButton>
            <SortButton field="duration">Duration</SortButton>
          </div>
        </div>
      </div>

      {/* Songs List */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6">
          {filteredAndSortedSongs.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {searchTerm ? `No songs found for "${searchTerm}"` : 'No songs available'}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredAndSortedSongs.map((song) => (
                <div
                  key={song.id}
                  onClick={() => onSongSelect(song)}
                  className={`
                    p-4 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 
                    ${currentSong?.id === song.id ? 'bg-blue-50 border border-blue-200' : 'border border-transparent'}
                  `}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSongSelect(song);
                    }
                  }}
                  aria-label={`Play ${song.title} by ${song.artist}`}
                >
                  <div className="flex items-center">
                    {/* Album Art */}
                    <div className="w-12 h-12 bg-gray-200 rounded-md overflow-hidden flex-shrink-0">
                      {song.albumArt ? (
                        <img 
                          src={song.albumArt} 
                          alt={`${song.album} cover`}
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

                    {/* Song Info */}
                    <div className="ml-4 flex-1 min-w-0">
                      <h3 className={`font-medium truncate ${currentSong?.id === song.id ? 'text-blue-700' : 'text-gray-900'}`}>
                        {song.title}
                      </h3>
                      <p className="text-sm text-gray-600 truncate">
                        {song.artist} • {song.album}
                      </p>
                    </div>

                    {/* Duration */}
                    <div className="text-sm text-gray-500 flex-shrink-0">
                      {formatDuration(song.duration)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
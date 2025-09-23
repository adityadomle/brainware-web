import { Song } from '../types/Song';

export const songs: Song[] = [
  {
    id: '1',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    album: 'A Night at the Opera',
    duration: 355, // 5:55
    audioSrc: '/audio/bohemian-rhapsody.mp3',
    albumArt: '/images/queen-night-opera.jpg',
    year: 1975,
    genre: 'Rock'
  },
  {
    id: '2',
    title: 'Hotel California',
    artist: 'Eagles',
    album: 'Hotel California',
    duration: 391, // 6:31
    audioSrc: '/audio/hotel-california.mp3',
    albumArt: '/images/eagles-hotel-california.jpg',
    year: 1976,
    genre: 'Rock'
  },
  {
    id: '3',
    title: 'Stairway to Heaven',
    artist: 'Led Zeppelin',
    album: 'Led Zeppelin IV',
    duration: 482, // 8:02
    audioSrc: '/audio/stairway-to-heaven.mp3',
    albumArt: '/images/led-zeppelin-iv.jpg',
    year: 1971,
    genre: 'Rock'
  },
  {
    id: '4',
    title: 'Imagine',
    artist: 'John Lennon',
    album: 'Imagine',
    duration: 183, // 3:03
    audioSrc: '/audio/imagine.mp3',
    albumArt: '/images/john-lennon-imagine.jpg',
    year: 1971,
    genre: 'Pop'
  },
  {
    id: '5',
    title: 'Sweet Child O\' Mine',
    artist: 'Guns N\' Roses',
    album: 'Appetite for Destruction',
    duration: 356, // 5:56
    audioSrc: '/audio/sweet-child-o-mine.mp3',
    albumArt: '/images/guns-appetite-destruction.jpg',
    year: 1987,
    genre: 'Rock'
  },
  {
    id: '6',
    title: 'Billie Jean',
    artist: 'Michael Jackson',
    album: 'Thriller',
    duration: 294, // 4:54
    audioSrc: '/audio/billie-jean.mp3',
    albumArt: '/images/michael-jackson-thriller.jpg',
    year: 1982,
    genre: 'Pop'
  },
  {
    id: '7',
    title: 'Smells Like Teen Spirit',
    artist: 'Nirvana',
    album: 'Nevermind',
    duration: 301, // 5:01
    audioSrc: '/audio/smells-like-teen-spirit.mp3',
    albumArt: '/images/nirvana-nevermind.jpg',
    year: 1991,
    genre: 'Grunge'
  },
  {
    id: '8',
    title: 'Yesterday',
    artist: 'The Beatles',
    album: 'Help!',
    duration: 125, // 2:05
    audioSrc: '/audio/yesterday.mp3',
    albumArt: '/images/beatles-help.jpg',
    year: 1965,
    genre: 'Pop'
  }
];
import type { Song, Playlist, Artist } from '../types'

// Import cover images
import auroraCover from '../assets/covers/aurora.svg'
import midnightCover from '../assets/covers/midnight.svg'
import shorelineCover from '../assets/covers/shoreline.svg'
import elevationCover from '../assets/covers/elevation.svg'
import breezeCover from '../assets/covers/breeze.svg'
import neonCover from '../assets/covers/neon.svg'

// Import artist images
import novaImage from '../assets/artists/nova.svg'
import solaceImage from '../assets/artists/solace.svg'
import tideImage from '../assets/artists/tide.svg'

export const songs: Song[] = [
  { id: 's1', title: 'Aurora', artist: 'Nova', album: 'Dawn', duration: 198, coverUrl: auroraCover, isLiked: false },
  { id: 's2', title: 'Midnight', artist: 'Solace', album: 'Nightfall', duration: 245, coverUrl: midnightCover, isLiked: true },
  { id: 's3', title: 'Shoreline', artist: 'Tide', album: 'Seaside', duration: 203, coverUrl: shorelineCover, isLiked: false },
  { id: 's4', title: 'Elevation', artist: 'Peak', album: 'Highways', duration: 180, coverUrl: elevationCover, isLiked: false },
  { id: 's5', title: 'Breeze', artist: 'Aeris', album: 'Winds', duration: 220, coverUrl: breezeCover, isLiked: false },
  { id: 's6', title: 'Neon Roads', artist: 'Citylight', album: 'Afterglow', duration: 256, coverUrl: neonCover, isLiked: true }
]

export const artists: Artist[] = [
  { id: 'a1', name: 'Nova', image: novaImage },
  { id: 'a2', name: 'Solace', image: solaceImage },
  { id: 'a3', name: 'Tide', image: tideImage }
]

export const playlists: Playlist[] = [
  { id: 'p1', name: 'Morning Chill', songs: [songs[0], songs[2], songs[4]], createdAt: new Date().toISOString() },
  { id: 'p2', name: 'Night Drive', songs: [songs[1], songs[5]], createdAt: new Date().toISOString() }
]

export default {
  songs,
  artists,
  playlists
}

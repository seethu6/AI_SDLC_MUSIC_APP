import type { Song, Playlist, Artist } from '../types'

const BASE_URL = import.meta.env.BASE_URL

export const songs: Song[] = [
  { id: 's1', title: 'Aurora', artist: 'Nova', album: 'Dawn', duration: 198, coverUrl: `${BASE_URL}assets/covers/aurora.svg`, isLiked: false },
  { id: 's2', title: 'Midnight', artist: 'Solace', album: 'Nightfall', duration: 245, coverUrl: `${BASE_URL}assets/covers/midnight.svg`, isLiked: true },
  { id: 's3', title: 'Shoreline', artist: 'Tide', album: 'Seaside', duration: 203, coverUrl: `${BASE_URL}assets/covers/shoreline.svg`, isLiked: false },
  { id: 's4', title: 'Elevation', artist: 'Peak', album: 'Highways', duration: 180, coverUrl: `${BASE_URL}assets/covers/elevation.svg`, isLiked: false },
  { id: 's5', title: 'Breeze', artist: 'Aeris', album: 'Winds', duration: 220, coverUrl: `${BASE_URL}assets/covers/breeze.svg`, isLiked: false },
  { id: 's6', title: 'Neon Roads', artist: 'Citylight', album: 'Afterglow', duration: 256, coverUrl: `${BASE_URL}assets/covers/neon.svg`, isLiked: true }
]

export const artists: Artist[] = [
  { id: 'a1', name: 'Nova', image: `${BASE_URL}assets/artists/nova.svg` },
  { id: 'a2', name: 'Solace', image: `${BASE_URL}assets/artists/solace.svg` },
  { id: 'a3', name: 'Tide', image: `${BASE_URL}assets/artists/tide.svg` }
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

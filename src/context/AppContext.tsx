import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Song, Playlist } from '../types'
import data from '../data/dummyData'

type User = {
  email: string
  name: string
}

type RepeatMode = 'off' | 'one' | 'all'

type AppContextValue = {
  songs: Song[]
  playlists: Playlist[]
  currentSong: Song | null
  isPlaying: boolean
  user: User | null
  isLoggedIn: boolean
  shuffle: boolean
  repeatMode: RepeatMode
  volume: number
  playSong: (id: string) => void
  togglePlay: () => void
  nextSong: () => void
  prevSong: () => void
  toggleShuffle: () => void
  cycleRepeat: () => void
  setVolume: (vol: number) => void
  addSong: (song: Song) => void
  updateSong: (id: string, updates: Partial<Song>) => void
  deleteSong: (id: string) => void
  toggleLike: (id: string) => void
  createPlaylist: (name: string, songIds: string[]) => void
  deletePlaylist: (id: string) => void
  addSongToPlaylist: (playlistId: string, songId: string) => void
  login: (email: string, password: string) => boolean
  logout: () => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [songs, setSongs] = useState<Song[]>(() => data.songs.slice())
  const [playlists, setPlaylists] = useState<Playlist[]>(() => {
    const stored = localStorage.getItem('musicapp_playlists')
    return stored ? JSON.parse(stored) : data.playlists.slice()
  })
  const [currentSong, setCurrentSong] = useState<Song | null>(songs[0] ?? null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('off')
  const [volume, setVolumeState] = useState(70)
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('musicapp_user')
    return stored ? JSON.parse(stored) : null
  })
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('musicapp_user'))

  useEffect(() => {
    localStorage.setItem('musicapp_playlists', JSON.stringify(playlists))
  }, [playlists])

  useEffect(() => {
    if (!currentSong && songs.length) setCurrentSong(songs[0])
  }, [songs, currentSong])

  const playSong = (id: string) => {
    const s = songs.find(x => x.id === id) ?? null
    setCurrentSong(s)
    setIsPlaying(true)
  }

  const togglePlay = () => setIsPlaying(p => !p)

  const nextSong = () => {
    if (!currentSong || !songs.length) return
    const idx = songs.findIndex(s => s.id === currentSong.id)
    if (idx === -1) return
    
    if (shuffle) {
      const randomIdx = Math.floor(Math.random() * songs.length)
      setCurrentSong(songs[randomIdx])
    } else {
      const nextIdx = (idx + 1) % songs.length
      setCurrentSong(songs[nextIdx])
    }
    setIsPlaying(true)
  }

  const prevSong = () => {
    if (!currentSong || !songs.length) return
    const idx = songs.findIndex(s => s.id === currentSong.id)
    if (idx === -1) return
    
    const prevIdx = idx === 0 ? songs.length - 1 : idx - 1
    setCurrentSong(songs[prevIdx])
    setIsPlaying(true)
  }

  const toggleShuffle = () => setShuffle(s => !s)

  const cycleRepeat = () => {
    setRepeatMode(mode => {
      if (mode === 'off') return 'all'
      if (mode === 'all') return 'one'
      return 'off'
    })
  }

  const setVolume = (vol: number) => setVolumeState(Math.max(0, Math.min(100, vol)))

  const addSong = (song: Song) => setSongs(prev => [song, ...prev])

  const updateSong = (id: string, updates: Partial<Song>) => {
    setSongs(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s))
  }

  const deleteSong = (id: string) => setSongs(prev => prev.filter(s => s.id !== id))

  const toggleLike = (id: string) => setSongs(prev => prev.map(s => s.id === id ? { ...s, isLiked: !s.isLiked } : s))

  const createPlaylist = (name: string, songIds: string[]) => {
    const selectedSongs = songs.filter(s => songIds.includes(s.id))
    const newPlaylist: Playlist = {
      id: `p${Date.now()}`,
      name,
      songs: selectedSongs,
      createdAt: new Date().toISOString()
    }
    setPlaylists(prev => [newPlaylist, ...prev])
  }

  const deletePlaylist = (id: string) => setPlaylists(prev => prev.filter(p => p.id !== id))

  const addSongToPlaylist = (playlistId: string, songId: string) => {
    const song = songs.find(s => s.id === songId)
    if (!song) return
    setPlaylists(prev => prev.map(p => {
      if (p.id === playlistId && !p.songs.find(s => s.id === songId)) {
        return { ...p, songs: [...p.songs, song] }
      }
      return p
    }))
  }

  const login = (email: string, password: string): boolean => {
    // Dummy validation - accept any email with password length > 3
    if (!email || !email.includes('@') || password.length < 4) {
      return false
    }
    const userData: User = { email, name: email.split('@')[0] }
    setUser(userData)
    setIsLoggedIn(true)
    localStorage.setItem('musicapp_user', JSON.stringify(userData))
    return true
  }

  const logout = () => {
    setUser(null)
    setIsLoggedIn(false)
    localStorage.removeItem('musicapp_user')
  }

  const value = useMemo(() => ({ songs, playlists, currentSong, isPlaying, user, isLoggedIn, shuffle, repeatMode, volume, playSong, togglePlay, nextSong, prevSong, toggleShuffle, cycleRepeat, setVolume, addSong, updateSong, deleteSong, toggleLike, createPlaylist, deletePlaylist, addSongToPlaylist, login, logout }), [songs, playlists, currentSong, isPlaying, user, isLoggedIn, shuffle, repeatMode, volume])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

export default AppContext

import React, { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import '../sec/modal.css'

type Props = {
  isOpen: boolean
  onClose: () => void
}

const PlaylistModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { songs, createPlaylist } = useApp()
  const [name, setName] = useState('')
  const [selectedSongIds, setSelectedSongIds] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [error, setError] = useState('')

  const filteredSongs = useMemo(() => {
    if (!searchQuery.trim()) return songs
    const q = searchQuery.toLowerCase()
    return songs.filter(s => 
      s.title.toLowerCase().includes(q) || 
      s.artist.toLowerCase().includes(q) ||
      (s.album && s.album.toLowerCase().includes(q))
    )
  }, [songs, searchQuery])

  const handleToggleSong = (songId: string) => {
    setSelectedSongIds(prev => 
      prev.includes(songId) 
        ? prev.filter(id => id !== songId)
        : [...prev, songId]
    )
  }

  const handleCreate = () => {
    if (!name.trim()) {
      setError('Playlist name is required')
      return
    }
    if (selectedSongIds.length === 0) {
      setError('Please select at least one song')
      return
    }
    createPlaylist(name.trim(), selectedSongIds)
    setName('')
    setSelectedSongIds([])
    setSearchQuery('')
    setError('')
    onClose()
  }

  const handleClose = () => {
    setName('')
    setSelectedSongIds([])
    setSearchQuery('')
    setError('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      <div className="modal-overlay" onClick={handleClose} />
      <div className="modal-container" role="dialog" aria-labelledby="modal-title" aria-modal="true">
        <div className="modal-header">
          <h2 id="modal-title">Create New Playlist</h2>
          <button className="modal-close" onClick={handleClose} aria-label="Close modal">&times;</button>
        </div>

        <div className="modal-body">
          {error && (
            <div className="error-message" role="alert">{error}</div>
          )}

          <div className="form-group">
            <label htmlFor="playlist-name">Playlist Name</label>
            <input 
              id="playlist-name"
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)}
              placeholder="Enter playlist name"
              className="form-input"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="song-search">Search Songs</label>
            <input 
              id="song-search"
              type="text" 
              value={searchQuery} 
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by title, artist, or album"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Select Songs ({selectedSongIds.length} selected)</label>
            <div className="song-selection-list">
              {filteredSongs.length === 0 ? (
                <div className="no-results">No songs found</div>
              ) : (
                filteredSongs.map(song => (
                  <label key={song.id} className="song-checkbox-item">
                    <input 
                      type="checkbox" 
                      checked={selectedSongIds.includes(song.id)}
                      onChange={() => handleToggleSong(song.id)}
                    />
                    <div className="song-checkbox-info">
                      <div className="song-checkbox-title">{song.title}</div>
                      <div className="song-checkbox-artist">{song.artist} • {song.album}</div>
                    </div>
                  </label>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={handleClose}>Cancel</button>
          <button className="btn-primary" onClick={handleCreate}>Create Playlist</button>
        </div>
      </div>
    </>
  )
}

export default PlaylistModal

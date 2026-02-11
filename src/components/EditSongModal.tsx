import React, { useState, useEffect } from 'react'
import type { Song } from '../types'
import '../sec/modal.css'

type Props = {
  isOpen: boolean
  song: Song | null
  onSave: (id: string, updates: Partial<Song>) => void
  onClose: () => void
}

const EditSongModal: React.FC<Props> = ({ isOpen, song, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    album: '',
    duration: 180
  })
  const [error, setError] = useState('')

  // Reset form when modal opens with new song
  useEffect(() => {
    if (isOpen && song) {
      setFormData({
        title: song.title,
        artist: song.artist,
        album: song.album || '',
        duration: song.duration
      })
      setError('')
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, song?.id])

  const handleSave = () => {
    if (!formData.title.trim()) {
      setError('Title is required')
      return
    }
    if (!formData.artist.trim()) {
      setError('Artist is required')
      return
    }
    if (formData.duration < 1) {
      setError('Duration must be at least 1 second')
      return
    }

    if (song) {
      onSave(song.id, {
        title: formData.title.trim(),
        artist: formData.artist.trim(),
        album: formData.album.trim() || undefined,
        duration: formData.duration
      })
    }
    handleClose()
  }

  const handleClose = () => {
    setError('')
    onClose()
  }

  if (!isOpen || !song) return null

  return (
    <>
      <div className="modal-overlay" onClick={handleClose} />
      <div className="modal-container" role="dialog" aria-labelledby="edit-modal-title" aria-modal="true">
        <div className="modal-header">
          <h2 id="edit-modal-title">Edit Song</h2>
          <button className="modal-close" onClick={handleClose} aria-label="Close modal">&times;</button>
        </div>

        <div className="modal-body">
          {error && (
            <div className="error-message" role="alert">{error}</div>
          )}

          <div className="form-group">
            <label htmlFor="edit-title">Title *</label>
            <input 
              id="edit-title"
              type="text" 
              value={formData.title} 
              onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="form-input"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-artist">Artist *</label>
            <input 
              id="edit-artist"
              type="text" 
              value={formData.artist} 
              onChange={e => setFormData(prev => ({ ...prev, artist: e.target.value }))}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-album">Album</label>
            <input 
              id="edit-album"
              type="text" 
              value={formData.album} 
              onChange={e => setFormData(prev => ({ ...prev, album: e.target.value }))}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-duration">Duration (seconds) *</label>
            <input 
              id="edit-duration"
              type="number" 
              value={formData.duration} 
              onChange={e => setFormData(prev => ({ ...prev, duration: Number(e.target.value) }))}
              className="form-input"
              min="1"
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={handleClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>Save Changes</button>
        </div>
      </div>
    </>
  )
}

export default EditSongModal

import React, { useMemo, useState } from 'react'
import type { Song } from '../types'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import '../sec/admin.css'
import '../sec/home.css'
import ConfirmModal from './ConfirmModal'
import EditSongModal from './EditSongModal'
import auroraCover from '../assets/covers/aurora.svg'

const AdminSongs: React.FC = () => {
  const { songs, deleteSong, addSong, updateSong, user, logout } = useApp()
  const navigate = useNavigate()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [q, setQ] = useState('')
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [album, setAlbum] = useState('')
  const [duration, setDuration] = useState('180')
  const [error, setError] = useState('')
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; song: Song | null }>({ show: false, song: null })
  const [editModal, setEditModal] = useState<{ show: boolean; song: Song | null }>({ show: false, song: null })

  const list = useMemo(() => songs.filter(s => s.title.toLowerCase().includes(q.toLowerCase()) || s.artist.toLowerCase().includes(q.toLowerCase())), [songs, q])

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Title is required')
      return
    }
    if (!artist.trim()) {
      setError('Artist is required')
      return
    }
    const durationNum = Number(duration)
    if (isNaN(durationNum) || durationNum < 1) {
      setError('Duration must be a valid number (minimum 1 second)')
      return
    }

    const id = `s${Date.now()}`
    const newSong: Song = { 
      id, 
      title: title.trim(), 
      artist: artist.trim(), 
      album: album.trim() || 'Single', 
      duration: durationNum, 
      coverUrl: auroraCover,
      isLiked: false
    }
    addSong(newSong)
    setTitle('')
    setArtist('')
    setAlbum('')
    setDuration('180')
  }

  const handleDelete = (song: Song) => {
    deleteSong(song.id)
  }

  const handleEdit = (song: Song) => {
    setEditModal({ show: true, song })
  }

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      {/* Admin Navbar */}
      <header className="main-navbar" role="banner">
        <div className="navbar-container">
          {/* Logo - Left */}
          <div className="navbar-logo" onClick={() => navigate('/')}>
            <span className="logo-icon">🎵</span>
            <span className="logo-text">SonicStream</span>
          </div>

          {/* Center - Admin Title */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <h1 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#000', margin: 0 }}>Admin Panel</h1>
          </div>

          {/* User Menu - Right */}
          <div className="navbar-actions">
            <div className="user-menu-container">
              <button 
                className="user-icon-btn" 
                onClick={() => setShowUserMenu(!showUserMenu)}
                aria-label="User menu"
              >
                {user?.name?.charAt(0).toUpperCase() || 'A'}
              </button>
              {showUserMenu && (
                <div className="user-dropdown">
                  <div className="user-dropdown-email">{user?.email}</div>
                  <button 
                    className="user-dropdown-item" 
                    onClick={() => { navigate('/'); setShowUserMenu(false); }}
                  >
                    Home
                  </button>
                  <button 
                    className="user-dropdown-item logout" 
                    onClick={() => { logout(); setShowUserMenu(false); navigate('/auth'); }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="admin-container">
      <h2 className="page-title">Song Management</h2>

      <section style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 16, fontSize: '1.2rem', fontWeight: 600, color: '#000' }}>Add New Song</h3>
        {error && (
          <div className="error-message" role="alert" style={{ marginBottom: 12 }}>{error}</div>
        )}
        <form onSubmit={handleUpload} style={{ display: 'grid', gap: 12, maxWidth: 800 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label htmlFor="add-title" style={{ display: 'block', marginBottom: 4, fontWeight: 500, fontSize: '0.9rem', color: '#000' }}>Title *</label>
              <input 
                id="add-title"
                placeholder="Song Title" 
                value={title} 
                onChange={e => setTitle(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #e5e7eb', color: '#000' }}
              />
            </div>
            <div>
              <label htmlFor="add-artist" style={{ display: 'block', marginBottom: 4, fontWeight: 500, fontSize: '0.9rem', color: '#000' }}>Artist *</label>
              <input 
                id="add-artist"
                placeholder="Artist" 
                value={artist} 
                onChange={e => setArtist(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #e5e7eb', color: '#000' }}
              />
            </div>
            <div>
              <label htmlFor="add-album" style={{ display: 'block', marginBottom: 4, fontWeight: 500, fontSize: '0.9rem', color: '#000' }}>Album</label>
              <input 
                id="add-album"
                placeholder="Album (optional)" 
                value={album} 
                onChange={e => setAlbum(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #e5e7eb', color: '#000' }}
              />
            </div>
            <div>
              <label htmlFor="add-duration" style={{ display: 'block', marginBottom: 4, fontWeight: 500, fontSize: '0.9rem', color: '#000' }}>Duration (seconds) *</label>
              <input 
                id="add-duration"
                type="number"
                placeholder="Duration in seconds" 
                value={duration} 
                onChange={e => setDuration(e.target.value)}
                min="1"
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #e5e7eb', color: '#000' }}
              />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="submit" className="p-button p-component">Add Song</button>
          </div>
        </form>
      </section>

      <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <input placeholder="Search songs, artists, or albums..." value={q} onChange={e => setQ(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid #e5e7eb', color: '#000' }} />
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', color: '#000' }}>
        <thead>
          <tr className="muted">
            <th style={{ textAlign: 'left', padding: 8, color: '#000' }}>Title</th>
            <th style={{ textAlign: 'left', padding: 8, color: '#000' }}>Artist</th>
            <th style={{ textAlign: 'left', padding: 8, color: '#000' }}>Album</th>
            <th style={{ textAlign: 'left', padding: 8, color: '#000' }}>Duration</th>
            <th style={{ textAlign: 'left', padding: 8, color: '#000' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map(s => (
            <tr key={s.id}>
              <td style={{ padding: 8, color: '#000' }}>{s.title}</td>
              <td style={{ padding: 8, color: '#000' }}>{s.artist}</td>
              <td style={{ padding: 8, color: '#000' }}>{s.album ?? '-'}</td>
              <td style={{ padding: 8, color: '#000' }}>{Math.floor(s.duration / 60)}:{String(s.duration % 60).padStart(2,'0')}</td>
              <td style={{ padding: 8 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button 
                    onClick={() => handleEdit(s)} 
                    className="p-button p-component" 
                    style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => setDeleteConfirm({ show: true, song: s })} 
                    className="p-button p-component p-button-danger" 
                    style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ConfirmModal 
        isOpen={deleteConfirm.show}
        title="Delete Song"
        message={`Are you sure you want to delete "${deleteConfirm.song?.title}"? This action cannot be undone.`}
        onConfirm={() => deleteConfirm.song && handleDelete(deleteConfirm.song)}
        onCancel={() => setDeleteConfirm({ show: false, song: null })}
        confirmText="Delete"
        cancelText="Cancel"
        danger
      />

      <EditSongModal 
        isOpen={editModal.show}
        song={editModal.song}
        onSave={updateSong}
        onClose={() => setEditModal({ show: false, song: null })}
      />
      </div>
    </div>
  )
}

export default AdminSongs

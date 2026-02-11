import React, { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import '../sec/home.css'
import SongCard from './SongCard'
import PlaylistCard from './PlaylistCard'
import PlaylistModal from './PlaylistModal'
import auroraCover from '../assets/covers/aurora.svg'

const HomeBrowse: React.FC = () => {
  const { songs, playlists, playSong, isLoggedIn, user, logout, deletePlaylist } = useApp()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showPlaylistModal, setShowPlaylistModal] = useState(false)

  const list = useMemo(() => songs.filter(s => s.title.toLowerCase().includes(query.toLowerCase()) || s.artist.toLowerCase().includes(query.toLowerCase())).slice(0, 12), [songs, query])

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      {/* New Navbar */}
      <header className="main-navbar" role="banner">
        <div className="navbar-container">
          {/* Logo - Left */}
          <div className="navbar-logo" onClick={() => navigate('/')}>
            <span className="logo-icon">🎵</span>
            <span className="logo-text">SonicStream</span>
          </div>

          {/* Search Bar - Center */}
          <div className="navbar-search">
            <input 
              type="text"
              placeholder="Search songs, artists, or albums..." 
              value={query} 
              onChange={e => setQuery(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Auth Section - Right */}
          <div className="navbar-actions">
            {!isLoggedIn ? (
              <button className="login-btn" onClick={() => navigate('/auth')}>
                Login
              </button>
            ) : (
              <div className="user-menu-container">
                <button 
                  className="user-icon-btn" 
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  aria-label="User menu"
                >
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </button>
                {showUserMenu && (
                  <div className="user-dropdown">
                    <div className="user-dropdown-email">{user?.email}</div>
                    <button 
                      className="user-dropdown-item" 
                      onClick={() => navigate('/admin/songs')}
                    >
                      Admin Panel
                    </button>
                    <button 
                      className="user-dropdown-item logout" 
                      onClick={() => { logout(); setShowUserMenu(false); }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="sonic-container">
        <main role="main">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-banner">
            <div className="banner-image"><img src={list[0]?.coverUrl ?? auroraCover} alt="banner" /></div>
            <div className="hero-content">
              <h1 id="hero-title">Your Soundtrack,<br/>Limitless.</h1>
              <p>Dive into SonicStream, your personalized gateway to millions of songs.</p>
              <button 
                className="btn-primary" 
                onClick={() => {
                  if (isLoggedIn) {
                    if (songs.length > 0 && songs[0]?.id) {
                      playSong(songs[0].id)
                    }
                  } else {
                    navigate('/auth')
                  }
                }}
              >
                {isLoggedIn ? 'Start Listening' : 'Start Streaming Now'}
              </button>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="playlists-title">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 id="playlists-title" className="section-title">Your Playlists</h2>
            {isLoggedIn && (
              <button 
                className="btn-create-playlist" 
                onClick={() => setShowPlaylistModal(true)}
                aria-label="Create new playlist"
              >
                + Create Playlist
              </button>
            )}
          </div>

          {playlists.length === 0 ? (
            <div className="empty-state" role="status" aria-live="polite">
              <p>No playlists yet. Create your first playlist!</p>
              {isLoggedIn && (
                <button className="btn-primary" onClick={() => setShowPlaylistModal(true)}>
                  Create Playlist
                </button>
              )}
            </div>
          ) : (
            <div className="playlist-grid" role="list" aria-label="Your playlists">
              {playlists.map(p => (
                <PlaylistCard key={p.id} playlist={p} onDelete={isLoggedIn ? deletePlaylist : undefined} />
              ))}
            </div>
          )}
        </section>

        <section className="section" aria-labelledby="tracks-title">
          <h2 id="tracks-title" className="section-title">Tracks</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }} role="list" aria-label="Song list">
            {list.map(s => (
              <SongCard key={s.id} song={s} />
            ))}
          </div>
        </section>
        </main>
      </div>

      <PlaylistModal isOpen={showPlaylistModal} onClose={() => setShowPlaylistModal(false)} />
    </div>
  )
}

export default HomeBrowse

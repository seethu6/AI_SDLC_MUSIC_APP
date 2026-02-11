import React from 'react'
import type { Playlist } from '../types'
import { useApp } from '../context/AppContext'
import '../sec/playlist-card.css'

type Props = {
  playlist: Playlist
  onDelete?: (id: string) => void
}

const PlaylistCard: React.FC<Props> = ({ playlist, onDelete }) => {
  const { playSong } = useApp()

  const handlePlay = () => {
    if (playlist.songs.length > 0) {
      playSong(playlist.songs[0].id)
    }
  }

  return (
    <div className="playlist-card">
      <div className="playlist-cover">
        <div className="playlist-grid-covers">
          {playlist.songs.slice(0, 4).map((song) => (
            <div 
              key={song.id} 
              className="playlist-mini-cover"
              style={{ backgroundImage: `url(${song.coverUrl})` }}
            />
          ))}
        </div>
        <button 
          className="playlist-play-btn" 
          onClick={handlePlay}
          aria-label={`Play ${playlist.name}`}
          disabled={playlist.songs.length === 0}
        >
          ▶️
        </button>
      </div>
      
      <div className="playlist-info">
        <h3 className="playlist-name">{playlist.name}</h3>
        <p className="playlist-count">{playlist.songs.length} song{playlist.songs.length !== 1 ? 's' : ''}</p>
      </div>

      {onDelete && (
        <button 
          className="playlist-delete-btn" 
          onClick={(e) => {
            e.stopPropagation()
            if (confirm(`Delete playlist "${playlist.name}"?`)) {
              onDelete(playlist.id)
            }
          }}
          aria-label={`Delete ${playlist.name}`}
        >
          🗑️
        </button>
      )}
    </div>
  )
}

export default React.memo(PlaylistCard)

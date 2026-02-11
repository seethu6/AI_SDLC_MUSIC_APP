import React from 'react'
import type { Song } from '../types'
import { useApp } from '../context/AppContext'
import '../sec/songcard.css'

interface Props {
  song: Song
}

const SongCard: React.FC<Props> = ({ song }) => {
  const { playSong, toggleLike } = useApp()

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation()
    playSong(song.id)
  }

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleLike(song.id)
  }

  const format = (s: number) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`

  return (
    <div className="song-card" role="article" aria-label={`${song.title} by ${song.artist}`} tabIndex={0} onClick={() => playSong(song.id)}>
      <div className="cover" style={{ backgroundImage: song.coverUrl ? `url(${song.coverUrl})` : undefined }} aria-hidden>
        <button className="play-btn" aria-label={`Play ${song.title}`} onClick={handlePlay}>▶</button>
      </div>
      <div className="meta">
        <div className="title">{song.title}</div>
        <div className="artist">{song.artist}</div>
      </div>
      <div className="actions">
        <div className="duration" aria-hidden>{format(song.duration)}</div>
        <button aria-pressed={!!song.isLiked} aria-label={song.isLiked ? 'Unlike' : 'Like'} className={`like-btn ${song.isLiked ? 'liked' : ''}`} onClick={handleLike}>❤</button>
      </div>
    </div>
  )
}

export default React.memo(SongCard, (a,b) => a.song.id === b.song.id && a.song.isLiked === b.song.isLiked)

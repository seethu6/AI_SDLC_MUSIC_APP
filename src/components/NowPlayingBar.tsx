import React, { useEffect, useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import '../sec/now-playing.css'

const NowPlayingBar: React.FC = () => {
  const { currentSong, isPlaying, togglePlay, nextSong, prevSong, shuffle, toggleShuffle, repeatMode, cycleRepeat, volume, setVolume } = useApp()
  const [progress, setProgress] = useState(0) // seconds
  const [showVolume, setShowVolume] = useState(false)

  useEffect(() => {
    setProgress(0)
  }, [currentSong])

  useEffect(() => {
    if (!isPlaying || !currentSong) return
    const interval = setInterval(() => {
      setProgress(p => {
        if (!currentSong) return 0
        const next = p + 1
        if (next >= currentSong.duration) {
          // Handle repeat modes
          if (repeatMode === 'one') {
            return 0 // Restart same song
          } else if (repeatMode === 'all') {
            nextSong()
            return 0
          } else {
            togglePlay() // Stop at end
            return 0
          }
        }
        return next
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [isPlaying, currentSong, togglePlay, nextSong, repeatMode])

  const pct = useMemo(() => (currentSong ? Math.min(100, Math.round((progress / Math.max(1, currentSong.duration)) * 100)) : 0), [progress, currentSong])

  const format = (s: number) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!currentSong) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const pct = x / rect.width
    const newProgress = Math.floor(pct * currentSong.duration)
    setProgress(Math.max(0, Math.min(currentSong.duration, newProgress)))
  }

  const getRepeatIcon = () => {
    if (repeatMode === 'one') return '🔂'
    if (repeatMode === 'all') return '🔁'
    return '↩️'
  }

  return (
    <div className="player-bar">
      <div className="sonic-container" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="player-left" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="mini-art" style={{ width: 56, height: 56, borderRadius: 6, backgroundImage: currentSong?.coverUrl ? `url(${currentSong.coverUrl})` : undefined, backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: 'rgba(255,255,255,0.1)' }} />
          <div>
            <div style={{ fontWeight: 600, color: '#ffffff' }}>{currentSong?.title ?? 'No track selected'}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>{currentSong?.artist ?? ''}</div>
          </div>
        </div>

        <div style={{ flex: 1, marginLeft: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="playback-controls" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <button 
              onClick={toggleShuffle} 
              className={`control-btn ${shuffle ? 'active' : ''}`}
              aria-label="Toggle shuffle"
              title="Shuffle"
            >
              🔀
            </button>
            <button onClick={prevSong} className="control-btn" aria-label="Previous song" title="Previous">⏮️</button>
            <button onClick={togglePlay} className="control-btn-primary" aria-label={isPlaying ? 'Pause' : 'Play'}>
              {isPlaying ? '⏸️' : '▶️'}
            </button>
            <button onClick={nextSong} className="control-btn" aria-label="Next song" title="Next">⏭️</button>
            <button 
              onClick={cycleRepeat} 
              className={`control-btn ${repeatMode !== 'off' ? 'active' : ''}`}
              aria-label={`Repeat: ${repeatMode}`}
              title={`Repeat: ${repeatMode}`}
            >
              {getRepeatIcon()}
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ fontSize: 11, minWidth: 35, textAlign: 'right', color: '#ffffff' }}>{format(progress)}</div>
            <div 
              onClick={handleSeek} 
              style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.2)', borderRadius: 3, overflow: 'hidden', cursor: 'pointer' }}
              role="slider"
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={currentSong?.duration || 0}
              aria-valuenow={progress}
            >
              <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg,#00d1ff,#9d5ce5)', transition: 'width 0.1s' }} />
            </div>
            <div style={{ fontSize: 11, minWidth: 35, color: '#ffffff' }}>{currentSong ? format(currentSong.duration) : '0:00'}</div>
          </div>
        </div>

        <div className="player-right" style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative' }}>
          <button 
            onClick={() => setShowVolume(!showVolume)} 
            className="control-btn" 
            aria-label="Volume"
            title="Volume"
          >
            {volume === 0 ? '🔇' : volume < 50 ? '🔉' : '🔊'}
          </button>
          {showVolume && (
            <div className="volume-slider" style={{ position: 'absolute', bottom: '100%', right: 0, marginBottom: 10, background: 'white', padding: '12px 8px', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={volume} 
                onChange={(e) => setVolume(Number(e.target.value))}
                style={{ width: 80, cursor: 'pointer' }}
                aria-label="Volume level"
              />
              <div style={{ textAlign: 'center', fontSize: 11, marginTop: 4, color: '#666' }}>{volume}%</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default NowPlayingBar

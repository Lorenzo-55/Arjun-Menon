import { useLayoutEffect, useRef, useState } from 'react'
import type { ProjectAudio } from '../../types/portfolio-project.ts'
import '../../styles/audio-player.css'

function formatTime(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

export default function AudioPlayer({ src, title }: ProjectAudio) {
  const media = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [volume, setVolume] = useState(100)
  const [duration, setDuration] = useState(0)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useLayoutEffect(() => {
    const audio = media.current!
    return () => audio.pause()
  }, [])

  async function togglePlayback() {
    const audio = media.current!
    if (!audio.paused) {
      audio.pause()
      return
    }

    try {
      await audio.play()
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setFailed(true)
    }
  }

  return (
    <section className="audio-player" aria-label={title}>
      <h3>Demo audio &middot; {title}</h3>
      <audio
        ref={media}
        src={src}
        preload="metadata"
        onLoadedMetadata={({ currentTarget }) => {
          setDuration(currentTarget.duration)
          setLoading(false)
        }}
        onPlay={() => setPlaying(true)}
        onPlaying={() => setLoading(false)}
        onWaiting={() => setLoading(true)}
        onCanPlay={() => setLoading(false)}
        onPause={() => {
          setPlaying(false)
          setLoading(false)
        }}
        onTimeUpdate={({ currentTarget }) => setTime(currentTarget.currentTime)}
        onError={() => setFailed(true)}
      />
      {failed ? (
        <p role="alert">
          Audio unavailable.{' '}
          <button type="button" onClick={() => {
            setFailed(false)
            setLoading(true)
            setTime(0)
            setDuration(0)
            media.current!.load()
          }}>Retry</button>
        </p>
      ) : (
        <div className="audio-player__controls">
          <button type="button" onClick={togglePlayback}>{playing ? 'Pause' : 'Play'}</button>
          <input
            type="range"
            aria-label="Seek"
            aria-valuetext={formatTime(time)}
            max={duration}
            step="0.01"
            disabled={!duration}
            value={time}
            onChange={({ target }) => {
              media.current!.currentTime = target.valueAsNumber
              setTime(target.valueAsNumber)
            }}
          />
          <span>{formatTime(time)} / {duration ? formatTime(duration) : '–:––'}</span>
          <label>
            Volume
            <input
              type="range"
              max="100"
              value={volume}
              onChange={({ target }) => {
                media.current!.volume = target.valueAsNumber / 100
                setVolume(target.valueAsNumber)
              }}
            />
          </label>
        </div>
      )}
      <p role="status">{loading && !failed && 'Loading audio…'}</p>
    </section>
  )
}

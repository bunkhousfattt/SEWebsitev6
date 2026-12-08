import { useEffect, useRef, useState } from "react"

type HeroVideoProps = {
  src: string
  poster: string
  label: string
}

export default function HeroVideo({ src, poster, label }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    if (reducedMotion) {
      video.pause()
      setPaused(true)
      return
    }

    video.muted = true
    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setPaused(true)
      })
    }
  }, [src])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.muted = true
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise
          .then(() => setPaused(false))
          .catch(() => setPaused(true))
      } else {
        setPaused(false)
      }
    } else {
      video.pause()
      setPaused(true)
    }
  }

  return (
    <>
      <video
        aria-hidden="true"
        autoPlay
        className="hero-media-video"
        loop
        muted
        playsInline
        poster={poster}
        preload="auto"
        ref={videoRef}
        tabIndex={-1}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        aria-label={
          paused
            ? `Play background aerial video: ${label}`
            : `Pause background aerial video: ${label}`
        }
        aria-pressed={paused}
        className="hero-motion-toggle"
        onClick={togglePlayback}
        type="button"
      >
        <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
        <span>{paused ? "Play" : "Pause"}</span>
      </button>
    </>
  )
}

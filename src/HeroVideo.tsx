import { useEffect, useRef } from "react"

type HeroVideoProps = {
  src: string
  poster: string
}

export default function HeroVideo({ src, poster }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    if (reducedMotion) {
      video.pause()
      return
    }

    video.muted = true
    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {})
    }
  }, [src])

  return (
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
  )
}

import { useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'glimware-intro-seen'

export function LogoIntro() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = sessionStorage.getItem(STORAGE_KEY) === '1'
    if (!reduced && !seen) {
      setVisible(true)
    }
  }, [])

  useEffect(() => {
    if (!visible) return
    const video = videoRef.current
    if (!video) return

    const finish = () => {
      sessionStorage.setItem(STORAGE_KEY, '1')
      setVisible(false)
    }

    video.play().catch(() => finish())
    video.addEventListener('ended', finish)
    return () => video.removeEventListener('ended', finish)
  }, [visible])

  if (!visible) return null

  const skip = () => {
    sessionStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
  }

  return (
    <div className="intro-overlay" role="dialog" aria-label="Glimware logo reveal">
      <video
        ref={videoRef}
        src="/media/logo-reveal.mp4"
        muted
        playsInline
        preload="auto"
        poster="/media/logo-official.jpg"
      />
      <button
        type="button"
        onClick={skip}
        className="btn btn-ghost absolute right-5 top-5 z-10"
      >
        Skip
      </button>
    </div>
  )
}

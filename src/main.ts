// Screen recordings play only while they are on screen. Without this script
// (or with reduced motion) each one stays on its poster frame.
const videos = document.querySelectorAll<HTMLVideoElement>('video')

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  videos.forEach((video) => {
    video.controls = true
  })
} else if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement
        if (entry.isIntersecting) {
          // play() rejects if the browser blocks it; the poster stays, which is fine.
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      }
    },
    { threshold: 0.35 },
  )
  videos.forEach((video) => observer.observe(video))
}

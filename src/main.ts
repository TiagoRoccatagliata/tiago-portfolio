// The looping screen recordings are decoration. Visitors who ask for reduced
// motion get the poster frame and native controls instead of autoplay.
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video').forEach((video) => {
    video.removeAttribute('autoplay')
    video.pause()
    video.controls = true
  })
}

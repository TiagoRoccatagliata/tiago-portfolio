import gsap from 'gsap'

// Draws the call trace step by step the first time it scrolls into view.
// The trace is fully visible in the HTML; the hidden starting state is only
// applied at the moment the animation starts.
const trace = document.querySelector<HTMLElement>('.trace')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (trace && !reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()

      const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } })
      timeline.from(trace.querySelector('.ask'), { opacity: 0, y: 8, duration: 0.4 })

      trace.querySelectorAll<HTMLElement>('.hop').forEach((hop) => {
        timeline
          .from(hop.querySelector('.wire'), { scaleX: 0, duration: 0.45 }, '>-0.05')
          .from(hop.querySelector('.dot'), { scale: 0, duration: 0.2 }, '<')
          .from(hop.querySelectorAll('.kind, .name'), { opacity: 0, y: 6, duration: 0.3 }, '<0.15')
      })

      timeline.from(trace.querySelector('.note'), { opacity: 0, duration: 0.4 })
    },
    { threshold: 0.5 },
  )
  observer.observe(trace)
}

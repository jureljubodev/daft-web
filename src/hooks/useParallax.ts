import { useEffect, useRef } from 'react'

export function useParallax(offset = 0.5) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleScroll = () => {
      const rect = element.getBoundingClientRect()
      const scrolled = window.scrollY

      // Only apply parallax when element is in view
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const yOffset = (scrolled - rect.top) * offset
        element.style.transform = `translateY(${yOffset}px)`
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [offset])

  return ref
}

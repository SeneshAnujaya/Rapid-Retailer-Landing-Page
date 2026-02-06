import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function useScrollBackground() {
  const navRef = useRef(null)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    gsap.set(nav, { backgroundColor: 'rgba(248, 250, 252, 0)' })

    const scrollTl = gsap.timeline({ paused: true })
    scrollTl.to(nav, {
      backgroundColor: 'rgba(248, 250, 252, 0.85)',
      backdropFilter: 'blur(12px)',
      boxShadow: '0 1px 0 rgba(15, 23, 42, 0.06)',
      duration: 0.4,
      ease: 'power2.out',
    })

    const onScroll = () => {
      if (window.scrollY > 50) scrollTl.play()
      else scrollTl.reverse()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return navRef
}

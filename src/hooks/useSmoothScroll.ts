import {useEffect} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// The store's form of the reduced-motion query: only a mouse-and-hover device honours the OS flag,
// because phones switch it on through battery saver and would lose every animation.
export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce) and (hover: hover) and (pointer: fine)').matches

let current: Lenis | null = null

// Freeze / release page scroll (full-screen menu). Covers both Lenis and native scrolling.
export const lockScroll = (lock: boolean) => {
  document.documentElement.style.overflow = lock ? 'hidden' : ''
  if (lock) current?.stop()
  else current?.start()
}

// One Lenis instance driven by GSAP's ticker, so ScrollTrigger and smooth scroll never disagree.
export const useSmoothScroll = () => {
  useEffect(() => {
    if (reducedMotion()) return
    const lenis = new Lenis()
    current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      current = null
    }
  }, [])
}

// Smooth-scroll to an on-page section (`#id`). Sections carry their own top padding, so landing
// exactly on the section edge clears the fixed header.
export const scrollToSection = (hash: string) => {
  const el = document.querySelector<HTMLElement>(hash)
  if (!el) return
  if (current) current.scrollTo(el, {duration: 1.2})
  else el.scrollIntoView({behavior: reducedMotion() ? 'auto' : 'smooth'})
}

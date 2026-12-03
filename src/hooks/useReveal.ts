import {useLayoutEffect, type RefObject} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {reducedMotion} from './useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

// Light, shared text reveal: anything marked `data-reveal` inside the section rises 24px and fades
// in once as it scrolls into view. Elements that enter together stagger a little.
export const useReveal = (root: RefObject<HTMLElement | null>) => {
  useLayoutEffect(() => {
    if (reducedMotion() || !root.current) return
    const ctx = gsap.context(() => {
      gsap.set('[data-reveal]', {y: 24, opacity: 0})
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 92%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, {y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity'}),
      })
    }, root)
    return () => ctx.revert()
  }, [root])
}

import {useLayoutEffect, useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {DIVISIONS} from '../data/divisions'
import {DivisionIcon} from './icons'

gsap.registerPlugin(ScrollTrigger)

// A slim band right under the hero: every division as an icon chip in one row (swipeable on
// phones). A chip jumps to its division further down (Divisions opens the one in the hash).
const DivisionGrid = () => {
  const {t} = useLang()
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.dg-chip', {y: 24, opacity: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out', scrollTrigger: {trigger: root.current, start: 'top 95%', once: true}})
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <nav ref={root} aria-label={t('What we do')} className='border-b border-white/10 bg-brand-black py-4 text-white'>
      <ul className='mx-auto flex max-w-360 snap-x scroll-px-4 gap-2 overflow-x-auto px-4 scrollbar-none md:scroll-px-8 md:px-8 xl:grid xl:grid-cols-8 xl:overflow-visible'>
        {DIVISIONS.map((d) => (
          <li key={d.key} className='dg-chip shrink-0 snap-start'>
            <a
              href={`#${d.key}`}
              className='group flex h-full items-center gap-3 rounded-card border border-white/10 bg-white/[.04] py-2 pr-4 pl-2 transition-[border-color,background-color,translate] duration-300 ease-heavy hover:-translate-y-0.5 hover:border-brand-yellow/60 hover:bg-white/[.08] focus-visible:border-brand-yellow'
            >
              <span className='grid size-10 shrink-0 place-items-center rounded-lg bg-brand-yellow/12 text-brand-yellow transition-[background-color,color,rotate] duration-300 ease-heavy group-hover:-rotate-8 group-hover:bg-brand-yellow group-hover:text-brand-black'>
                <DivisionIcon name={d.key} className='size-6' />
              </span>
              <span className='font-display text-[16px] leading-tight font-bold whitespace-nowrap xl:whitespace-normal'>{t(d.label)}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default DivisionGrid

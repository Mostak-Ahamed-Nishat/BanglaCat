import {useEffect, useLayoutEffect, useRef} from 'react'
import gsap from 'gsap'
import {useLang} from '../../hooks/useLang'
import {lockScroll, reducedMotion, scrollToSection} from '../../hooks/useSmoothScroll'
import {LINKS} from '../../constants/links'
import {NAV} from '../../constants/nav'
import {CloseIcon, FlagBD, FlagGB} from '../icons'


// Full-screen phone menu. Opening plays one timeline: the yellow sheet grows out of the
// hamburger's corner first, then the items rise in one by one. Closing plays it backwards.
const MobileMenu = ({open, onClose}: {open: boolean; onClose: () => void}) => {
  const {t, lang, changeLanguage} = useLang()
  const root = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({paused: true})
        .set(root.current, {visibility: 'visible'})
        .fromTo('.m-sheet', {clipPath: 'circle(0% at 100% 0%)'}, {clipPath: 'circle(150% at 100% 0%)', duration: 0.75, ease: 'power3.inOut'})
        .fromTo('.m-item', {y: 48, opacity: 0}, {y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power3.out'}, '-=0.25')
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const anim = tl.current
    if (!anim) return
    if (reducedMotion()) anim.progress(open ? 1 : 0).pause()
    else if (open) anim.timeScale(1).play()
    else anim.timeScale(1.7).reverse()
    lockScroll(open)
    if (!open) return
    closeBtn.current?.focus({preventScroll: true})
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [open, onClose])

  return (
    <div
      ref={root}
      id='mobile-menu'
      role='dialog'
      aria-modal='true'
      aria-label={t('Menu')}
      className='invisible fixed inset-0 z-50 lg:hidden'
      {...(!open && ({inert: ''} as object))}
    >
      <div className='m-sheet absolute inset-0 flex flex-col overflow-y-auto bg-brand-yellow px-6 pt-4 pb-8 text-brand-black'>
        <div className='flex items-center justify-between'>
          <span className='m-item font-display text-[15px] font-bold tracking-[0.25em] uppercase'>{t('Menu')}</span>
          <button
            ref={closeBtn}
            type='button'
            onClick={onClose}
            aria-label={t('Close menu')}
            title={t('Close menu')}
            className='m-item grid size-12 place-items-center rounded-full bg-brand-black text-brand-yellow transition-transform duration-300 ease-heavy hover:rotate-90'
          >
            <CloseIcon className='size-6' />
          </button>
        </div>

        <nav aria-label='Mobile' className='mt-10'>
          {NAV.map((n, i) => (
            <a
              key={n.label}
              href={n.href}
              onClick={(e) => { e.preventDefault(); onClose(); setTimeout(() => scrollToSection(n.href), 120) }}
              className='m-item group flex items-center gap-4 border-b-2 border-brand-black/15 py-5'
            >
              <span className='font-display text-[15px] font-bold text-brand-black/55'>0{i + 1}</span>
              <span className='flex-1 font-display text-[44px] leading-none font-bold tracking-tight uppercase'>{t(n.label)}</span>
              <span aria-hidden='true' className='text-3xl transition-transform duration-300 ease-heavy group-hover:translate-x-1.5'>
                →
              </span>
            </a>
          ))}
        </nav>

        <div className='mt-auto flex flex-col gap-3 pt-10'>
          <div className='m-item flex items-center gap-3' role='group' aria-label={t('Language')}>
            <span className='text-small font-bold tracking-widest text-brand-black/60 uppercase'>{t('Language')}</span>
            <div className='flex rounded-full bg-brand-black/10 p-1'>
              {(['en', 'bn'] as const).map((l) => (
                <button
                  key={l}
                  type='button'
                  aria-pressed={lang === l}
                  onClick={() => changeLanguage(l)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[15px] font-bold tracking-wider transition-colors duration-300 ${lang === l ? 'bg-brand-black text-brand-yellow' : 'text-brand-black/70'}`}
                >
                  {l === 'en' ? <FlagGB className='h-3.5 w-auto rounded-xs' /> : <FlagBD className='h-3.5 w-auto rounded-xs' />}
                  {l === 'en' ? 'EN' : 'BN'}
                </button>
              ))}
            </div>
          </div>
          <a href={LINKS.login} className='m-item mt-2 inline-flex min-h-13 items-center justify-center rounded-full bg-brand-black text-[17px] font-bold text-brand-yellow'>
            {t('Login')}
          </a>
          <a
            href={LINKS.register}
            className='m-item inline-flex min-h-13 items-center justify-center rounded-full border-2 border-brand-black text-[17px] font-bold text-brand-black'
          >
            {t('Register Your Company')}
          </a>
          <a href={LINKS.hotline} className='m-item mt-1 text-center text-[15px] font-semibold text-brand-black/80'>
            {t('24/7 Hotline')}: <span className='font-bold text-brand-black'>16448</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu

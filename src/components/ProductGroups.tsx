import {useEffect, useLayoutEffect, useRef, useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {PRODUCT_GROUPS} from '../data/productGroups'
import {ArrowRight, ProductGroupIcon} from './icons'
import LoginModal from './LoginModal'

gsap.registerPlugin(ScrollTrigger)

const GAP = 20
const SLIDE_SECONDS = 0.9
const AUTO_SECONDS = 2.5

type Slider = {go: (dir: number) => void; hold: (on: boolean) => void}

// Product groups as a slider: 3 cards show at once, the one on the left slides out and a new one
// pushes in from the right, forever. Each card is a group, not a part, and View Details opens the
// login gate because details and prices are for verified accounts.
const ProductGroups = () => {
  const {t, isBangla} = useLang()
  const root = useRef<HTMLElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const slider = useRef<Slider>({go: () => {}, hold: () => {}})
  const [current, setCurrent] = useState(0)
  const [group, setGroup] = useState<string | null>(null)

  useLayoutEffect(() => {
    const vp = viewport.current
    if (!vp) return
    const still = reducedMotion()

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.pg-card')
      const n = cards.length
      const s = {pos: 0, step: 0, visible: 3}
      const held = {hover: false, focus: false, modal: false, offscreen: true}
      let target = 0
      let tween: gsap.core.Tween | undefined

      // Every card sits at (its distance from the front card) * step. The distance wraps from
      // -1 (just left of the window) to n-2, so a card leaving on the left re-enters on the right.
      const render = () => {
        cards.forEach((c, i) => {
          const off = gsap.utils.wrap(-1, n - 1, i - s.pos)
          const alpha = Math.max(0, Math.min(1, 1 + off, s.visible - off))
          c.style.transform = `translate3d(${off * s.step}px,0,0)`
          c.style.opacity = String(alpha)
          c.toggleAttribute('inert', off < -0.5 || off > s.visible - 0.5)
        })
      }

      const layout = () => {
        const w = vp.clientWidth
        s.visible = w >= 960 ? 3 : w >= 600 ? 2 : 1
        const cardW = (w - GAP * (s.visible - 1)) / s.visible
        s.step = cardW + GAP
        cards.forEach((c) => (c.style.width = `${cardW}px`))
        render()
      }

      const auto = gsap.delayedCall(AUTO_SECONDS, () => go(1)).pause()
      const schedule = () => {
        auto.pause()
        if (!still && !Object.values(held).some(Boolean)) auto.restart(true)
      }

      const go = (dir: number) => {
        target += dir
        setCurrent(gsap.utils.wrap(0, n, target))
        tween?.kill()
        tween = gsap.to(s, {pos: target, duration: still ? 0 : SLIDE_SECONDS, ease: 'power3.inOut', onUpdate: render})
        schedule()
      }

      slider.current = {go, hold: (on) => { held.modal = on; schedule() }}

      const set = (k: 'hover' | 'focus', v: boolean) => () => { held[k] = v; schedule() }
      const onEnter = set('hover', true)
      const onLeave = set('hover', false)
      const onFocusIn = set('focus', true)
      const onFocusOut = set('focus', false)
      vp.addEventListener('pointerenter', onEnter)
      vp.addEventListener('pointerleave', onLeave)
      vp.addEventListener('focusin', onFocusIn)
      vp.addEventListener('focusout', onFocusOut)

      let startX: number | null = null
      const onDown = (e: PointerEvent) => { startX = e.clientX }
      const onUp = (e: PointerEvent) => {
        if (startX !== null && Math.abs(e.clientX - startX) > 50) go(e.clientX < startX ? 1 : -1)
        startX = null
      }
      const onCancel = () => { startX = null }
      vp.addEventListener('pointerdown', onDown)
      vp.addEventListener('pointerup', onUp)
      vp.addEventListener('pointercancel', onCancel)

      const ro = new ResizeObserver(layout)
      ro.observe(vp)
      layout()

      ScrollTrigger.create({
        trigger: vp,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => { held.offscreen = !self.isActive; schedule() },
      })

      if (!still) {
        gsap.from('.pg-head > *', {y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out', scrollTrigger: {trigger: '.pg-head', start: 'top 85%', once: true}})
        const front = cards.slice(0, s.visible).map((c) => c.firstElementChild)
        gsap.from(front, {y: 70, scale: 0.94, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: {trigger: vp, start: 'top 88%', once: true}})
      }

      return () => {
        ro.disconnect()
        vp.removeEventListener('pointerenter', onEnter)
        vp.removeEventListener('pointerleave', onLeave)
        vp.removeEventListener('focusin', onFocusIn)
        vp.removeEventListener('focusout', onFocusOut)
        vp.removeEventListener('pointerdown', onDown)
        vp.removeEventListener('pointerup', onUp)
        vp.removeEventListener('pointercancel', onCancel)
      }
    }, root)

    return () => ctx.revert()
  }, [])

  useEffect(() => slider.current.hold(group !== null), [group])

  return (
    <section ref={root} id='products' aria-labelledby='pg-title' className='overflow-hidden border-y border-line bg-surface py-20 text-ink md:py-28'>
      <div className='mx-auto grid max-w-360 gap-10 px-4 md:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2.2fr)] lg:items-center lg:gap-14'>
        <div className='pg-head'>
          <p className={`font-bold text-muted uppercase ${isBangla ? 'text-body' : 'text-small tracking-[0.25em]'}`}>/// {t('Product groups')}</p>
          <h2 id='pg-title' className='mt-3 font-display text-h2 leading-tight font-bold'>
            {t('Everything your machines need, in one catalogue.')}
          </h2>
          <p className='mt-4 max-w-110 text-subtitle font-semibold text-muted'>
            {t('Browse our genuine parts by group. Log in to see part numbers, stock and your own price.')}
          </p>

          <div className='mt-8 hidden items-center gap-3 lg:flex'>
            <SlideButton label={t('Previous group')} onClick={() => slider.current.go(-1)} flip />
            <SlideButton label={t('Next group')} onClick={() => slider.current.go(1)} />
            <span className='ml-2 font-display text-[18px] font-bold tabular-nums'>
              {String(current + 1).padStart(2, '0')}
              <span className='text-muted'> / {String(PRODUCT_GROUPS.length).padStart(2, '0')}</span>
            </span>
          </div>
        </div>

        <div>
          <div ref={viewport} className='-my-6 cursor-grab touch-pan-y overflow-x-clip py-6 select-none active:cursor-grabbing'>
            <ul className='grid'>
              {PRODUCT_GROUPS.map((g) => (
                <li key={g.key} className='pg-card [grid-area:1/1] will-change-transform'>
                  <article className='group flex h-full flex-col overflow-hidden rounded-card border border-line bg-canvas transition-[translate,box-shadow] duration-500 ease-heavy hover:-translate-y-1.5 hover:shadow-card'>
                    <div className='relative grid aspect-4/3 place-items-center overflow-hidden bg-brand-black'>
                      {g.image ? (
                        <img src={g.image} alt='' draggable={false} className='size-full object-cover transition-transform duration-700 ease-heavy group-hover:scale-105' />
                      ) : (
                        <>
                          <span aria-hidden='true' className='absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgba(255,193,7,.07)_14px_16px)]' />
                          <ProductGroupIcon name={g.key} className='relative size-24 text-brand-yellow transition-transform duration-700 ease-heavy group-hover:scale-110 md:size-28' />
                        </>
                      )}
                    </div>
                    <div className='flex flex-1 flex-col p-5 md:p-6'>
                      <h3 className='font-display text-[20px] leading-tight font-bold'>{t(g.name)}</h3>
                      <p className='mt-2 mb-5 text-body text-muted'>{t(g.text)}</p>
                      <button
                        onClick={() => setGroup(g.name)}
                        className='mt-auto inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-yellow px-5 text-[15px] font-bold text-brand-black transition-[translate,box-shadow] duration-300 ease-heavy hover:-translate-y-0.5 hover:shadow-card'
                      >
                        {t('View Details')} <ArrowRight className='size-4 transition-transform duration-300 group-hover:translate-x-1' />
                      </button>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>

          <div className='mt-8 flex items-center justify-end gap-3 lg:hidden'>
            <SlideButton label={t('Previous group')} onClick={() => slider.current.go(-1)} flip />
            <SlideButton label={t('Next group')} onClick={() => slider.current.go(1)} />
          </div>
        </div>
      </div>

      {group && <LoginModal group={group} onClose={() => setGroup(null)} />}
    </section>
  )
}

const SlideButton = ({label, onClick, flip}: {label: string; onClick: () => void; flip?: boolean}) => (
  <button
    onClick={onClick}
    aria-label={label}
    className='grid size-12 cursor-pointer place-items-center rounded-full border-2 border-brand-black text-ink transition-colors duration-300 hover:border-brand-yellow hover:bg-brand-yellow'
  >
    <ArrowRight className={`size-5 ${flip ? 'rotate-180' : ''}`} />
  </button>
)

export default ProductGroups

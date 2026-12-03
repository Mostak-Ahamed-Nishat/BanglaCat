import {useEffect, useLayoutEffect, useRef, useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {LINKS} from '../constants/links'
import {PRODUCT_TYPES, type ProductType} from '../data/productTypes'
import {PhoneIcon, WhatsAppIcon} from './icons'

gsap.registerPlugin(ScrollTrigger)

// Everything BanglaCat does, each with a way to reach the right person. Desktop: big list on the
// left, a panel on the right, as tall as the list, that swaps photo and facts on hover. Phones: the same panel
// opens under the tapped row. Each row has its own anchor (#cg, #olympian, ...).
const Divisions = () => {
  const {t, isBangla} = useLang()
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  // Follow the hash, so a hero circle opens its own division.
  useEffect(() => {
    const fromHash = () => {
      const i = PRODUCT_TYPES.findIndex((d) => `#${d.key}` === window.location.hash)
      if (i >= 0) setActive(i)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.d-head', {y: 30, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'expo.out', scrollTrigger: {trigger: '.d-head', start: 'top 88%', once: true}})
      gsap.from('.d-row', {y: 40, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out', scrollTrigger: {trigger: '.d-list', start: 'top 80%', once: true}})
      gsap.from('.d-aside', {y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: {trigger: '.d-list', start: 'top 80%', once: true}})
    }, root)
    return () => ctx.revert()
  }, [])

  // Text in the panel rises in again whenever the division changes.
  useEffect(() => {
    if (reducedMotion() || !root.current) return
    gsap.fromTo(root.current.querySelectorAll('.d-info > *'), {y: 14, opacity: 0}, {y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', overwrite: true})
  }, [active])

  const whatsapp = (d: ProductType) => `${LINKS.whatsapp}?text=${encodeURIComponent(`${t('Hi BanglaCat, I would like to talk to an expert about')} ${t(d.label)}.`)}`

  const info = (d: ProductType) => (
    <div className='d-info'>
      <p className='text-subtitle font-semibold text-white/85'>{t(d.summary)}</p>
      {d.facts && (
        <ul className='mt-4 flex flex-wrap gap-2'>
          {d.facts.map((f) => (
            <li key={f} className='rounded-md border border-brand-yellow/30 bg-brand-yellow/10 px-3 py-1.5 text-body font-semibold text-brand-yellow'>
              {t(f)}
            </li>
          ))}
        </ul>
      )}
      <div className='mt-6 flex flex-wrap gap-3'>
        <a
          href={whatsapp(d)}
          target='_blank'
          rel='noopener'
          className='inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-yellow px-5 text-[15px] font-bold text-brand-black transition-[translate,box-shadow] duration-300 ease-heavy hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(250,182,0,.35)]'
        >
          <WhatsAppIcon className='size-5 shrink-0' />
          {t('Talk to an expert')}
        </a>
        <a href={LINKS.hotline} className='inline-flex min-h-12 items-center gap-2 rounded-md border border-white/25 px-5 text-[15px] font-bold transition-colors hover:bg-white/10'>
          <PhoneIcon className='size-5 shrink-0 text-brand-yellow' />
          16448
        </a>
      </div>
    </div>
  )

  // Every photo is stacked in place and cross-fades, so switching never waits for a download.
  const photos = (
    <div className='relative h-full min-h-96 overflow-hidden rounded-card bg-white/5'>
      {PRODUCT_TYPES.map((d, i) => (
        <img
          key={d.key}
          src={d.img}
          alt={i === active ? t(d.label) : ''}
          loading='lazy'
          style={{objectPosition: d.pos}}
          className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-700 ease-heavy ${i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
        />
      ))}
      <div className='absolute inset-0 bg-linear-to-t from-black/90 via-black/45 to-transparent' />
      <div className='absolute inset-x-0 bottom-0 p-6 md:p-8'>
        <p className='mb-3 font-display text-[28px] leading-none font-bold text-white uppercase md:text-[34px]'>{t(PRODUCT_TYPES[active].label)}</p>
        {info(PRODUCT_TYPES[active])}
      </div>
    </div>
  )

  return (
    <section ref={root} id='divisions' aria-labelledby='divisions-title' className='bg-brand-black py-20 text-white md:py-28'>
      <div className='mx-auto max-w-360 px-4 md:px-8'>
        <p className={`d-head font-bold text-brand-yellow uppercase ${isBangla ? 'text-body' : 'text-small tracking-[0.25em]'}`}>/// {t('Product types')}</p>
        <h2 id='divisions-title' className='d-head mt-3 max-w-200 font-display text-h2 leading-tight font-bold'>
          {t('Every CAT range you need, from one partner.')}
        </h2>
        <p className='d-head mt-4 max-w-150 text-subtitle font-semibold text-white/70'>
          {t('Filters and spark plugs, CG, MCF items, Olympian and current promotions. Pick a type and talk to the right expert.')}
        </p>

        <div className='mt-12 grid gap-12 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16'>
          <ul className='d-list border-t border-white/10'>
            {PRODUCT_TYPES.map((d, i) => {
              const on = i === active
              return (
                <li key={d.key} id={d.key} className='d-row scroll-mt-24 border-b border-white/10'>
                  <button
                    type='button'
                    onClick={() => setActive(i)}
                    onMouseEnter={() => matchMedia('(hover: hover)').matches && setActive(i)}
                    aria-expanded={on}
                    aria-controls={`division-${d.key}`}
                    className='group flex w-full cursor-pointer items-center gap-4 py-4 text-left md:py-5'
                  >
                    <span className={`w-8 font-display text-[15px] font-bold transition-colors ${on ? 'text-brand-yellow' : 'text-white/40'}`}>{String(i + 1).padStart(2, '0')}</span>
                    <span
                      className={`flex-1 font-display text-[28px] leading-none font-bold uppercase transition-[color,translate] duration-500 ease-heavy md:text-[40px] ${
                        on ? 'translate-x-2 text-brand-yellow' : 'text-white/55 group-hover:text-white'
                      }`}
                    >
                      {t(d.label)}
                    </span>
                    <span aria-hidden='true' className={`text-2xl transition-[opacity,translate] duration-500 ease-heavy ${on ? 'translate-x-0 text-brand-yellow opacity-100' : '-translate-x-3 opacity-0'}`}>
                      →
                    </span>
                  </button>

                  {/* Phones: the panel opens under its row. */}
                  <div
                    id={`division-${d.key}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-heavy lg:hidden ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                    {...(!on && ({inert: ''} as object))}
                  >
                    <div className='overflow-hidden'>
                      <div className='pb-6'>
                        <img src={d.img} alt='' loading='lazy' style={{objectPosition: d.pos}} className='aspect-16/10 w-full rounded-card object-cover' />
                        <div className='mt-5'>{info(d)}</div>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <aside className='d-aside hidden lg:block'>
            <div className='h-full'>
              {photos}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Divisions

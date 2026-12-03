import {useLayoutEffect, useRef, useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {useReveal} from '../hooks/useReveal'
import {LINKS} from '../constants/links'
import {COS, OUTLINE, VB, project} from '../data/map/bdOutline'
import {PhoneIcon} from './icons'

gsap.registerPlugin(ScrollTrigger)

// The 8 regional service offices and the corridors they cover (project.md). Coordinates are the
// town each office is named after, close enough for a country-sized map.
const OFFICES = [
  {name: 'Dhaka', area: 'Jatrabari to Tongi, Amin Bazar', at: project(90.43, 23.71)},
  {name: 'Ashulia', area: 'Zirani Bazar, Nobinagar, Aricha Ghat', at: project(90.3, 23.9)},
  {name: 'Bhulta', area: 'Bhairab Bridge to Meghna Bridge', at: project(90.56, 23.81)},
  {name: 'Mawna', area: 'Gazipur Chowrasta to Mymensingh', at: project(90.38, 24.21)},
  {name: 'Mirzapur', area: 'Shafipur, Chandra, Tangail', at: project(90.1, 24.1)},
  {name: 'Sirajgonj', area: 'All of North Bengal', at: project(89.7, 24.45)},
  {name: 'Hobigonj', area: 'All of Sylhet Division', at: project(91.41, 24.38)},
  {name: 'Comilla', area: 'Dhaka-Chattogram highway to Feni', at: project(91.18, 23.46)},
]

// "An engineer is near you": the country outline draws itself on scroll, then the office pins
// drop in and keep pulsing. Hovering an office in the list lifts its pin on the map.
const Coverage = () => {
  const {t, isBangla} = useLang()
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  const [hot, setHot] = useState<number | null>(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({scrollTrigger: {trigger: '.c-map', start: 'top 80%', once: true}})
        .from('.c-fill', {opacity: 0, duration: 0.4})
        .from('.c-outline', {opacity: 0, duration: 0.3}, 0)
        .from('.c-pin', {scale: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.05, ease: 'back.out(2.5)'}, '-=0.1')
      gsap.from('.c-office', {y: 24, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', scrollTrigger: {trigger: '.c-list', start: 'top 85%', once: true}})
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id='coverage' aria-labelledby='coverage-title' className='overflow-hidden bg-canvas py-20 text-ink md:py-28'>
      <div className='mx-auto grid max-w-360 gap-12 px-4 md:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16'>
        <div>
          <p data-reveal className={`font-bold text-muted uppercase ${isBangla ? 'text-body' : 'text-small tracking-[0.25em]'}`}>/// {t('Nationwide coverage')}</p>
          <h2 data-reveal id='coverage-title' className='mt-3 font-display text-h2 leading-tight font-bold'>
            {t('An engineer is near you, wherever you are.')}
          </h2>
          <p data-reveal className='mt-4 max-w-130 text-subtitle font-semibold text-muted'>
            {t('8 service offices along the highways that keep Bangladesh moving, with on-site support 24/7.')}
          </p>

          <ul className='c-list mt-10 grid gap-x-8 sm:grid-cols-2'>
            {OFFICES.map((o, i) => (
              <li
                key={o.name}
                onMouseEnter={() => setHot(i)}
                onMouseLeave={() => setHot(null)}
                className='c-office flex gap-3 border-b border-line py-3.5'
              >
                <span className={`mt-1.5 size-2.5 shrink-0 rotate-45 transition-colors ${hot === i ? 'bg-brand-yellow' : 'bg-brand-black'}`} />
                <div>
                  <p className='font-display text-[19px] leading-tight font-bold'>{t(o.name)}</p>
                  <p className='text-body text-muted'>{t(o.area)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div data-reveal className='mt-8 flex flex-wrap gap-3'>
            <a
              href={LINKS.hotline}
              className='inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-black px-6 text-[15px] font-bold text-brand-yellow transition-[translate,box-shadow] duration-300 ease-heavy hover:-translate-y-0.5 hover:shadow-card'
            >
              <PhoneIcon className='size-5' />
              {t('Call 16448')}
            </a>
            <a href={LINKS.serviceRequest} target='_blank' rel='noopener' className='inline-flex min-h-12 items-center px-3 text-[15px] font-bold underline decoration-brand-yellow decoration-2 underline-offset-4'>
              {t('Request a service visit')}
            </a>
          </div>
        </div>

        <div className='c-map relative order-first mx-auto w-full max-w-72 lg:order-none lg:max-w-115'>
          <svg viewBox={`0 0 ${VB.w} ${VB.h}`} className='w-full overflow-visible' role='img' aria-label={t('Map of BanglaCat service offices in Bangladesh')}>
            <g transform={`scale(${COS} 1)`}>
              <path className='c-fill' d={OUTLINE} fill='var(--bcat-yellow)' fillOpacity='0.12' />
              <path className='c-outline' d={OUTLINE} fill='none' stroke='var(--bcat-ink)' strokeWidth='1.6' vectorEffect='non-scaling-stroke' />
            </g>
            {OFFICES.map((o, i) => {
              const [x, y] = o.at
              const on = hot === i
              return (
                <g key={o.name} className='c-pin' onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(null)}>
                  <circle cx={x} cy={y} r='9' fill='var(--bcat-yellow)' className='origin-center animate-ping opacity-60 [transform-box:fill-box]' style={{animationDelay: `${i * 0.25}s`, animationDuration: '2.4s'}} />
                  <circle cx={x} cy={y} r={on ? 7 : 4.5} fill='var(--bcat-yellow)' stroke='var(--bcat-black)' strokeWidth='1.6' className='transition-[r] duration-300' />
                  {on && (
                    <text x={x + 11} y={y + 4} className='fill-ink font-display text-[13px] font-bold' paintOrder='stroke' stroke='var(--bcat-bg)' strokeWidth='4'>
                      {t(o.name)}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    </section>
  )
}

export default Coverage

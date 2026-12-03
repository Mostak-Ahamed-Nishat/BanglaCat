import {useLayoutEffect, useRef, useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {LINKS} from '../constants/links'
import {PhoneIcon} from './icons'

gsap.registerPlugin(ScrollTrigger)

const IMG = '/images/promise/collage.jpg'

// Each promise is pinned to the part of the collage it stands for (x/y in % of the image):
// the hard hat, the face, the engine, the crossed arms. Facts are from project.md.
const PROMISES = [
  {at: [44, 12], title: 'Safety first, on every site', body: 'A Zero RIF safety record: no recordable injuries on our jobs.'},
  {
    at: [64, 27],
    title: 'Service Caterpillar ranks among the best',
    body: "Strong Silver in Caterpillar's worldwide Service Excellence Program, the highest recognition in Asia Pacific.",
  },
  {
    at: [33, 89],
    title: 'The right part, first time',
    body: 'Our parts team checks the specification and CAT-certified staff confirm the fit. Every genuine part carries a 1-year warranty.',
  },
  {
    at: [72, 90],
    title: 'A workshop Caterpillar certified',
    body: 'Our Ashulia workshop is a Caterpillar Certified Contamination Control Facility, where components are rebuilt to Caterpillar standards.',
  },
]

// The collage is half machine, half person. On scroll its two halves slide in from opposite ends
// and lock together along a yellow seam; then the promises appear, each pinned to its part.
const OurPromise = () => {
  const {t, isBangla} = useLang()
  const root = useRef<HTMLElement>(null)
  const [hot, setHot] = useState<number | null>(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({scrollTrigger: {trigger: '.pr-art', start: 'top 85%', end: 'center 55%', scrub: 0.8}})
        .from('.pr-left', {yPercent: -14, opacity: 0, ease: 'power2.out'}, 0)
        .from('.pr-right', {yPercent: 14, opacity: 0, ease: 'power2.out'}, 0)
        .from('.pr-seam', {scaleY: 0, ease: 'power2.inOut'}, 0.2)
      gsap.from('.pr-dot', {scale: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(2.5)', scrollTrigger: {trigger: '.pr-art', start: 'center 65%', once: true}})
      gsap.from('.pr-text > *', {y: 32, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: {trigger: '.pr-text', start: 'top 80%', once: true}})
    }, root)
    return () => ctx.revert()
  }, [])

  const num = (i: number) => (isBangla ? new Intl.NumberFormat('bn-BD').format(i + 1) : i + 1)

  return (
    <section ref={root} aria-labelledby='promise-title' className='overflow-hidden bg-white py-20 text-ink md:py-28'>
      <div className='mx-auto grid max-w-360 gap-12 px-4 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-20'>
        <div className='pr-art relative mx-auto aspect-square w-full max-w-140' aria-hidden='true'>
          <img src={IMG} alt='' loading='lazy' className='pr-left absolute inset-0 size-full mix-blend-multiply [clip-path:inset(0_50%_0_0)]' />
          <img src={IMG} alt='' loading='lazy' className='pr-right absolute inset-0 size-full mix-blend-multiply [clip-path:inset(0_0_0_50%)]' />
          <span className='pr-seam absolute inset-y-[2%] left-1/2 w-1 -translate-x-1/2 bg-brand-yellow' />
          {PROMISES.map((p, i) => (
            <span
              key={p.title}
              style={{left: `${p.at[0]}%`, top: `${p.at[1]}%`}}
              className={`pr-dot absolute grid size-9 -translate-1/2 place-items-center rounded-full border-2 border-brand-black font-display text-[17px] font-bold shadow-card transition-[background-color,scale] duration-300 ${hot === i ? 'scale-125 bg-brand-black text-brand-yellow' : 'bg-brand-yellow text-brand-black'}`}
            >
              {num(i)}
            </span>
          ))}
        </div>

        <div className='pr-text'>
          <p className={`font-bold text-muted uppercase ${isBangla ? 'text-body' : 'text-small tracking-[0.25em]'}`}>/// {t('Why customers trust us')}</p>
          <h2 id='promise-title' className='mt-3 font-display text-h2 leading-tight font-bold'>
            {t('We stand behind every machine we sell.')}
          </h2>
          <p className='mt-4 max-w-140 text-subtitle font-semibold text-muted'>
            {t('Caterpillar builds the machine. Keeping it safe, genuine and running in Bangladesh is on us, and these are the promises we keep.')}
          </p>

          <ol className='mt-8 border-t border-line'>
            {PROMISES.map((p, i) => (
              <li
                key={p.title}
                onMouseEnter={() => setHot(i)}
                onMouseLeave={() => setHot(null)}
                className='flex gap-4 border-b border-line py-4'
              >
                <span className={`grid size-9 shrink-0 place-items-center rounded-full font-display text-[17px] font-bold transition-colors ${hot === i ? 'bg-brand-black text-brand-yellow' : 'bg-brand-yellow text-brand-black'}`}>
                  {num(i)}
                </span>
                <div>
                  <p className='font-display text-[20px] leading-tight font-bold'>{t(p.title)}</p>
                  <p className='mt-1 text-[15px] leading-relaxed text-muted'>{t(p.body)}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className='mt-8 flex flex-wrap gap-3'>
            <a
              href={LINKS.register}
              className='inline-flex min-h-12 items-center rounded-md bg-brand-black px-6 text-[15px] font-bold text-brand-yellow transition-[translate,box-shadow] duration-300 ease-heavy hover:-translate-y-0.5 hover:shadow-card'
            >
              {t('Register Your Company')}
            </a>
            <a href={LINKS.hotline} className='inline-flex min-h-12 items-center gap-2 px-3 text-[15px] font-bold underline decoration-brand-yellow decoration-2 underline-offset-4'>
              <PhoneIcon className='size-5' />
              {t('Call 16448')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurPromise

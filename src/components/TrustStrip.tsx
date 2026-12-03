import {useLayoutEffect, useRef, useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {useReveal} from '../hooks/useReveal'

gsap.registerPlugin(ScrollTrigger)

// Figures and credentials from project.md (company facts). Change them here only with a source.
const STATS = [
  {value: 20, suffix: '+', label: 'Years in Bangladesh'},
  {value: 2200, suffix: '+', label: 'Customers served'},
  {value: 7000, suffix: '+', label: 'CAT machines at work'},
  {value: 4000, suffix: 'MW+', label: 'CAT power installed'},
  {value: 8, suffix: '', label: 'Service offices nationwide'},
]

const CREDENTIALS = [
  'Authorized Caterpillar Dealer',
  'Top 5 CAT EPG Dealer Worldwide',
  'Largest EPG Dealer in Asia Pacific',
  'Zero RIF Safety Record',
  '1-Year Warranty on Genuine Parts',
  '24/7 Support',
]

// Straight after the hero: a tilted yellow band of credentials running like a ticker, then the
// numbers counting up once when they scroll into view.
const TrustStrip = () => {
  const {t, lang, isBangla} = useLang()
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  const [progress, setProgress] = useState(0)
  const fmt = new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-US')

  useLayoutEffect(() => {
    if (reducedMotion()) {
      setProgress(1)
      return
    }
    const ctx = gsap.context(() => {
      const counter = {p: 0}
      gsap.to(counter, {
        p: 1,
        duration: 1.8,
        ease: 'power3.out',
        onUpdate: () => setProgress(counter.p),
        scrollTrigger: {trigger: '.t-stats', start: 'top 85%', once: true},
      })
      gsap.from('.t-stat', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {trigger: '.t-stats', start: 'top 85%', once: true},
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // One run of the ticker. It is rendered twice so sliding by half its width loops seamlessly.
  const run = (hidden: boolean) => (
    <ul className='flex shrink-0 items-center' aria-hidden={hidden || undefined}>
      {CREDENTIALS.map((c) => (
        <li key={c} className={`flex items-center gap-6 pr-6 font-display text-[18px] font-bold whitespace-nowrap uppercase md:text-[22px] ${isBangla ? '' : 'tracking-[0.06em]'}`}>
          {t(c)}
          <span aria-hidden='true' className='size-2.5 rotate-45 bg-brand-black' />
        </li>
      ))}
    </ul>
  )

  return (
    <section ref={root} aria-labelledby='trust-title' className='relative overflow-hidden bg-brand-black pt-6 pb-20 text-white md:pt-8 md:pb-28'>
      <div className='-mx-8 -rotate-2 border-y-4 border-brand-black bg-brand-yellow py-3 text-brand-black md:py-4'>
        <div className='group flex w-max animate-marquee hover:[animation-play-state:paused]'>
          {run(false)}
          {run(true)}
        </div>
      </div>

      <div className='mx-auto max-w-360 px-4 pt-16 md:px-8 md:pt-24'>
        {/* Letter spacing splits Bangla conjuncts, so it is English only. */}
        <p data-reveal className={`font-bold text-brand-yellow uppercase ${isBangla ? 'text-body' : 'text-small tracking-[0.25em]'}`}>/// {t('Why Bangladesh trusts BanglaCat')}</p>
        <h2 data-reveal id='trust-title' className='mt-3 max-w-180 font-display text-h2 leading-tight font-bold text-white'>
          {t('Two decades of keeping Bangladesh running.')}
        </h2>

        <dl className='t-stats mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 md:mt-16'>
          {STATS.map((s, i) => (
            <div key={s.label} className={`t-stat flex flex-col-reverse border-l-2 border-brand-yellow/40 pl-4 md:pl-5 ${i === STATS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
              <dt className='mt-3 text-body font-semibold text-white/70 md:text-subtitle'>{t(s.label)}</dt>
              <dd className='font-display text-[clamp(40px,4.2vw,60px)] leading-none font-bold text-brand-yellow tabular-nums'>
                {fmt.format(Math.round(s.value * progress))}
                <span className='ml-0.5 text-[0.55em] text-white'>{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default TrustStrip

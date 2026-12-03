import {useLayoutEffect, useEffect, useRef, useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {useReveal} from '../hooks/useReveal'
import {LINKS} from '../constants/links'
import {LockIcon, PartImageIcon, SearchIcon} from './icons'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {title: 'Register your company', text: 'Your company name, email and phone. That is all we need.'},
  {title: 'We verify you', text: 'Our sales team verifies your company, usually within one working day.'},
  {title: 'See your own price', text: 'Prices set for your company, with full part details and stock.'},
  {title: 'Order and track', text: 'Order online and see every order with its status in your account.'},
]

// Demo-only searches. Part numbers masked with ** — not real catalogue numbers.
const SEARCHES = [
  {
    query: 'Bucket Tooth',
    results: [
      {no: '1U-33**', name: 'Bucket Tooth Tip'},
      {no: '4T-57**', name: 'Tooth Pin & Retainer'},
      {no: '6Y-25**', name: 'Side Cutter Edge'},
    ],
  },
  {
    query: 'Fuel Filter',
    results: [
      {no: '1R-07**', name: 'Fuel Filter'},
      {no: '1R-17**', name: 'Fuel Water Separator'},
      {no: '9N-39**', name: 'Primary Fuel Filter'},
    ],
  },
  {
    query: 'Hydraulic Pump',
    results: [
      {no: '2W-15**', name: 'Hydraulic Pump Gp'},
      {no: '3G-80**', name: 'Pump Seal Kit'},
      {no: '7K-12**', name: 'Hydraulic Gear Pump'},
    ],
  },
  {
    query: 'Engine Oil Filter',
    results: [
      {no: '1R-07**', name: 'Engine Oil Filter'},
      {no: '4N-91**', name: 'Oil Filter Gp'},
      {no: '1R-16**', name: 'Lube Filter Element'},
    ],
  },
]

const VerifiedAccount = () => {
  const {t, isBangla} = useLang()
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  // displayText is what appears in the search box — updated character-by-character
  // by the GSAP loop so React never races with the animation.
  const [displayText, setDisplayText] = useState('')
  const [searchIdx, setSearchIdx]     = useState(0)
  const [rowsReady, setRowsReady]     = useState(false)   // true once results are mounted

  const search = SEARCHES[searchIdx]

  // ── After React commits new results (new searchIdx), animate the rows in ──────
  // Using rowsReady as the signal keeps this effect tied to actual DOM readiness,
  // not the idx number, which avoids the React/GSAP sync race.
  useEffect(() => {
    if (!rowsReady) return
    setRowsReady(false)

    // Elements are now in the DOM — safe to query by class.
    const rows = gsap.utils.toArray<HTMLElement>('.v-row')
    const lock = document.querySelector<HTMLElement>('.v-lock')
    if (!rows.length) return

    gsap.fromTo(rows,
      {y: 16, opacity: 0},
      {y: 0, opacity: 1, duration: 0.32, stagger: 0.07, ease: 'power3.out'},
    )
    if (lock) {
      gsap.fromTo(lock,
        {scale: 0.85, opacity: 0},
        {scale: 1, opacity: 1, duration: 0.38, ease: 'back.out(1.6)', delay: 0.18},
      )
    }
  }, [rowsReady])

  // ── Scroll-trigger + typing/erase loop (runs once) ───────────────────────────
  useLayoutEffect(() => {
    if (reducedMotion()) {
      setDisplayText(SEARCHES[0].query)
      setRowsReady(true)
      return
    }

    const ctx = gsap.context(() => {
      // Steps progress line.
      gsap.fromTo('.v-fill', {scaleY: 0}, {
        scaleY: 1, ease: 'none',
        scrollTrigger: {trigger: '.v-steps', start: 'top 70%', end: 'bottom 55%', scrub: true},
      })
      gsap.utils.toArray<HTMLElement>('.v-step').forEach((el) =>
        ScrollTrigger.create({trigger: el, start: 'top 62%', toggleClass: {targets: el, className: 'is-on'}}),
      )

      let entered  = false
      let cardShown = false
      let idx      = -1
      let timer: ReturnType<typeof setTimeout> | undefined
      // Mutable text ref used by the GSAP onUpdate so we never read stale closure state.
      const state  = {text: ''}

      const erase = (currentText: string, onDone: () => void) => {
        const obj = {len: currentText.length}
        gsap.to(obj, {
          len: 0,
          duration: currentText.length * 0.04,   // ~40ms per char erase
          ease: 'none',
          onUpdate() {
            const s = currentText.slice(0, Math.round(obj.len))
            state.text = s
            setDisplayText(s)
          },
          onComplete: onDone,
        })
      }

      const typeIn = (text: string, onDone: () => void) => {
        const obj = {len: 0}
        gsap.to(obj, {
          len: text.length,
          duration: text.length * 0.07,           // ~70ms per char type
          ease: 'none',
          onUpdate() {
            const s = text.slice(0, Math.round(obj.len))
            state.text = s
            setDisplayText(s)
          },
          onComplete: onDone,
        })
      }

      const runCycle = () => {
        if (!entered) return
        gsap.killTweensOf({})   // kill any stray tweens on plain objects

        idx = (idx + 1) % SEARCHES.length
        const nextQuery = t(SEARCHES[idx].query)

        const doTypeAndShow = () => {
          // Switch the results list to the new search BEFORE typing starts,
          // so it's mounted and hidden (opacity 0 via v-row) while the query types.
          setSearchIdx(idx)
          // Give React one frame to commit, then flag rows as ready for animation.
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setRowsReady(true)   // triggers the useEffect above
              // Then type the new query in parallel with the row animation.
              typeIn(nextQuery, () => {
                timer = setTimeout(runCycle, 1800)
              })
            })
          })
        }

        if (!cardShown) {
          // First entry: slide card in, then start.
          cardShown = true
          gsap.from('.v-demo', {
            y: 60, opacity: 0, duration: 0.6, ease: 'expo.out',
            onComplete: doTypeAndShow,
          })
        } else {
          // Subsequent: erase current query, then type next.
          erase(state.text, () => {
            // Brief pause between erase and new type.
            timer = setTimeout(doTypeAndShow, 200)
          })
        }
      }

      ScrollTrigger.create({
        trigger: '.v-demo',
        start: 'top 75%',
        end: 'bottom 25%',
        onEnter:     () => { entered = true;  runCycle() },
        onEnterBack: () => { entered = true;  runCycle() },
        onLeave:     () => { entered = false; clearTimeout(timer) },
        onLeaveBack: () => {
          entered = false
          cardShown = false
          clearTimeout(timer)
          gsap.killTweensOf({})
          state.text = ''
          setDisplayText('')
          setRowsReady(false)
        },
      })

      return () => clearTimeout(timer)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} aria-labelledby='verified-title' className='bg-canvas py-20 text-ink md:py-28'>
      <div className='mx-auto grid max-w-360 gap-14 px-4 md:px-8 lg:grid-cols-2 lg:items-center lg:gap-20'>

        {/* ── Left: steps ──────────────────────────────────────────────────── */}
        <div>
          <p data-reveal className={`font-bold text-muted uppercase ${isBangla ? 'text-body' : 'text-small tracking-[0.25em]'}`}>
            /// {t('Verified Account')}
          </p>
          <h2 data-reveal id='verified-title' className='mt-3 font-display text-h2 leading-tight font-bold'>
            {t('Your own price is one approval away.')}
          </h2>
          <p data-reveal className='mt-4 max-w-120 text-subtitle font-semibold text-muted'>
            {t('Register your company once. After approval you see your prices, check stock and order genuine CAT parts online.')}
          </p>

          <ol className='v-steps relative mt-10'>
            <span aria-hidden='true' className='absolute top-5 bottom-5 left-5 w-0.5 -translate-x-1/2 bg-line' />
            <span aria-hidden='true' className='v-fill absolute top-5 bottom-5 left-5 w-0.5 origin-top -translate-x-1/2 bg-brand-yellow' />
            {STEPS.map((s, i) => (
              <li key={s.title} data-reveal className='v-step group relative flex gap-5 pb-8 last:pb-0'>
                <span className='relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 border-line bg-surface font-display text-[18px] font-bold text-muted transition-colors duration-500 group-[.is-on]:border-brand-yellow group-[.is-on]:bg-brand-yellow group-[.is-on]:text-brand-black'>
                  {i + 1}
                </span>
                <div className='pt-1.5'>
                  <h3 className='font-display text-[22px] leading-tight font-bold'>{t(s.title)}</h3>
                  <p className='mt-1 text-body text-muted md:text-[15px]'>{t(s.text)}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal className='mt-10 flex flex-wrap items-center gap-3'>
            <a
              href={LINKS.register}
              className='inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-black px-6 text-[15px] font-bold text-brand-yellow transition-[translate,box-shadow] duration-300 ease-heavy hover:-translate-y-0.5 hover:shadow-card'
            >
              {t('Register Your Company')} <span aria-hidden='true'>→</span>
            </a>
            <a href={LINKS.login} className='inline-flex min-h-12 items-center px-3 text-[15px] font-bold underline decoration-brand-yellow decoration-2 underline-offset-4'>
              {t('Already registered? Log in')}
            </a>
          </div>
        </div>

        {/* ── Right: demo search card ───────────────────────────────────────── */}
        <div aria-hidden='true' className='v-demo relative rounded-card bg-brand-black p-5 pb-28 text-white shadow-[0_30px_80px_rgba(12,9,5,.35)] md:p-8 md:pb-32'>

          {/* Search box */}
          <div className='flex items-center gap-3 rounded-lg border border-brand-yellow/70 bg-white/6 px-4 py-3'>
            <SearchIcon className='size-5 shrink-0 text-brand-yellow' />
            <span className='text-[15px] font-medium'>
              {displayText}
              <span className='ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-brand-yellow' />
            </span>
          </div>

          {/* Results */}
          <p className='mt-5 text-small font-semibold tracking-wider text-white/50 uppercase'>{t('Results')}</p>
          <ul className='mt-2 divide-y divide-white/10'>
            {search.results.map((r, ri) => (
              <li key={`${searchIdx}-${ri}`} className='v-row flex items-center gap-4 py-4'>
                <span className='grid size-11 shrink-0 place-items-center rounded-md bg-white/8 text-white/40'>
                  <PartImageIcon name={r.name} className='size-5.5' />
                </span>
                <div className='min-w-0 flex-1'>
                  <p className='truncate font-semibold'>{t(r.name)}</p>
                  <p className='text-small text-white/50'>{r.no}</p>
                </div>
                <span className='font-display text-[20px] font-bold text-white/80 blur-[6px] select-none'>৳ 88,888</span>
              </li>
            ))}
          </ul>

          {/* Locked price overlay */}
          <div className='v-lock absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-lg bg-brand-yellow p-4 text-brand-black shadow-[0_16px_40px_rgba(0,0,0,.45)] md:inset-x-8 md:bottom-8'>
            <span className='grid size-11 shrink-0 place-items-center rounded-full bg-brand-black text-brand-yellow'>
              <LockIcon className='size-5' />
            </span>
            <div>
              <p className='font-display text-[18px] leading-tight font-bold'>{t('Your price is waiting')}</p>
              <p className='text-small font-semibold text-brand-black/70'>{t('Log in with a verified account to see it.')}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default VerifiedAccount

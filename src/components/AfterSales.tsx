import {useLayoutEffect, useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {LINKS} from '../constants/links'

gsap.registerPlugin(ScrollTrigger)

const ART = '/images/service/machine-handshake-v3.png'

const AfterSales = () => {
  const {t, isBangla} = useLang()
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top 82%',
          end: 'center 48%',
          scrub: 0.7,
        },
      })

      timeline
        .from('.as-bucket', {xPercent: -44, duration: 1.1, ease: 'power2.inOut'}, 0)
        .from('.as-hand', {xPercent: 44, duration: 1.1, ease: 'power2.inOut'}, 0)
        .to('.as-impact', {x: -6, duration: 0.04, repeat: 5, yoyo: true, ease: 'none'})
        .from('.as-dust', {scale: 0.2, opacity: 0, duration: 0.22, ease: 'power2.out'}, '<')
        .from('.as-copy > *', {y: 30, opacity: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out'}, '-=0.02')
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} aria-labelledby='after-sales-title' className='relative overflow-hidden bg-[#e9e5dc] py-6 text-brand-black md:py-8'>
      <span aria-hidden='true' className='absolute inset-x-0 top-0 h-px bg-brand-yellow' />
      <div className='mx-auto max-w-360 px-4 md:px-8'>
        <div className='as-impact relative left-1/2 h-[clamp(220px,28vw,420px)] w-screen -translate-x-1/2' aria-hidden='true'>
          <img src={ART} alt='' loading='lazy' className='as-bucket absolute inset-0 size-full object-cover [clip-path:inset(0_50%_0_0)]' />
          <img src={ART} alt='' loading='lazy' className='as-hand absolute inset-0 size-full object-cover [clip-path:inset(0_0_0_50%)]' />
          <span className='as-dust absolute top-1/2 left-1/2 size-20 -translate-1/2 rounded-full bg-brand-yellow/20 blur-2xl md:size-32' />
        </div>

        <div className='as-copy relative z-10 mx-auto -mt-1 max-w-230 text-center md:-mt-3'>
          <p className={`mt-3 font-bold text-[#7b5900] uppercase md:mt-5 ${isBangla ? 'text-body' : 'text-small tracking-[0.25em]'}`}>
            /// {t('Support after the sale')}
          </p>
          <h2 id='after-sales-title' className='mt-2 font-display text-h2 leading-[1.02] font-bold'>
            {t('The handover is only the beginning.')}
          </h2>
          <p className='mx-auto mt-3 max-w-190 text-subtitle font-semibold text-brand-black/65'>
            {t('Genuine CAT parts and certified engineers, backed by 24/7 support from 8 offices. For over 20 years we have stayed by our customers long after delivery.')}
          </p>
          <div className='mt-4 flex flex-wrap justify-center gap-3'>
            <a href={LINKS.parts} className='inline-flex min-h-12 items-center rounded-md bg-brand-yellow px-6 text-[15px] font-bold text-brand-black transition-transform duration-300 ease-heavy hover:-translate-y-0.5'>
              {t('Find genuine parts')}
            </a>
            <a href={LINKS.serviceRequest} target='_blank' rel='noopener' className='inline-flex min-h-12 items-center rounded-md border border-brand-black/30 px-6 text-[15px] font-bold transition-colors hover:bg-brand-black hover:text-brand-yellow'>
              {t('Request expert service')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AfterSales

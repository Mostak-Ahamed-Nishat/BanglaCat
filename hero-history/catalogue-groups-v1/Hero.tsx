import {useLayoutEffect, useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {Sky} from './hero/Backdrop'
import {WhatsAppIcon} from './icons'
import {LINKS} from '../constants/links'

gsap.registerPlugin(ScrollTrigger)

// Layers, back to front: sky, giant word, machine, foreground (card, dealer line). Scroll moves each layer at its own speed (the parallax); a mouse adds a small
// sideways drift. Scroll tweens drive the [data-layer] wrappers, intro and mouse drive the inner
// .h-* elements, so the three never fight over the same transform.
const Hero = () => {
  const {t, isBangla} = useLang()
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const el = root.current!
    const ctx = gsap.context(() => {
      gsap
        .timeline({defaults: {ease: 'none'}, scrollTrigger: {trigger: el, start: 'top top', end: 'bottom top', scrub: true}})
        .to('[data-layer=sky]', {yPercent: 30}, 0)
        .to('[data-layer=word]', {yPercent: 38, scale: 1.12, opacity: 0.25}, 0)
        .to('[data-layer=vehicle]', {yPercent: 10, scale: 1.10}, 0)
        .to('[data-layer=glow]', {yPercent: -18, opacity: 0.15}, 0)
        .to('[data-layer=fg]', {yPercent: -22}, 0)

      gsap
        .timeline({defaults: {ease: 'expo.out'}})
        .from('.h-word', {yPercent: 18, opacity: 0, duration: 1.8})
        .from('.h-vehicle', {y: 50, scale: 1.04, opacity: 0, duration: 1.8}, 0.25)
        .from('.h-card', {y: 40, opacity: 0, duration: 1.1}, 0.7)
    }, el)

    // Mouse drift only where there is a mouse; touch keeps the scroll parallax.
    let off = () => {}
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const drift = [
        {to: gsap.quickTo(el.querySelector('.h-word'), 'x', {duration: 1.4, ease: 'power3.out'}), amt: -30},
        {to: gsap.quickTo(el.querySelector('.h-vehicle'), 'x', {duration: 1.4, ease: 'power3.out'}), amt: 18},
      ]
      const move = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5
        drift.forEach((d) => d.to(nx * d.amt))
      }
      el.addEventListener('pointermove', move)
      off = () => el.removeEventListener('pointermove', move)
    }

    return () => {
      off()
      ctx.revert()
    }
  }, [])

  return (
    // Phone and tablet: a flowing column (word, machine, card), so the card can never sit on the machine;
    // the hero simply grows past one screen on short phones. lg and up: one fixed screen of layers.
    <section ref={root} className='relative isolate flex flex-col overflow-hidden bg-[#05070d] text-white lg:block lg:h-svh lg:min-h-160'>
      <div data-layer='sky' className='absolute inset-0 -z-50'>
        <Sky />
      </div>
      {/* Giant backdrop word: decoration only, the real h1 is in the card. */}
      <div data-layer='word' aria-hidden='true' className='absolute inset-x-0 top-20 -z-30 flex origin-top justify-center lg:top-[11%]'>
        <span
          className={`h-word block font-display leading-[0.85] font-bold tracking-tight whitespace-nowrap text-transparent ${
            isBangla ? 'text-[min(15vw,240px)]' : 'text-[min(20vw,330px)]'
          }`}
          style={{
            backgroundImage: 'linear-gradient(180deg, rgba(236,231,218,.95) 0%, rgba(236,231,218,.55) 55%, rgba(236,231,218,0) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          {t('BANGLACAT')}
        </span>
      </div>

      {/* Machine centred in front of the word. Phone: in the flow under the word (overlapping its lower half), with the card below it. */}
      <div
        data-layer='vehicle'
        className='relative -z-40 mt-20 aspect-[3/2] w-full lg:absolute lg:inset-0 lg:mt-0 lg:h-full'>
        <div className='h-vehicle absolute -inset-x-[3%] -inset-y-[6%]'>
          <img
            src='/images/hero/catalogue-groups-v1.png'
            sizes='100vw'
            fetchPriority='high'
            alt={isBangla ? 'টেকনিশিয়ান সার্ভিস পিকআপের পাশে ফিল্টার পরীক্ষা করছেন। ট্রেতে ইঞ্জিন অয়েল ও যন্ত্রাংশ, পেছনে এক্সকাভেটর, জেনারেটর ও সাবস্টেশন।' : 'A technician inspects a filter beside engine oil and spare parts on a service pickup. An excavator works near a generator and substation.'}
            draggable={false}
            className='h-full w-full object-cover object-[58%_65%] select-none lg:object-[center_65%]'
          />
        </div>
      </div>

      <div data-layer='glow' aria-hidden='true' className='pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_70%_65%,rgba(255,194,0,0.08),transparent_55%)]' />

      {/* Darkens the ground so the card stays readable over the machine. */}
      <div className='pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[40%] bg-linear-to-t from-black/90 via-black/40 to-transparent' />

      <div
        data-layer='fg'
        className='relative flex flex-col gap-4 px-4 pb-4 md:px-8 md:pb-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 xl:flex-row xl:items-end xl:justify-between xl:gap-6'
      >
        <div className='h-card rounded-card border border-white/10 bg-linear-to-b from-white/12 to-black/40 p-4 backdrop-blur-md sm:p-5 md:max-w-117.5 md:p-7'>
          <p className='mb-3 font-display text-body font-bold tracking-wider text-brand-yellow uppercase'>
            /// {t('Authorized Caterpillar Dealer')}
          </p>
          <h1 className='font-display text-h1 leading-[1.02] font-bold'>{t('Bangladesh Runs On It.')}</h1>
          <p className='mt-3 text-subtitle font-semibold text-white/80'>{t('Machines and power for the work ahead. Genuine parts and expert service for every day after.')}</p>
          <div className='mt-5 flex gap-2 sm:gap-3'>
            <a
              href={LINKS.register}
              className='inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-card bg-brand-yellow px-4 text-body font-bold text-brand-black sm:px-5 transition-transform duration-300 ease-heavy hover:-translate-y-0.5 md:px-6'
            >
              {t('Register Your Company')}
              <span aria-hidden='true' className='hidden sm:inline'>→</span>
            </a>
            {/* Icon-only on phones so both actions fit one row. */}
            <a
              href={LINKS.whatsapp}
              target='_blank'
              rel='noopener'
              aria-label={t('WhatsApp')}
              title={t('WhatsApp')}
              className='inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-card border border-white/25 text-body font-bold hover:bg-white/10 md:px-6'
            >
              <WhatsAppIcon className='size-5 shrink-0' />
              <span className='hidden md:inline'>{t('WhatsApp')}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero

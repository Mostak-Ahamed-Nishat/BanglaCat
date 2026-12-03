import {useEffect, useState} from 'react'
import {LINKS} from '../constants/links'
import {PhoneIcon} from './icons'

const ArrowUp = () => (
  <svg viewBox='0 0 24 24' className='size-4' fill='none' stroke='currentColor' strokeWidth={2.5}
    strokeLinecap='round' strokeLinejoin='round' aria-hidden>
    <path d='M12 19V5' />
    <path d='M5 12l7-7 7 7' />
  </svg>
)

const FloatingButtons = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => window.scrollTo({top: 0, behavior: 'smooth'})

  return (
    <div
      className={`fixed right-5 bottom-6 z-50 flex flex-col items-center gap-3 transition-[opacity,translate] duration-500 md:right-7 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
      }`}
    >
      {/* Scroll to top — black bg, yellow arrow, gentle bounce */}
      <button
        onClick={scrollTop}
        aria-label='Scroll to top'
        className='grid size-10 place-items-center rounded-full bg-brand-black text-brand-yellow shadow-[0_4px_16px_rgba(0,0,0,.35)] animate-[top-bounce_2s_ease-in-out_infinite] cursor-pointer'
      >
        <ArrowUp />
      </button>

      {/* Call button — slightly smaller, spreading ring + blink */}
      <a
        href={LINKS.hotline}
        aria-label='Call BanglaCat hotline 16448'
        className='relative grid size-12 place-items-center rounded-full bg-brand-yellow text-brand-black shadow-[0_6px_24px_rgba(255,193,7,.45)]'
      >
        <span className='absolute inset-0 rounded-full bg-brand-yellow opacity-70 animate-[call-ring_2s_ease-out_infinite]' />
        <span className='absolute inset-0 rounded-full bg-brand-yellow opacity-50 animate-[call-ring_2s_ease-out_0.6s_infinite]' />
        <span className='relative animate-[call-blink_2s_ease-in-out_infinite]'>
          <PhoneIcon className='size-5' />
        </span>
      </a>
    </div>
  )
}

export default FloatingButtons

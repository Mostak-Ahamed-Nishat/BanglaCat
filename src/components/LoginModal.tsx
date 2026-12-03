import {useEffect, useLayoutEffect, useRef} from 'react'
import {createPortal} from 'react-dom'
import gsap from 'gsap'
import {useLang} from '../hooks/useLang'
import {lockScroll, reducedMotion} from '../hooks/useSmoothScroll'
import {LINKS} from '../constants/links'
import {CloseIcon, LockIcon, PhoneIcon} from './icons'

type Props = {group: string; onClose: () => void}

// "View Details" gate: details, part numbers and prices are for verified accounts, so the click
// turns into a login, a registration or a call.
const LoginModal = ({group, onClose}: Props) => {
  const {t} = useLang()
  const backdrop = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const closing = useRef(false)

  const close = () => {
    if (closing.current) return
    closing.current = true
    if (reducedMotion()) return onClose()
    gsap.to(panel.current, {y: 24, opacity: 0, scale: 0.97, duration: 0.25, ease: 'power2.in'})
    gsap.to(backdrop.current, {opacity: 0, duration: 0.25, onComplete: onClose})
  }

  useLayoutEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    lockScroll(true)
    const ctx = gsap.context(() => {
      if (reducedMotion()) return
      gsap.from(backdrop.current, {opacity: 0, duration: 0.25})
      gsap.from(panel.current, {y: 40, scale: 0.96, opacity: 0, duration: 0.5, ease: 'expo.out'})
      gsap.from('.lm-item', {y: 14, opacity: 0, duration: 0.45, stagger: 0.06, delay: 0.12, ease: 'power3.out'})
    }, panel)
    return () => {
      ctx.revert()
      lockScroll(false)
      opener?.focus()
    }
  }, [])

  useEffect(() => {
    panel.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close()
      if (e.key !== 'Tab' || !panel.current) return
      const items = panel.current.querySelectorAll<HTMLElement>('a[href], button')
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return createPortal(
    <div className='fixed inset-0 z-100 grid place-items-center p-4'>
      <div ref={backdrop} onClick={close} className='absolute inset-0 bg-brand-black/70 backdrop-blur-sm' />
      <div
        ref={panel}
        role='dialog'
        aria-modal='true'
        aria-labelledby='lm-title'
        className='relative w-full max-w-md rounded-card bg-canvas p-7 text-ink shadow-[0_30px_80px_rgba(0,0,0,.45)] md:p-9'
      >
        <button
          onClick={close}
          aria-label={t('Close')}
          className='absolute top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink'
        >
          <CloseIcon className='size-5' />
        </button>

        <span className='lm-item grid size-14 place-items-center rounded-full bg-brand-yellow text-brand-black'>
          <LockIcon className='size-6' />
        </span>
        <h3 id='lm-title' className='lm-item mt-5 font-display text-h3 leading-tight font-bold'>
          {t('Log in to view details')}
        </h3>
        <p className='lm-item mt-1 text-body font-semibold text-muted'>{t(group)}</p>
        <p className='lm-item mt-3 text-body text-muted'>
          {t('Part numbers, specifications, stock and your own price are shown to verified accounts.')}
        </p>

        <div className='lm-item mt-7 grid gap-3'>
          <a
            href={LINKS.login}
            className='inline-flex min-h-12 items-center justify-center rounded-md bg-brand-yellow px-6 text-[15px] font-bold text-brand-black transition-[translate,box-shadow] duration-300 ease-heavy hover:-translate-y-0.5 hover:shadow-card'
          >
            {t('Login')}
          </a>
          <a
            href={LINKS.register}
            className='inline-flex min-h-12 items-center justify-center rounded-md bg-brand-black px-6 text-[15px] font-bold text-brand-yellow transition-[translate,box-shadow] duration-300 ease-heavy hover:-translate-y-0.5 hover:shadow-card'
          >
            {t('Register Your Company')}
          </a>
        </div>
        <a href={LINKS.hotline} className='lm-item mt-5 flex items-center justify-center gap-2 text-[15px] font-bold underline decoration-brand-yellow decoration-2 underline-offset-4'>
          <PhoneIcon className='size-4' />
          {t('Or call 16448')}
        </a>
      </div>
    </div>,
    document.body,
  )
}

export default LoginModal

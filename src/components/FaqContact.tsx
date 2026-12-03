import {useLayoutEffect, useRef, useState, type FormEvent} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {useReveal} from '../hooks/useReveal'
import {LINKS} from '../constants/links'
import {DIVISIONS} from '../data/divisions'
import {ChevronDown, PhoneIcon, WhatsAppIcon} from './icons'

gsap.registerPlugin(ScrollTrigger)

// Same questions and answers as the store's homepage FAQ (BCC_Frontend HomePage FALLBACK_FAQS),
// so the two sites never disagree. Bangla is the store's own translation.
const FAQS = [
  {
    q: "Why can't I see prices?",
    a: 'Part numbers, prices and stock are shown to registered customers. Register your company, and once we verify it, your account shows your own price on every part.',
  },
  {
    q: 'How long does registration take?',
    a: 'Submit your company name, email and phone. Our sales team verifies the company and sets your discount, usually within one working day. You will get an email when the account is live.',
  },
  {
    q: 'How do I find a part?',
    a: 'Search by CAT part number or description, or browse by item type from this page. If you cannot find it, send us the part number through Contact & Support.',
  },
  {q: 'How can I pay?', a: 'Pay online by card or mobile banking at checkout, or choose cash and settle when you collect the order.'},
  {
    q: 'Where do I see my orders?',
    a: 'Log in and open My Account, then the Orders tab. Every order you have placed is listed there with its current status.',
  },
]

// Last stop before the footer: doubts answered on the left, a short contact form on the right.
// Until leads have a backend, the form hands its fields to WhatsApp as a ready-written message.
const FaqContact = () => {
  const {t, isBangla} = useLang()
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  const [open, setOpen] = useState<number | null>(0)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.f-q', {y: 24, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out', scrollTrigger: {trigger: '.f-list', start: 'top 85%', once: true}})
      gsap.from('.f-lift', {y: 16, duration: 1.1, ease: 'power2.out', scrollTrigger: {trigger: '.f-lift', start: 'top 98%', once: true}})
    }, root)
    return () => ctx.revert()
  }, [])

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const lines = [
      t('Hi BanglaCat, please contact me.'),
      `${t('Name')}: ${f.get('name')}`,
      f.get('company') && `${t('Company')}: ${f.get('company')}`,
      `${t('Phone')}: ${f.get('phone')}`,
      `${t('I need help with')}: ${f.get('need')}`,
    ].filter(Boolean)
    window.open(`${LINKS.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
  }

  const field = 'mt-1.5 min-h-12 w-full rounded-md border border-white/20 bg-white/6 px-4 text-[15px] text-white outline-none transition-colors placeholder:text-white/40 focus:border-brand-yellow focus:bg-white/10'
  const label = 'text-body font-semibold text-white/80'

  return (
    <section ref={root} id='contact' aria-labelledby='faq-title' className='relative overflow-x-clip bg-brand-black pt-16 pb-10 text-white md:pt-20 md:pb-14'>
      <div className='mx-auto grid max-w-360 gap-8 px-4 md:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12'>
        <div className='f-lift relative self-start lg:col-start-2 lg:row-start-1'>
          <svg aria-hidden='true' viewBox='0 0 500 80' className='pointer-events-none absolute inset-x-0 bottom-full w-full overflow-visible' fill='none'>
            <defs>
              <linearGradient id='contact-machine-fade'>
                <stop offset='.88' stopColor='white' />
                <stop offset='1' stopColor='white' stopOpacity='.45' />
              </linearGradient>
              <mask id='contact-machine-mask'>
                <rect x='0' y='0' width='500' height='462' fill='url(#contact-machine-fade)' />
              </mask>
            </defs>
            <path d='M55 80 254 47 445 80' stroke='#adb2b4' strokeWidth='2' />
            <g transform='translate(242 -114) scale(.55)' mask='url(#contact-machine-mask)'>
              <image href='/images/contact-crane.png' width='500' height='333' />
            </g>
          </svg>
        <div className='relative rounded-card border border-white/15 border-t-4 border-t-brand-yellow bg-[#191c20] p-5 text-white md:p-6'>
          <span aria-hidden='true' className='absolute -top-1 left-[11%] size-2 -translate-x-1/2 rounded-full bg-zinc-700 ring-2 ring-zinc-400' />
          <span aria-hidden='true' className='absolute -top-1 left-[89%] size-2 -translate-x-1/2 rounded-full bg-zinc-700 ring-2 ring-zinc-400' />
          <h2 data-reveal className='font-display text-[32px] leading-tight font-bold md:text-[38px]'>{t('Talk to BanglaCat')}</h2>
          <p data-reveal className='mt-2 text-subtitle font-semibold text-white/70'>{t('Leave your number and the right expert will contact you.')}</p>

          <form onSubmit={send} className='mt-5 grid gap-3'>
            <label className={label}>
              {t('Name')} <span className='text-brand-yellow'>*</span>
              <input name='name' required autoComplete='name' className={field} />
            </label>
            <label className={label}>
              {t('Company')}
              <input name='company' autoComplete='organization' className={field} />
            </label>
            <label className={label}>
              {t('Phone')} <span className='text-brand-yellow'>*</span>
              <input name='phone' type='tel' required autoComplete='tel' inputMode='tel' pattern='[+0-9 \-]{11,16}' placeholder='01XXXXXXXXX' className={field} />
            </label>
            <label className={label}>
              {t('I need help with')}
              <select name='need' className={`${field} appearance-none`} defaultValue={t('Parts')}>
                {DIVISIONS.map((d) => (
                  <option key={d.key} className='bg-brand-black'>
                    {t(d.label)}
                  </option>
                ))}
                <option className='bg-brand-black'>{t('Something else')}</option>
              </select>
            </label>
            <button
              type='submit'
              className='mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-yellow px-6 text-[15px] font-bold text-brand-black transition-[translate,box-shadow] duration-300 ease-heavy hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(250,182,0,.35)]'
            >
              <WhatsAppIcon className='size-5' />
              {t('Send on WhatsApp')}
            </button>
          </form>

          <a href={LINKS.hotline} className='mt-5 flex items-center justify-center gap-2 text-[15px] font-bold'>
            <PhoneIcon className='size-5' />
            {t('Or call')} <span className='font-display text-[22px]'>16448</span>
          </a>
        </div>
        </div>

        <div className='lg:col-start-1 lg:row-start-1'>
          <p className={`font-bold text-brand-yellow uppercase ${isBangla ? 'text-body' : 'text-small tracking-[0.25em]'}`}>/// {t('Common Questions')}</p>
          <h2 data-reveal id='faq-title' className='mt-3 font-display text-h2 leading-tight font-bold'>
            {t('Before you register')}
          </h2>

          <ul className='f-list mt-6 border-t border-white/10'>
            {FAQS.map((f, i) => {
              const on = open === i
              return (
                <li key={f.q} className='f-q border-b border-white/10'>
                  <button
                    type='button'
                    onClick={() => setOpen(on ? null : i)}
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    className='flex min-h-14 w-full items-center gap-4 py-4 text-left'
                  >
                    <span className={`flex-1 font-display text-[20px] leading-snug font-bold transition-colors md:text-[22px] ${on ? 'text-brand-yellow' : ''}`}>{t(f.q)}</span>
                    <ChevronDown className={`size-6 shrink-0 text-brand-yellow transition-transform duration-500 ease-heavy ${on ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    id={`faq-${i}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-heavy ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                    {...(!on && ({inert: ''} as object))}
                  >
                    <div className='overflow-hidden'>
                      <p className='max-w-160 pb-5 text-[15px] leading-relaxed text-white/70'>{t(f.a)}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default FaqContact

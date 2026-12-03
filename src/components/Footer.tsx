import {useLayoutEffect, useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useLang} from '../hooks/useLang'
import {reducedMotion} from '../hooks/useSmoothScroll'
import {useReveal} from '../hooks/useReveal'
import {LINKS} from '../constants/links'
import {PhoneIcon, PinIcon, WhatsAppIcon} from './icons'

gsap.registerPlugin(ScrollTrigger)

// Same menu as the banglacat.com footer. A heading is a link too, and a column can hold several
// headings (Contact Us, Locations).
const MENU = [
  [
    {label: 'Company', href: LINKS.companyAbout, heading: true},
    {label: 'About Us', href: LINKS.companyAbout},
    {label: 'Message from the Management', href: LINKS.companyMessage},
    {label: 'Vision, Mission, & Values', href: LINKS.companyVision},
  ],
  [
    {label: 'News & Media', href: LINKS.articles, heading: true},
    {label: 'Articles', href: LINKS.articles},
  ],
  [
    {label: 'Contact Us', href: LINKS.contactUs, heading: true},
    {label: 'Locations', href: LINKS.locations, heading: true},
  ],
]

// Diagonal stripes behind the truck, lightest first, like a road marking in motion.
const STRIPES = ['bg-white/40', 'bg-white/25', 'bg-brand-yellow', 'bg-[#f59e0b]']

// Cream top with the big sign-off, a yellow ground the truck drives in on, and a dark contact card
// with a cut corner sitting across the seam. Contact details and addresses are from project.md.
const Footer = () => {
  const {t} = useLang()
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.ft-truck', {xPercent: -60, ease: 'none', scrollTrigger: {trigger: '.ft-ground', start: 'top bottom', end: 'bottom bottom', scrub: 0.6}})
      gsap.from('.ft-stripe', {xPercent: -120, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: {trigger: '.ft-ground', start: 'top 85%', once: true}})
      gsap.from('.ft-card', {y: 40, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: {trigger: '.ft-card', start: 'top 90%', once: true}})
    }, root)
    return () => ctx.revert()
  }, [])

  const heading = 'mb-1 font-display text-[20px] leading-tight font-bold hover:underline'
  const link = 'text-[15px] font-semibold text-brand-black/75 transition-colors hover:text-brand-black hover:underline'
  const contacts = [
    {icon: PhoneIcon, label: t('Customer Care'), value: '16448', href: LINKS.hotline},
    {icon: WhatsAppIcon, label: t('24/7 and WhatsApp'), value: '01755662228', href: LINKS.whatsapp},
    {icon: PinIcon, label: t('Corporate office'), value: t('House 68, Road 11, Block H, Banani, Dhaka-1213')},
    {icon: PinIcon, label: t('Regional office, Chattogram'), value: t('100 Agrabad C/A, Chattogram')},
  ]

  return (
    <footer ref={root} className='overflow-hidden text-brand-black'>
      <div className='bg-canvas pt-16 pb-24 md:pt-20 lg:pb-36'>
        <div className='relative z-10 mx-auto grid max-w-360 gap-8 px-4 md:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-start'>
          <div className='flex items-center gap-4 md:gap-6'>
            <span aria-hidden='true' className='flex shrink-0 flex-col gap-1'>
              <span className='h-4 w-10 skew-y-[-24deg] bg-brand-yellow md:h-6 md:w-14' />
              <span className='h-4 w-10 skew-y-24 bg-[#f59e0b] md:h-6 md:w-14' />
              <span className='h-4 w-10 skew-y-[-24deg] bg-brand-yellow md:h-6 md:w-14' />
            </span>
            <p data-reveal className='font-display text-[clamp(36px,5.4vw,76px)] leading-[0.95] font-black uppercase'>{t("Let's keep Bangladesh moving")}</p>
          </div>
          <div data-reveal className='lg:pt-3'>
            <img src='/images/logo.svg' alt='Bangla CAT' className='h-9 w-auto' />
            <p className='mt-4 max-w-110 text-[15px] leading-relaxed text-muted'>
              {t('Bangla Trac Limited, the authorized Caterpillar dealer in Bangladesh for over 20 years.')}
            </p>
            <a href={LINKS.register} className='mt-5 inline-flex min-h-11 items-center rounded-md bg-brand-black px-5 text-[15px] font-bold text-brand-yellow'>
              {t('Register Your Company')}
            </a>
          </div>
        </div>
      </div>

      <div className='ft-ground relative bg-brand-yellow'>
        <div aria-hidden='true' className='pointer-events-none absolute -top-16 left-[8%] flex gap-3 md:-top-24'>
          {STRIPES.map((c) => (
            <span key={c} className={`ft-stripe h-32 w-14 skew-x-[-28deg] md:h-48 md:w-24 ${c}`} />
          ))}
        </div>

        <div className='relative mx-auto grid max-w-360 gap-10 px-4 pt-10 md:px-8 lg:grid-cols-[1.2fr_1fr] lg:pt-0'>
          <div className='order-last self-end lg:order-0'>
            <img src='/images/footer/truck.png' alt='' loading='lazy' className='ft-truck -mb-1 w-full max-w-200 drop-shadow-[0_18px_14px_rgba(0,0,0,.25)]' />
          </div>

          <div className='lg:-mt-28'>
            <address className='ft-card grid gap-6 bg-brand-black p-6 text-white not-italic shadow-card [clip-path:polygon(32px_0,100%_0,100%_100%,0_100%,0_32px)] sm:grid-cols-2 md:p-8'>
              {contacts.map(({icon: Icon, label, value, href}) => (
                <div key={label} className='flex gap-3'>
                  <Icon className='mt-0.5 size-6 shrink-0 text-brand-yellow' />
                  <div>
                    <p className='text-small text-white/55'>{label}</p>
                    {href ? (
                      <a href={href} {...(href.startsWith('http') && {target: '_blank', rel: 'noopener'})} className='font-display text-[20px] font-bold hover:text-brand-yellow'>
                        {value}
                      </a>
                    ) : (
                      <p className='text-[15px] leading-snug'>{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </address>

            <div data-reveal className='mt-10 grid grid-cols-2 gap-8 pb-4 sm:grid-cols-3 lg:pb-12'>
              {MENU.map((col) => (
                <nav key={col[0].label} aria-label={t(col[0].label)} className='grid content-start gap-2'>
                  {col.map((item, i) => (
                    <a key={item.label} href={item.href} className={item.heading ? `${heading} ${i ? 'mt-3' : ''}` : link}>
                      {t(item.label)}
                    </a>
                  ))}
                </nav>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className='bg-brand-black py-5 text-small text-white/55'>
        <div className='mx-auto flex max-w-360 flex-col gap-2 px-4 sm:flex-row sm:justify-between md:px-8'>
          <p>© {new Date().getFullYear()} Bangla Trac Limited</p>
          <p>{t('CAT, Caterpillar and their logos are trademarks of Caterpillar Inc.')}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

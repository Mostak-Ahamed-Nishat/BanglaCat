import {useCallback, useEffect, useState, type TransitionEvent} from 'react'
import {useLang} from '../hooks/useLang'
import {LINKS} from '../constants/links'
import {NAV} from '../constants/nav'
import {scrollToSection} from '../hooks/useSmoothScroll'
import SearchForm from './header/SearchForm'
import MobileMenu from './header/MobileMenu'
import {CartIcon, CloseIcon, FlagBD, FlagGB, MenuIcon, SearchIcon} from './icons'

// Sticky header, same pieces and colours as the store header. Transparent over the hero; once the
// page scrolls the black bar and yellow rule fade in. Search is an icon; on lg it opens inside the
// bar, below lg it slides a row down under it. Below lg: logo | search, cart, menu icons, menu
// opens full screen.
const Header = () => {
  const {t, lang, changeLanguage} = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchSettled, setSearchSettled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!searchOpen) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setSearchOpen(false)
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [searchOpen])

  const toggleSearch = () => {
    setSearchSettled(false)
    setSearchOpen((o) => !o)
  }
  // Only the wrapper's own open/close transition counts, not ones bubbling up from the form.
  const settle = (e: TransitionEvent) => e.target === e.currentTarget && setSearchSettled(searchOpen)

  const solid = scrolled || searchOpen
  const iconBtn = 'grid size-11 place-items-center rounded-full text-brand-yellow transition-colors hover:bg-white/10'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b-[3px] text-white transition-[background-color,border-color,box-shadow] duration-500 ease-heavy ${
          solid ? 'border-brand-yellow bg-brand-black/95 shadow-[0_10px_30px_rgba(0,0,0,.35)] backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      >
        <div className='mx-auto flex max-w-360 items-center gap-3 px-4 py-3 md:px-8 lg:gap-8 lg:py-4'>
          <a href={LINKS.home} className='shrink-0' aria-label='Bangla CAT'>
            <img src='/images/logo.svg' alt='Bangla CAT' className='h-9 w-auto lg:h-10' />
          </a>

          <nav aria-label='Primary' className='hidden items-center gap-8 lg:flex xl:gap-10'>
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(n.href) }}
                className='group relative py-1 font-display text-[17px] font-bold tracking-[0.08em] text-white/90 uppercase transition-colors hover:text-white'
              >
                {t(n.label)}
                <span className='absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand-yellow transition-transform duration-300 ease-heavy group-hover:scale-x-100' />
              </a>
            ))}
          </nav>

          <div className='ml-auto flex items-center gap-1 lg:flex-1 lg:justify-end lg:gap-3'>
            {/* Desktop search opens in this row, growing leftwards out of the icon. Grid columns
                0fr -> 1fr animate the width; clipping lifts once open so the type dropdown can hang. */}
            <div
              id='header-search-inline'
              onTransitionEnd={settle}
              className={`hidden max-w-160 flex-1 justify-end transition-[grid-template-columns,opacity] duration-500 ease-heavy lg:grid ${
                searchOpen ? 'grid-cols-[1fr] opacity-100' : 'grid-cols-[0fr] opacity-0'
              }`}
              {...(!searchOpen && ({inert: ''} as object))}
            >
              <div className={`min-w-0 ${searchOpen && searchSettled ? 'overflow-visible' : 'overflow-hidden'}`}>
                <SearchForm className='flex' autoFocus={searchOpen} />
              </div>
            </div>
            <button
              type='button'
              onClick={toggleSearch}
              aria-expanded={searchOpen}
              aria-controls='header-search header-search-inline'
              aria-label={t('Search')}
              title={t('Search')}
              className={`${iconBtn} shrink-0`}
            >
              {searchOpen ? <CloseIcon className='size-6' /> : <SearchIcon className='size-6' />}
            </button>
            <button
              type='button'
              onClick={() => changeLanguage(lang === 'en' ? 'bn' : 'en')}
              title={lang === 'en' ? 'বাংলায় দেখুন' : 'Switch to English'}
              aria-label={lang === 'en' ? 'বাংলা' : 'English'}
              className='hidden min-h-10 shrink-0 gap-2 rounded-md px-3 text-[15px] font-bold tracking-wider text-brand-yellow transition-colors hover:bg-brand-yellow/10 lg:inline-flex lg:items-center'
            >
              {lang === 'en' ? (
                <>
                  <FlagBD className='h-3.5 w-auto rounded-xs' />
                  BN
                </>
              ) : (
                <>
                  <FlagGB className='h-3.5 w-auto rounded-xs' />
                  EN
                </>
              )}
            </button>
            <a href={LINKS.cart} aria-label={t('Cart')} title={t('Cart')} className={`${iconBtn} shrink-0`}>
              <CartIcon className='size-7' />
            </a>
            <a
              href={LINKS.login}
              className='hidden min-h-10 shrink-0 items-center rounded-md bg-brand-yellow px-6 text-[15px] font-bold text-brand-black transition-[translate,box-shadow] duration-300 ease-heavy hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(250,182,0,.35)] lg:inline-flex'
            >
              {t('Login')}
            </a>
            <button
              type='button'
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls='mobile-menu'
              aria-label={t('Menu')}
              title={t('Menu')}
              className={`${iconBtn} lg:hidden`}
            >
              <MenuIcon className='size-7' />
            </button>
          </div>
        </div>

        {/* Phone search: no room in the bar, so it slides a row down under it the same way, by rows. */}
        <div
          id='header-search'
          onTransitionEnd={settle}
          className={`grid transition-[grid-template-rows] duration-500 ease-heavy lg:hidden ${searchOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
          {...(!searchOpen && ({inert: ''} as object))}
        >
          <div className={searchOpen && searchSettled ? 'overflow-visible' : 'overflow-hidden'}>
            <div className='px-4 pb-4 md:px-8'>
              <SearchForm className='flex' autoFocus={searchOpen} />
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}

export default Header

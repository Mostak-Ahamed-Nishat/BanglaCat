import {useEffect, useRef, useState} from 'react'
import {useLang} from '../../hooks/useLang'
import {LINKS} from '../../constants/links'
import {ChevronDown, SearchIcon} from '../icons'

// The store's part types (banglacat.com/parts). Static until this site reads the store API.
const TYPES = ['CAT Parts', 'Filters', 'Oil', 'Hydraulics', 'Ground Engaging Tools', 'Engine Parts', 'Reman Parts', 'Undercarriage']

// Parts search, same shape as the store header: type chip + query, submitted to the store's parts page.
const SearchForm = ({className = '', autoFocus = false}: {className?: string; autoFocus?: boolean}) => {
  const {t} = useLang()
  const [type, setType] = useState('')
  const [open, setOpen] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (autoFocus) input.current?.focus({preventScroll: true})
  }, [autoFocus])

  useEffect(() => {
    if (!open) return
    const outside = (e: MouseEvent) => !form.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', outside)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', outside)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <form
      ref={form}
      role='search'
      action={LINKS.parts}
      method='get'
      className={`relative items-center gap-2 rounded-full border border-white/25 bg-white/6 py-1 pr-1.5 pl-4 lg:rounded-lg lg:py-0.5 lg:pr-1 lg:pl-3 transition-[border-color,background-color,box-shadow] duration-300 focus-within:border-brand-yellow focus-within:bg-white/10 focus-within:ring-3 focus-within:ring-brand-yellow/25 hover:border-brand-yellow/60 ${className}`}
    >
      <SearchIcon className='size-5 shrink-0 text-brand-yellow' />
      <input type='hidden' name='type' value={type} />
      <button
        type='button'
        aria-haspopup='listbox'
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className='inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full bg-brand-yellow/15 lg:min-h-8 lg:rounded-md px-3 text-body font-bold whitespace-nowrap text-brand-yellow transition-colors hover:bg-brand-yellow/25'
      >
        {t(type || 'All types')}
        <ChevronDown className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <input
        ref={input}
        type='search'
        name='q'
        placeholder={`${t('Search')}: ${t('Bucket Tooth')}`}
        aria-label={t('Search parts')}
        className='min-h-10 min-w-0 flex-1 lg:min-h-8 bg-transparent text-[15px] font-medium text-white outline-none placeholder:font-normal placeholder:text-white/50 focus-visible:outline-none'
      />

      <ul
        role='listbox'
        aria-label={t('Item type')}
        className={`absolute top-[calc(100%+8px)] left-8 z-10 max-h-[60vh] w-64 overflow-auto rounded-card border border-white/10 bg-brand-black p-1.5 shadow-[0_16px_40px_rgba(0,0,0,.5)] transition-[opacity,translate,visibility] duration-300 ease-heavy ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        {['', ...TYPES].map((x) => (
          <li key={x || 'all'} role='option' aria-selected={x === type}>
            <button
              type='button'
              onClick={() => {
                setType(x)
                setOpen(false)
                input.current?.focus()
              }}
              className={`flex min-h-11 w-full items-center rounded-md px-3 text-left text-body font-semibold transition-colors hover:bg-white/10 ${
                x === type ? 'text-brand-yellow' : 'text-white/85'
              }`}
            >
              {t(x || 'All types')}
            </button>
          </li>
        ))}
      </ul>
    </form>
  )
}

export default SearchForm

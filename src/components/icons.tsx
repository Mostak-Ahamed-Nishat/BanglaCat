// Small stroke icons used by the header. Size and colour come from the className.
type P = {className?: string}
const base = {fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true} as const

export const SearchIcon = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    <circle cx='11' cy='11' r='7' />
    <path d='m20 20-3.6-3.6' />
  </svg>
)

// One illustrated icon per part kind, for the search demo (no real product photos to show).
const PART_PATHS: Record<string, string[]> = {
  tooth: ['M12 2 7 9v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9z', 'M9 13h6'],
  pin: ['M7 3v18', 'M17 3v18', 'M7 8h10M7 16h10'],
  blade: ['M3 17 19 5l2 2-6 15H9z', 'M13 10l4 4'],
  filter: ['M5 4h14l-1.5 16h-11z', 'M8 9h8M8 13h8'],
  separator: ['M12 3c4 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2-6 6-10z', 'M9 14h6'],
  pump: ['M6 10a6 6 0 1 1 12 0v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z', 'M9 10h6M12 7v6'],
  seal: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
}
const PART_KIND: Record<string, keyof typeof PART_PATHS> = {
  'Bucket Tooth Tip': 'tooth',
  'Tooth Pin & Retainer': 'pin',
  'Side Cutter Edge': 'blade',
  'Fuel Filter': 'filter',
  'Fuel Water Separator': 'separator',
  'Primary Fuel Filter': 'filter',
  'Hydraulic Pump Gp': 'pump',
  'Pump Seal Kit': 'seal',
  'Hydraulic Gear Pump': 'pump',
  'Engine Oil Filter': 'filter',
  'Oil Filter Gp': 'filter',
  'Lube Filter Element': 'filter',
}

export const PartImageIcon = ({name, className}: P & {name: string}) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    {(PART_PATHS[PART_KIND[name]] ?? PART_PATHS.filter).map((d) => <path key={d} d={d} />)}
  </svg>
)

export const CartIcon = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    <path d='M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6' />
    <circle cx='9.5' cy='19.5' r='1.3' />
    <circle cx='17' cy='19.5' r='1.3' />
  </svg>
)

export const MenuIcon = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    <path d='M4 7h16M4 12h16M10 17h10' />
  </svg>
)

export const CloseIcon = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    <path d='M6 6l12 12M18 6 6 18' />
  </svg>
)

export const ChevronDown = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    <path d='m6 9 6 6 6-6' />
  </svg>
)

export const LockIcon = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    <rect x='5' y='11' width='14' height='10' rx='2' />
    <path d='M8 11V8a4 4 0 0 1 8 0v3' />
  </svg>
)

export const WhatsAppIcon = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    <path d='M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.4 8.4 0 1 1 21 11.5z' />
  </svg>
)

export const PhoneIcon = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    <path d='M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2' />
  </svg>
)

export const PinIcon = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base}>
    <path d='M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z' />
    <circle cx='12' cy='9.5' r='2.5' />
  </svg>
)

// One line icon per division (keys match src/data/divisions.ts).
const DIVISION_PATHS: Record<string, string[]> = {
  power: ['M13 2 4 14h7l-1 8 9-12h-7z'],
  epc: ['M3 21V10l5 3V10l5 3V6l8 4v11z', 'M3 21h18', 'M7 17h2M12 17h2M17 17h2'],
  marine: ['M3 15h18l-2.5 4.5h-13z', 'M6 15V9h9l3 6', 'M10 9V5h3', 'M2 21c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1'],
  machinery: ['M5 17h9a2 2 0 0 1 0 4H5a2 2 0 0 1 0-4z', 'M5 17v-5h6v5', 'M8 12V9h3', 'M11 12l5-6 4 3', 'M20 9v4l-3 1'],
  handling: ['M4 18V8h5l2 5v5', 'M15 4v14h6', 'M4 13h7', 'M5.5 20a1.5 1.5 0 1 0 0-.01M10.5 20a1.5 1.5 0 1 0 0-.01'],
  rental: ['M4 6h16v14H4z', 'M4 10h16', 'M8 3v5M16 3v5', 'M9 15l2 2 4-4'],
  parts: ['M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7', 'M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1'],
  service: ['M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z'],
}

export const DivisionIcon = ({name, className}: P & {name: string}) => (
  <svg viewBox='0 0 24 24' className={className} {...base} strokeWidth={1.6}>
    {DIVISION_PATHS[name]?.map((d) => <path key={d} d={d} />)}
  </svg>
)

// Flags are SVG because Windows renders flag emoji as plain letters.
export const FlagBD = ({className}: P) => (
  <svg viewBox='0 0 20 12' className={className} aria-hidden='true'>
    <rect width='20' height='12' fill='#006a4e' />
    <circle cx='9' cy='6' r='4' fill='#f42a41' />
  </svg>
)

export const FlagGB = ({className}: P) => (
  <svg viewBox='0 0 60 30' className={className} aria-hidden='true'>
    <clipPath id='gb-t'>
      <path d='M30 15h30v15zv15H0zH0V0zV0h30z' />
    </clipPath>
    <path d='M0 0v30h60V0z' fill='#012169' />
    <path d='M0 0l60 30m0-30L0 30' stroke='#fff' strokeWidth='6' />
    <path d='M0 0l60 30m0-30L0 30' clipPath='url(#gb-t)' stroke='#C8102E' strokeWidth='4' />
    <path d='M30 0v30M0 15h60' stroke='#fff' strokeWidth='10' />
    <path d='M30 0v30M0 15h60' stroke='#C8102E' strokeWidth='6' />
  </svg>
)

const GROUP_PATHS: Record<string, string[]> = {
  element: ['M6 6c0-1.7 2.7-3 6-3s6 1.3 6 3v12c0 1.7-2.7 3-6 3s-6-1.3-6-3z', 'M6 6c0 1.7 2.7 3 6 3s6-1.3 6-3', 'M9 10.5v10M12 11v10M15 10.5v10'],
  assembly: ['M7 8h10v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z', 'M9 8V5h6v3', 'M10 5V3h4v2', 'M7 12h10'],
  fuel: ['M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z', 'M9 14a3 3 0 0 0 3 3'],
  air: ['M3 9h11a3 3 0 1 0-3-3', 'M3 14h16a3 3 0 1 1-3 3', 'M3 19h7'],
  oil: ['M5 11h10l4-4', 'M5 11v7a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-7', 'M19 7l2 1', 'M9 15h4'],
  spark: ['M9 3h6v4H9z', 'M10 7v7h4V7', 'M12 14v4', 'M9 18h6', 'M12 18v3'],
  hydraulic: ['M4 9h11v6H4z', 'M15 12h5', 'M20 9.5v5', 'M7 9V6M12 9V6', 'M7 15v3M12 15v3'],
  separator: ['M4 4h16l-6 8v7l-4 2v-9z', 'M7 7.5h10'],
}

export const ProductGroupIcon = ({name, className}: P & {name: string}) => (
  <svg viewBox='0 0 24 24' className={className} {...base} strokeWidth={1.2}>
    {GROUP_PATHS[name]?.map((d) => <path key={d} d={d} />)}
  </svg>
)

export const ArrowRight = ({className}: P) => (
  <svg viewBox='0 0 24 24' className={className} {...base} strokeWidth={2.5}>
    <path d='M5 12h14' />
    <path d='m13 6 6 6-6 6' />
  </svg>
)

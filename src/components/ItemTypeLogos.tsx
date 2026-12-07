import {useLang} from '../hooks/useLang'

const itemTypes = [
  {name: 'CAT', image: '/images/item-types/cat.jpeg'},
  {name: 'MWM', image: '/images/item-types/mwm.jpeg'},
  {name: 'SEM', image: '/images/item-types/sem.jpeg'},
  {name: 'Perkins', image: '/images/item-types/perkins.jpeg'},
]

const ItemTypeLogos = () => {
  const {t} = useLang()

  return (
    <section aria-labelledby='item-types-title' className='relative overflow-hidden border-y border-line bg-surface py-12 md:py-16'>
      <span aria-hidden='true' className='absolute top-0 left-0 h-1 w-full bg-brand-yellow' />
      <div className='mx-auto max-w-360 px-4 md:px-8'>
        <h2 id='item-types-title' className='mb-7 font-display text-h2 leading-tight font-bold text-ink md:mb-8'>
          {t('Shop by Item Type')}
        </h2>
        <ul className='grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-5'>
          {itemTypes.map((itemType) => (
            <li key={itemType.name} className='relative grid min-h-28 place-items-center overflow-hidden rounded-card border border-line bg-white p-4 shadow-card md:min-h-36 md:p-5'>
              <img
                src={itemType.image}
                alt={`${itemType.name} logo`}
                loading='lazy'
                className={`max-h-20 w-full object-contain ${itemType.name === 'SEM' ? 'max-w-36' : 'max-w-48'} ${itemType.name === 'Perkins' ? 'brightness-[1.08] contrast-[1.25]' : ''}`}
              />
              <span aria-hidden='true' className='absolute inset-x-0 bottom-0 h-1 bg-brand-yellow' />
            </li>
          ))}
          <li className='relative col-span-2 grid min-h-28 place-items-center overflow-hidden rounded-card bg-brand-black px-4 text-center text-brand-yellow shadow-card md:col-span-1 md:min-h-36'>
            <span aria-hidden='true' className='absolute -top-16 -right-10 size-44 rotate-45 border-18 border-brand-yellow/20' />
            <span aria-hidden='true' className='absolute -bottom-20 -left-12 size-40 rotate-45 bg-brand-yellow/10' />
            <span className='relative font-display text-[clamp(20px,1.8vw,28px)] leading-none font-bold tracking-tight uppercase'>
              {t('Promotions')}
            </span>
            <span aria-hidden='true' className='absolute inset-x-0 bottom-0 h-1 bg-brand-yellow' />
          </li>
        </ul>
      </div>
    </section>
  )
}

export default ItemTypeLogos

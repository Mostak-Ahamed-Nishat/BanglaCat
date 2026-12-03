// BanglaCat's divisions as listed on banglacat.com/products, plus Parts and Service.
// `img` is a placeholder copy of the company's own photo (public/images/divisions); the final
// images come from the CMS. Text is English = i18n key (see src/i18n/bn.json). Facts come from
// banglacat.com/products and project.md; change them only with a source.
export type Division = {key: string; label: string; img: string; summary: string; facts: string[]}

export const DIVISIONS: Division[] = [
  {
    key: 'power',
    label: 'Power',
    img: '/images/divisions/power.jpg',
    summary: 'Gas, diesel and dual-fuel CAT generators, microgrids and hybrid systems.',
    facts: ['Gas up to 4,500 ekW', 'Diesel up to 5,720 ekW', 'Microgrid 10 kW to 100 MW'],
  },
  {
    key: 'epc',
    label: 'EPC',
    img: '/images/divisions/epc.jpg',
    summary: 'Turnkey power plants, from civil work to electro-mechanical installation.',
    facts: ['Turnkey civil and electro-mechanical', 'Canopies and fuel tanks', 'Power plant installation'],
  },
  {
    key: 'marine',
    label: 'Marine',
    img: '/images/divisions/marine.jpg',
    summary: 'Propulsion, auxiliary and ship prime power, vessel control and dredging.',
    facts: ['Propulsion 280 to 8,046 BHP', 'ISO 9001 and IACS', 'Dredging solutions'],
  },
  {
    key: 'machinery',
    label: 'Machinery',
    img: '/images/divisions/machinery.jpg',
    summary: 'New and used CAT and SEM machines, with attachments for every job.',
    facts: ['11 CAT machine types', '300+ machines', '35+ attachments'],
  },
  {
    key: 'handling',
    label: 'Material Handling',
    img: '/images/divisions/handling.jpg',
    summary: 'Forklifts and warehouse equipment for factories and depots.',
    facts: ['Gas, diesel and electric forklifts', '1 to 23 tonne', 'Reach trucks, stackers, order pickers'],
  },
  {
    key: 'rental',
    label: 'Rental',
    img: '/images/divisions/rental.jpg',
    summary: 'Power and machine rental, with an option to rent to purchase.',
    facts: ['350 to 1,320 kVA gensets', '40MW+ rental fleet', 'Rent-to-purchase'],
  },
  {
    key: 'parts',
    label: 'Parts',
    img: '/images/divisions/parts.jpg',
    summary: 'Genuine CAT parts, checked against your machine before they ship.',
    facts: ['Genuine CAT parts only', '1-year warranty', 'Correct part, verified'],
  },
  {
    key: 'service',
    label: 'Service',
    img: '/images/divisions/service.jpg',
    summary: 'CAT-certified engineers and workshops, on site anywhere in Bangladesh.',
    facts: ['8 service offices', '24/7 support', 'Certified Ashulia workshop'],
  },
]

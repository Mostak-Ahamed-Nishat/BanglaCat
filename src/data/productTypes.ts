// The five product types shown in the "Product types" section (Divisions.tsx).
// Photos: the company's own division shots in /images/divisions, plus two online photos in /images/types (credits in CREDITS.txt there). `pos` is the CSS object-position crop.
// `facts` is optional: add chips only with a source, never guessed.
export type ProductType = {key: string; label: string; img: string; pos?: string; summary: string; facts?: string[]}

export const PRODUCT_TYPES: ProductType[] = [
  {
    key: 'cat-filter',
    label: 'CAT Filter & Spark Plug',
    img: '/images/divisions/parts.jpg',
    summary: 'Genuine CAT filters and spark plugs, checked against your machine before they ship.',
    facts: ['Genuine CAT parts only', '1-year warranty'],
  },
  {key: 'cg', label: 'CG', img: '/images/divisions/power.jpg', summary: 'Talk to our team about the CG range and get the right part for your machine.'},
  {key: 'mcf', label: 'MCF Item', img: '/images/divisions/handling.jpg', summary: 'Talk to our team about MCF items and get the right part for your machine.'},
  {key: 'olympian', label: 'Olympian', img: '/images/types/olympian.jpg', pos: 'center 55%', summary: 'Talk to our team about Olympian parts and get the right part for your set.'},
  {key: 'promotional', label: 'Promotional', img: '/images/types/promotional.jpg', pos: 'center 72%', summary: 'Current promotional items and offers. Ask our team what is available.'},
]

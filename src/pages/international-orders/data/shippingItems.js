export const shippingShops = [
  {
    id: 'om-alabd',
    name: 'أم العبد',
    items: [
      { id: 'zaatar', name: 'زعتر بلدي', weight: 250 },
      { id: 'fig-jam', name: 'مربّى التين', weight: 450 },
      { id: 'pomegranate-molasses', name: 'دبس الرمان', weight: 500 },
    ],
  },
  {
    id: 'om-khaled',
    name: 'أم خالد',
    items: [
      { id: 'apricot-jam', name: 'مربّى المشمش', weight: 450 },
      { id: 'dried-mint', name: 'نعناع مجفّف', weight: 100 },
    ],
  },
]

export const shippingCountries = [
  { code: 'DE', name: 'ألمانيا' },
  { code: 'FR', name: 'فرنسا' },
  { code: 'SE', name: 'السويد' },
]

const images = import.meta.glob('/src/assets/product-details/*.{webp,png,jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function getShippingItemImage(id) {
  return Object.entries(images).find(([path]) =>
    path.split('/').pop()?.startsWith(`${id}.`),
  )?.[1]
}
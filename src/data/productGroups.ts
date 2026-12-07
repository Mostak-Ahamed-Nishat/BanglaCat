// The 8 catalogue groups shown in the homepage slider. Generated images illustrate each group;
// names and subtext are display copy only, not representations of specific stocked parts.
export type ProductGroup = {key: string; name: string; text: string; image: string}

export const PRODUCT_GROUPS: ProductGroup[] = [
  {key: 'element', name: 'Filter Elements & Cartridges', text: 'Primary, secondary and main elements for every machine.', image: '/images/products/element.webp'},
  {key: 'assembly', name: 'Filter Assemblies', text: 'Complete filter assemblies, ready to fit.', image: '/images/products/assembly.webp'},
  {key: 'fuel', name: 'Fuel Filters & Elements', text: 'Clean fuel for engines that never stop.', image: '/images/products/fuel.webp'},
  {key: 'air', name: 'Air Filters, Cleaners & Breathers', text: 'Keep dust out and engine life long.', image: '/images/products/air.webp'},
  {key: 'oil', name: 'Oil & Lube Filters', text: 'Spin-on and element filters for engine oil.', image: '/images/products/oil.webp'},
  {key: 'spark', name: 'Spark Plugs & Ignition Plugs', text: 'Reliable ignition for gas engines and gensets.', image: '/images/products/spark.webp'},
  {key: 'hydraulic', name: 'Hydraulic, Transmission & Cabin Filters', text: 'Protect hydraulics, drivetrain and operator air.', image: '/images/products/hydraulic.webp'},
  {key: 'separator', name: 'Separators, Screens, Coolants & Accessories', text: 'Water separators, screens, coolant and more.', image: '/images/products/separator.webp'},
]

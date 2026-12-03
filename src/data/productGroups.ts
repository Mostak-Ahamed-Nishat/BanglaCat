// The 8 catalogue groups shown in the homepage slider. Names and subtext are display copy only.
// `image` is optional: drop a photo in /public/products and set the path, until then the card
// shows the illustrated icon for the group.
export type ProductGroup = {key: string; name: string; text: string; image?: string}

export const PRODUCT_GROUPS: ProductGroup[] = [
  {key: 'element', name: 'Filter Elements & Cartridges', text: 'Primary, secondary and main elements for every machine.'},
  {key: 'assembly', name: 'Filter Assemblies', text: 'Complete filter assemblies, ready to fit.'},
  {key: 'fuel', name: 'Fuel Filters & Elements', text: 'Clean fuel for engines that never stop.'},
  {key: 'air', name: 'Air Filters, Cleaners & Breathers', text: 'Keep dust out and engine life long.'},
  {key: 'oil', name: 'Oil & Lube Filters', text: 'Spin-on and element filters for engine oil.'},
  {key: 'spark', name: 'Spark Plugs & Ignition Plugs', text: 'Reliable ignition for gas engines and gensets.'},
  {key: 'hydraulic', name: 'Hydraulic, Transmission & Cabin Filters', text: 'Protect hydraulics, drivetrain and operator air.'},
  {key: 'separator', name: 'Separators, Screens, Coolants & Accessories', text: 'Water separators, screens, coolant and more.'},
]

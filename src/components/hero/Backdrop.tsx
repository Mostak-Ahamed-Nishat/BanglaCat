// Night sky behind the giant word and the machine. Pure CSS, no photo, so it costs nothing to load.
export const Sky = () => (
  <div
    className='absolute inset-0'
    style={{
      background:
        'radial-gradient(60% 40% at 78% 18%, rgba(110,130,175,.22), transparent 70%), radial-gradient(50% 35% at 18% 28%, rgba(90,110,150,.18), transparent 70%), linear-gradient(180deg,#05070d 0%,#0e1524 42%,#1b2030 70%,#2a2318 100%)',
    }}
  />
)

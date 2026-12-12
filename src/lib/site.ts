export const siteName = 'Little Lemon'
export const siteTagline = 'Mediterranean kitchen & bar'
export const siteDescription =
  'Little Lemon is a family-owned Mediterranean restaurant serving bright, seasonal dishes made from recipes passed down for generations.'

export const contact = {
  street: '128 Lemon Grove Avenue',
  city: 'Chicago, IL 60614',
  phone: '(312) 555-0147',
  phoneHref: 'tel:+13125550147',
  email: 'hello@littlelemon.com',
}

export const hours = [
  { days: 'Monday – Thursday', time: '11:30am – 9:30pm' },
  { days: 'Friday – Saturday', time: '11:30am – 11:00pm' },
  { days: 'Sunday', time: '10:00am – 9:00pm' },
]

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/blog', label: 'Journal' },
  { href: '/booking', label: 'Reservations' },
  { href: '/contact', label: 'Contact' },
] as const

export const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/cart', label: 'Cart' },
  { href: '/blog', label: 'Journal' },
  { href: '/booking', label: 'Book a table' },
  { href: '/contact', label: 'Contact' },
] as const

/** Return a direct relative path for a public image, leaving absolute URLs unchanged. */
export function cdn(src: string, _width?: number) {
  if (src.startsWith('https://') || src.startsWith('http://')) return src
  return src.startsWith('/') ? src : `/${src}`
}

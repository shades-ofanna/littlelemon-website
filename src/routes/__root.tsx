import { useState } from 'react'
import {
  HeadContent,
  Scripts,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'
import {
  contact,
  footerLinks,
  hours,
  navLinks,
  siteDescription,
  siteName,
  siteTagline,
} from '@/lib/site'
import { useCart } from '@/lib/use-cart'
import { LemonMark } from '@/components/lemon-mark'
import { MobileCartBar } from '@/components/mobile-cart-bar'

import '../styles.css'

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export const Route = createRootRoute({
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 sm:py-28">
      <LemonMark className="mx-auto mb-6 h-16 w-16" />
      <h1 className="font-display mb-4 text-4xl text-olive-900">
        This table isn’t set
      </h1>
      <p className="mb-8 text-olive-700">
        We couldn’t find the page you were looking for.
      </p>
      <a
        href="/"
        className="inline-block rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream hover:bg-olive-700"
      >
        Back to Little Lemon
      </a>
    </div>
  ),
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: `${siteName} | ${siteTagline}` },
      { name: 'description', content: siteDescription },
      { name: 'theme-color', content: '#262d1a' },
      { property: 'og:title', content: siteName },
      { property: 'og:description', content: siteDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: '/img/hero.png' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-screen flex-col">
        <button
          type="button"
          onClick={() => document.getElementById('main-content')?.focus()}
          className="sr-only z-50 rounded bg-lemon px-4 py-2 font-semibold text-olive-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </button>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <MobileCartBar />
        <Scripts />
      </body>
    </html>
  )
}

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 6h15l-1.5 9h-12z" />
      <path d="M6 6 5 3H2" />
      <circle cx="9.5" cy="20" r="1.25" />
      <circle cx="17.5" cy="20" r="1.25" />
    </svg>
  )
}

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const { hydrated, count } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-olive-900/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <LemonMark className="h-8 w-8 sm:h-9 sm:w-9" />
          <span className="leading-none">
            <span className="font-display block text-xl font-semibold tracking-tight text-olive-900 sm:text-2xl">
              Little Lemon
            </span>
            <span className="block text-[0.65rem] font-semibold tracking-[0.22em] text-olive-500 uppercase">
              Chicago
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-olive-700 transition-colors hover:bg-olive-50 hover:text-olive-900 aria-[current=page]:text-olive-900 aria-[current=page]:underline aria-[current=page]:decoration-lemon aria-[current=page]:decoration-[3px] aria-[current=page]:underline-offset-8"
              >
                {link.label}
              </a>
            )
          })}
          <a
            href="/cart"
            aria-current={isActivePath(pathname, '/cart') ? 'page' : undefined}
            className="ml-2 inline-flex items-center gap-2 rounded-full border border-olive-900/15 bg-white/80 px-4 py-2 text-[0.9rem] font-semibold text-olive-900 transition hover:border-olive-900/40 hover:bg-white aria-[current=page]:border-olive-900 aria-[current=page]:bg-olive-50"
          >
            <CartIcon />
            <span>Cart</span>
            {hydrated && count > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-lemon px-1.5 text-xs font-bold text-olive-900">
                {count}
              </span>
            )}
          </a>
          <a
            href="/booking"
            className="ml-2 rounded-full bg-olive-900 px-5 py-2.5 text-[0.95rem] font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700"
          >
            Reserve a table
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="/cart"
            aria-label={
              hydrated && count > 0 ? `Cart (${count} items)` : 'Cart'
            }
            className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-olive-900/15 bg-white/80 px-3 text-sm font-semibold text-olive-900"
          >
            <CartIcon />
            {hydrated && count > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-lemon px-1.5 text-xs font-bold text-olive-900">
                {count}
              </span>
            )}
          </a>
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full p-2 text-olive-900 hover:bg-olive-50"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-olive-900/10 bg-cream px-4 pt-2 pb-6 sm:px-6 lg:hidden"
        >
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className="font-display block border-b border-olive-900/10 py-3.5 text-2xl text-olive-900 aria-[current=page]:text-terracotta"
              >
                {link.label}
              </a>
            )
          })}
          <a
            href="/cart"
            aria-current={isActivePath(pathname, '/cart') ? 'page' : undefined}
            onClick={() => setOpen(false)}
            className="font-display flex items-center justify-between border-b border-olive-900/10 py-3.5 text-2xl text-olive-900 aria-[current=page]:text-terracotta"
          >
            <span>Cart</span>
            {hydrated && count > 0 && (
              <span className="rounded-full bg-lemon px-3 py-0.5 font-sans text-sm font-bold text-olive-900">
                {count} {count === 1 ? 'item' : 'items'}
              </span>
            )}
          </a>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <a
              href="/booking"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-olive-900 px-5 py-3.5 text-center font-semibold text-cream"
            >
              Reserve a table
            </a>
            <a
              href={contact.phoneHref}
              className="block rounded-full border border-olive-900/20 px-5 py-3.5 text-center font-semibold text-olive-900"
            >
              Call {contact.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="mt-20 bg-olive-900 pb-20 text-olive-50 md:mt-24 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12 lg:py-16">
        <div>
          <div className="flex items-center gap-2.5">
            <LemonMark className="h-10 w-10" />
            <span className="font-display text-3xl font-semibold">
              Little Lemon
            </span>
          </div>
          <p className="mt-4 max-w-xs text-olive-200">
            A family-owned Mediterranean kitchen, cooking with the seasons since
            2015.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-bold tracking-[0.2em] text-lemon uppercase">
            Explore
          </h2>
          <ul className="space-y-1.5">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block py-1 text-olive-50 hover:text-lemon"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-bold tracking-[0.2em] text-lemon uppercase">
            Visit
          </h2>
          <address className="space-y-1 text-olive-200 not-italic">
            <p>{contact.street}</p>
            <p>{contact.city}</p>
            <p className="pt-2">
              <a href={contact.phoneHref} className="hover:text-lemon">
                {contact.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="hover:text-lemon">
                {contact.email}
              </a>
            </p>
          </address>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-bold tracking-[0.2em] text-lemon uppercase">
            Hours
          </h2>
          <ul className="space-y-2 text-sm text-olive-200">
            {hours.map((h) => (
              <li key={h.days}>
                <span className="block font-semibold text-olive-50">
                  {h.days}
                </span>
                {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-olive-200 sm:px-6">
          © {new Date().getFullYear()} Little Lemon Restaurant. Made with lemons
          in Chicago.
        </p>
      </div>
    </footer>
  )
}

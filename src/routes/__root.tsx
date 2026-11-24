import { useState } from 'react'
import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import {
  contact,
  hours,
  navLinks,
  siteDescription,
  siteName,
  siteTagline,
} from '@/lib/site'
import { LemonMark } from '@/components/lemon-mark'

import '../styles.css'

export const Route = createRootRoute({
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-28 text-center">
      <LemonMark className="mx-auto mb-6 h-16 w-16" />
      <h1 className="font-display mb-4 text-4xl text-olive-900">
        This table isn’t set
      </h1>
      <p className="mb-8 text-olive-700">
        We couldn’t find the page you were looking for.
      </p>
      <Link
        to="/"
        className="rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream hover:bg-olive-700"
      >
        Back to Little Lemon
      </Link>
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
      <body className="min-h-screen">
        <a
          href="#main-content"
          className="sr-only z-50 rounded bg-lemon px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}

function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-olive-900/10 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link
          to="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <LemonMark />
          <span className="leading-none">
            <span className="font-display block text-2xl font-semibold tracking-tight text-olive-900">
              Little Lemon
            </span>
            <span className="block text-[0.68rem] font-semibold tracking-[0.22em] text-olive-500 uppercase">
              Chicago
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === '/' }}
              className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-olive-700 transition-colors hover:bg-olive-50 hover:text-olive-900 data-[status=active]:text-olive-900 data-[status=active]:underline data-[status=active]:decoration-lemon data-[status=active]:decoration-[3px] data-[status=active]:underline-offset-8"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            hash="reserve"
            className="ml-3 rounded-full bg-olive-900 px-5 py-2.5 text-[0.95rem] font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700"
          >
            Reserve a table
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-olive-900 md:hidden"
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
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-olive-900/10 bg-cream px-6 pt-2 pb-6 md:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === '/' }}
              onClick={() => setOpen(false)}
              className="font-display block border-b border-olive-900/10 py-3 text-2xl text-olive-900 data-[status=active]:text-terracotta"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            hash="reserve"
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-full bg-olive-900 px-5 py-3 text-center font-semibold text-cream"
          >
            Reserve a table
          </Link>
        </nav>
      )}
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="mt-24 bg-olive-900 text-olive-50">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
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
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-olive-50 hover:text-lemon">
                  {link.label}
                </Link>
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
        <p className="mx-auto max-w-6xl px-6 py-6 text-sm text-olive-200">
          © {new Date().getFullYear()} Little Lemon Restaurant. Made with lemons
          in Chicago.
        </p>
      </div>
    </footer>
  )
}

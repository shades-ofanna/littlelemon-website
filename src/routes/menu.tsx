import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'

import { formatPrice, menu, tagLabels, type MenuTag } from '@/lib/menu'
import { cdn, siteName } from '@/lib/site'

export const Route = createFileRoute('/menu')({
  head: () => ({
    meta: [
      { title: `Menu | ${siteName}` },
      {
        name: 'description',
        content:
          'Starters, salads, grilled mains, desserts and drinks at Little Lemon, a Mediterranean restaurant in Chicago.',
      },
    ],
  }),
  component: MenuPage,
})

const filters: { id: MenuTag | 'all'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'V', label: 'Vegetarian' },
  { id: 'VG', label: 'Vegan' },
  { id: 'GF', label: 'Gluten-free' },
  { id: 'Favorite', label: 'House favorites' },
]

function MenuPage() {
  const [filter, setFilter] = useState<MenuTag | 'all'>('all')

  const sections = menu
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => filter === 'all' || item.tags?.includes(filter),
      ),
    }))
    .filter((section) => section.items.length > 0)

  return (
    <>
      <section className="relative overflow-hidden bg-olive-900 text-cream">
        <img
          src={cdn('/img/grilled-fish.png', 1600)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-olive-900 to-olive-900/30" />
        <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-16">
          <p className="rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-lemon uppercase">
            Menu
          </p>
          <h1 className="font-display rise rise-2 text-5xl font-medium md:text-6xl">
            Made for sharing
          </h1>
          <p className="rise rise-3 mt-5 max-w-xl text-lg text-olive-50/90">
            Our menu changes with the market. Ask your server about today’s
            specials and anything we can make to suit your dietary needs.
          </p>
        </div>
      </section>

      <div className="sticky top-[60px] z-30 border-b border-olive-900/10 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-3 lg:flex-row lg:items-center lg:justify-between">
          <nav
            aria-label="Menu sections"
            className="-mx-1 flex gap-1 overflow-x-auto"
          >
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold text-olive-700 hover:bg-olive-50 hover:text-olive-900"
              >
                {s.title}
              </a>
            ))}
          </nav>
          <div
            role="group"
            aria-label="Filter dishes"
            className="-mx-1 flex gap-2 overflow-x-auto"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className="shrink-0 rounded-full border border-olive-900/15 px-4 py-1.5 text-sm font-medium text-olive-700 transition hover:border-olive-900/40 aria-pressed:border-olive-900 aria-pressed:bg-olive-900 aria-pressed:text-cream"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-40 border-b border-dashed border-olive-900/20 py-12 first:pt-0 last:border-none"
          >
            <div className="grid gap-10 md:grid-cols-[1fr_2.4fr]">
              <div>
                <h2 className="font-display text-4xl font-medium text-olive-900">
                  {section.title}
                </h2>
                <p className="mt-2 text-olive-500">{section.blurb}</p>
              </div>
              <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
                {section.items.map((item) => (
                  <li key={item.name}>
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-display text-xl font-medium text-olive-900">
                        {item.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="flex-1 translate-y-[-4px] border-b border-dotted border-olive-900/30"
                      />
                      <span className="font-semibold text-terracotta">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-olive-700">{item.description}</p>
                    {item.tags && (
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className={
                              tag === 'Favorite'
                                ? 'rounded-full bg-lemon px-2.5 py-0.5 text-xs font-semibold text-olive-900'
                                : 'rounded-full bg-olive-50 px-2.5 py-0.5 text-xs font-semibold text-olive-700'
                            }
                          >
                            {tagLabels[tag]}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] bg-paper p-8 md:flex-row md:items-center">
          <p className="max-w-xl text-olive-700">
            Planning a party or need a dish adapted for an allergy? Our kitchen
            is happy to help. Let us know ahead of your visit.
          </p>
          <Link
            to="/contact"
            hash="reserve"
            className="shrink-0 rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream hover:bg-olive-700"
          >
            Contact the kitchen
          </Link>
        </div>
      </div>
    </>
  )
}

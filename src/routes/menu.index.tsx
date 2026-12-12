import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import {
  formatPrice,
  menu,
  tagLabels,
  type MenuItem,
  type MenuTag,
} from '@/lib/menu'
import { cdn, siteName } from '@/lib/site'
import { useCart } from '@/lib/use-cart'

export const Route = createFileRoute('/menu/')({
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
  const [selectedSection, setSelectedSection] = useState<string>('all')
  const [filter, setFilter] = useState<MenuTag | 'all'>('all')
  const { items: cartItems, hydrated, addItem, updateQuantity } = useCart()

  const quantityFor = (slug: string) => {
    if (!hydrated) return 0
    return cartItems.find((entry) => entry.slug === slug)?.quantity ?? 0
  }

  const handleAdd = (item: MenuItem) => {
    addItem({
      slug: item.slug,
      name: item.name,
      price: item.price,
      image: item.image,
    })
  }

  const sections = menu
    .filter(
      (section) =>
        selectedSection === 'all' || section.id === selectedSection,
    )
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
        <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16">
          <p className="rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-lemon uppercase">
            Menu
          </p>
          <h1 className="font-display rise rise-2 text-4xl font-medium sm:text-5xl md:text-6xl">
            Made for sharing
          </h1>
          <p className="rise rise-3 mt-4 max-w-xl text-base text-olive-50/90 sm:mt-5 sm:text-lg">
            Our menu changes with the market. Tap any dish to inspect
            ingredients and pairings, or add plates directly to your pickup or
            delivery cart.
          </p>
        </div>
      </section>

      <div className="sticky top-[65px] z-30 border-b border-olive-900/10 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter by course"
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5"
          >
            <button
              type="button"
              aria-pressed={selectedSection === 'all'}
              onClick={() => setSelectedSection('all')}
              className="min-h-[40px] shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold text-olive-700 transition hover:bg-olive-50 hover:text-olive-900 aria-pressed:bg-lemon aria-pressed:text-olive-900"
            >
              All courses
            </button>
            {menu.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={selectedSection === s.id}
                onClick={() => setSelectedSection(s.id)}
                className="min-h-[40px] shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold text-olive-700 transition hover:bg-olive-50 hover:text-olive-900 aria-pressed:bg-lemon aria-pressed:text-olive-900"
              >
                {s.title}
              </button>
            ))}
          </div>
          <div
            role="group"
            aria-label="Filter by dietary preference"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className="min-h-[40px] shrink-0 rounded-full border border-olive-900/15 px-4 py-1.5 text-sm font-medium text-olive-700 transition hover:border-olive-900/40 aria-pressed:border-olive-900 aria-pressed:bg-olive-900 aria-pressed:text-cream"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {sections.length === 0 && (
          <div className="rounded-[1.5rem] bg-paper p-8 text-center text-olive-700 sm:p-12">
            <p className="font-display text-2xl text-olive-900">
              No dishes match both filters
            </p>
            <p className="mt-2">
              Try resetting your dietary filter or viewing all courses.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSection('all')
                setFilter('all')
              }}
              className="mt-6 rounded-full bg-olive-900 px-6 py-3 text-sm font-semibold text-cream hover:bg-olive-700"
            >
              Show full menu
            </button>
          </div>
        )}

        {sections.map((section) => (
          <section
            key={section.id}
            className="border-b border-dashed border-olive-900/20 py-10 first:pt-0 last:border-none sm:py-12"
          >
            <div className="grid gap-8 lg:grid-cols-[1fr_2.5fr] lg:gap-10">
              <div>
                <h2 className="font-display text-3xl font-medium text-olive-900 sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-2 text-olive-500">{section.blurb}</p>
              </div>
              <ul className="grid gap-6 sm:grid-cols-2">
                {section.items.map((item) => {
                  const qty = quantityFor(item.slug)
                  return (
                    <li
                      key={item.slug}
                      className="flex flex-col justify-between rounded-[1.5rem] border border-olive-900/10 bg-paper/70 p-4 transition hover:border-olive-900/25 hover:bg-paper sm:p-5"
                    >
                      <div>
                        <a
                          href={`/menu/${item.slug}`}
                          className="group block aspect-[16/10] overflow-hidden rounded-xl bg-olive-50"
                        >
                          <img
                            src={cdn(item.image, 600)}
                            alt={item.imageAlt}
                            loading="lazy"
                            width={600}
                            height={375}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        </a>
                        <div className="mt-4 flex items-baseline gap-2.5">
                          <h3 className="font-display text-xl font-medium text-olive-900">
                            <a
                              href={`/menu/${item.slug}`}
                              className="hover:text-terracotta"
                            >
                              {item.name}
                            </a>
                          </h3>
                          <span
                            aria-hidden="true"
                            className="flex-1 translate-y-[-4px] border-b border-dotted border-olive-900/30"
                          />
                          <span className="shrink-0 font-semibold text-terracotta">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-olive-700 sm:text-base">
                          {item.description}
                        </p>
                        {item.tags && item.tags.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-1.5">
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
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-olive-900/10 pt-4">
                        <a
                          href={`/menu/${item.slug}`}
                          className="text-sm font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-4 hover:text-terracotta"
                        >
                          View details
                        </a>
                        {qty > 0 ? (
                          <div className="inline-flex items-center gap-1 rounded-full bg-olive-900 p-1 text-cream">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() => updateQuantity(item.slug, qty - 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-base font-bold hover:bg-white/15"
                            >
                              −
                            </button>
                            <span className="min-w-6 text-center text-sm font-semibold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() => updateQuantity(item.slug, qty + 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-base font-bold hover:bg-white/15"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleAdd(item)}
                            className="min-h-[40px] rounded-full bg-olive-900 px-4 py-2 text-sm font-semibold text-cream transition hover:bg-olive-700"
                          >
                            Add to cart
                          </button>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
        ))}

        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] bg-paper p-6 sm:p-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-medium text-olive-900">
              Dining with us tonight?
            </h2>
            <p className="mt-1 max-w-xl text-olive-700">
              Planning a party or need a dish adapted for an allergy? Book a
              table online or reach out to our kitchen team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/booking"
              className="rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream hover:bg-olive-700"
            >
              Book a table
            </a>
            <a
              href="/contact"
              className="rounded-full border border-olive-900/20 px-6 py-3 font-semibold text-olive-900 hover:bg-cream"
            >
              Contact the kitchen
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

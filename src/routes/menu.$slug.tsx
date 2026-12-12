import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import {
  findMenuItem,
  formatPrice,
  getRelatedMenuItems,
  tagLabels,
} from '@/lib/menu'
import { cdn, siteName } from '@/lib/site'
import { useCart } from '@/lib/use-cart'

export const Route = createFileRoute('/menu/$slug')({
  loader: async ({ params }) => {
    return findMenuItem(params.slug)
  },
  head: ({ loaderData: item }) => ({
    meta: item
      ? [
          { title: `${item.name} | Menu | ${siteName}` },
          { name: 'description', content: item.story },
          { property: 'og:title', content: `${item.name} | ${siteName}` },
          { property: 'og:description', content: item.description },
          { property: 'og:image', content: item.image },
        ]
      : [],
  }),
  component: MenuDetailPage,
})

function MenuDetailPage() {
  const item = Route.useLoaderData()
  const related = getRelatedMenuItems(item, 3)
  const { items: cartItems, hydrated, addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  const inCartQty = hydrated
    ? (cartItems.find((entry) => entry.slug === item.slug)?.quantity ?? 0)
    : 0

  function handleAddToCart() {
    addItem(
      {
        slug: item.slug,
        name: item.name,
        price: item.price,
        image: item.image,
      },
      quantity,
    )
    setJustAdded(true)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-16">
      <a
        href="/menu"
        className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-olive-700 hover:text-olive-900"
      >
        ← Back to full menu
      </a>

      <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-14">
        <div className="overflow-hidden rounded-[2rem] bg-paper">
          <img
            src={cdn(item.image, 1200)}
            srcSet={`${cdn(item.image, 700)} 700w, ${cdn(item.image, 1200)} 1200w`}
            sizes="(min-width: 1024px) 560px, 100vw"
            alt={item.imageAlt}
            width={1200}
            height={900}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div>
          <p className="rise rise-1 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
            {item.sectionTitle}
          </p>
          <div className="rise rise-2 mt-2 flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="font-display text-4xl leading-tight font-medium text-olive-900 sm:text-5xl">
              {item.name}
            </h1>
            <span className="font-display text-3xl font-medium text-terracotta">
              {formatPrice(item.price)}
            </span>
          </div>

          <div className="rise rise-3 mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-olive-900/15 bg-paper px-3 py-1 text-xs font-semibold text-olive-700">
              Prep time: {item.prepTime}
            </span>
            {item.tags?.map((tag) => (
              <span
                key={tag}
                className={
                  tag === 'Favorite'
                    ? 'rounded-full bg-lemon px-3 py-1 text-xs font-semibold text-olive-900'
                    : 'rounded-full bg-olive-50 px-3 py-1 text-xs font-semibold text-olive-700'
                }
              >
                {tagLabels[tag]}
              </span>
            ))}
          </div>

          <p className="rise rise-4 mt-6 text-lg leading-relaxed text-olive-700">
            {item.story}
          </p>

          <div className="mt-8 rounded-[1.5rem] bg-paper p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center justify-between gap-4 sm:justify-start">
                <span className="text-sm font-semibold text-olive-900">
                  Quantity
                </span>
                <div className="inline-flex items-center gap-1 rounded-full border border-olive-900/15 bg-white p-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => {
                      setJustAdded(false)
                      setQuantity((q) => Math.max(1, q - 1))
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-semibold text-olive-900 hover:bg-olive-50"
                  >
                    −
                  </button>
                  <span className="min-w-8 text-center font-semibold text-olive-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => {
                      setJustAdded(false)
                      setQuantity((q) => Math.min(20, q + 1))
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-semibold text-olive-900 hover:bg-olive-50"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddToCart}
                className="min-h-[48px] flex-1 rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700"
              >
                Add to cart · {formatPrice(item.price * quantity)}
              </button>
            </div>

            {(justAdded || inCartQty > 0) && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-lemon-soft px-4 py-3 text-sm font-medium text-olive-900">
                <span>
                  {justAdded
                    ? `Added ${quantity} × ${item.name} to your cart.`
                    : `Currently in your cart: ${inCartQty}.`}
                </span>
                <a
                  href="/cart"
                  className="font-semibold underline decoration-olive-900/60 underline-offset-4 hover:text-terracotta"
                >
                  View cart & checkout →
                </a>
              </div>
            )}
          </div>

          <dl className="mt-8 space-y-6 border-t border-olive-900/15 pt-8">
            <div>
              <dt className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
                Key ingredients
              </dt>
              <dd className="mt-2.5 flex flex-wrap gap-2">
                {item.ingredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="rounded-full border border-olive-900/10 bg-white/70 px-3 py-1 text-sm text-olive-700"
                  >
                    {ingredient}
                  </span>
                ))}
              </dd>
            </div>

            {item.allergens && item.allergens.length > 0 && (
              <div>
                <dt className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
                  Allergens
                </dt>
                <dd className="mt-1.5 text-sm text-olive-700">
                  Contains: {item.allergens.join(', ')}. Let our kitchen know of
                  any allergies when ordering or booking.
                </dd>
              </div>
            )}

            {item.pairing && (
              <div>
                <dt className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
                  Kitchen pairing
                </dt>
                <dd className="mt-1.5 text-olive-700">{item.pairing}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-olive-900/15 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
                From the kitchen
              </p>
              <h2 className="font-display mt-2 text-3xl font-medium text-olive-900">
                Pair it with
              </h2>
            </div>
            <a
              href="/menu"
              className="font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8"
            >
              See all dishes →
            </a>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((other) => (
              <a
                key={other.slug}
                href={`/menu/${other.slug}`}
                className="group overflow-hidden rounded-[1.5rem] bg-paper transition hover:-translate-y-1 hover:shadow-lg hover:shadow-olive-900/10"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={cdn(other.image, 600)}
                    alt={other.imageAlt}
                    loading="lazy"
                    width={600}
                    height={450}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-medium text-olive-900 group-hover:text-terracotta">
                      {other.name}
                    </h3>
                    <span className="font-semibold text-terracotta">
                      {formatPrice(other.price)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-olive-700">
                    {other.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

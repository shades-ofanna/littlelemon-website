import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import { LemonMark } from '@/components/lemon-mark'
import {
  DELIVERY_FEE,
  getCartTotals,
  readFulfillment,
  writeFulfillment,
  type FulfillmentType,
} from '@/lib/cart'
import { formatPrice } from '@/lib/menu'
import { cdn, contact, siteName } from '@/lib/site'
import { useCart } from '@/lib/use-cart'

export const Route = createFileRoute('/cart')({
  head: () => ({
    meta: [
      { title: `Cart | ${siteName}` },
      {
        name: 'description',
        content:
          'Review your Little Lemon takeaway or delivery order before checkout.',
      },
    ],
  }),
  component: CartPage,
})

function CartPage() {
  const { items, hydrated, count, updateQuantity, removeItem, clear } =
    useCart()
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('pickup')

  useEffect(() => {
    setFulfillment(readFulfillment())
  }, [])

  function handleFulfillmentChange(mode: FulfillmentType) {
    setFulfillment(mode)
    writeFulfillment(mode)
  }

  const totals = getCartTotals(items, fulfillment)

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
            Your order
          </p>
          <h1 className="font-display rise rise-2 text-4xl font-medium text-olive-900 sm:text-5xl">
            Takeaway &amp; delivery cart
          </h1>
        </div>
        {hydrated && count > 0 && (
          <button
            type="button"
            onClick={clear}
            className="text-sm font-semibold text-olive-500 underline decoration-olive-900/20 underline-offset-4 hover:text-terracotta"
          >
            Clear cart
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="mt-12 rounded-[2rem] bg-paper p-8 text-olive-700 sm:p-12">
          Loading your cart…
        </div>
      ) : count === 0 ? (
        <div className="mt-12 rounded-[2rem] bg-paper px-6 py-14 text-center sm:p-16">
          <LemonMark className="mx-auto mb-5 h-14 w-14" />
          <h2 className="font-display text-3xl font-medium text-olive-900">
            Your cart is empty
          </h2>
          <p className="mx-auto mt-3 max-w-md text-olive-700">
            Add mezze, salads, wood-grilled mains, or our lemon olive-oil cake
            from the menu to start your order.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="/menu"
              className="rounded-full bg-olive-900 px-7 py-3.5 font-semibold text-cream transition hover:bg-olive-700"
            >
              Browse the menu
            </a>
            <a
              href="/booking"
              className="rounded-full border border-olive-900/20 px-7 py-3.5 font-semibold text-olive-900 hover:bg-cream"
            >
              Book a table instead
            </a>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-10">
          <section aria-label="Cart items" className="space-y-4">
            {items.map((item) => (
              <article
                key={item.slug}
                className="flex flex-col gap-4 rounded-[1.5rem] border border-olive-900/10 bg-paper p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5"
              >
                <a
                  href={`/menu/${item.slug}`}
                  className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-olive-50 sm:aspect-square sm:h-24 sm:w-24"
                >
                  <img
                    src={cdn(item.image, 400)}
                    alt={item.name}
                    width={400}
                    height={300}
                    className="h-full w-full object-cover"
                  />
                </a>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-xl font-medium text-olive-900">
                      <a
                        href={`/menu/${item.slug}`}
                        className="hover:text-terracotta"
                      >
                        {item.name}
                      </a>
                    </h2>
                    <span className="shrink-0 font-semibold text-terracotta">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-olive-500">
                    {formatPrice(item.price)} each
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-1 rounded-full border border-olive-900/15 bg-white p-1">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(item.slug, item.quantity - 1)
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full text-base font-bold text-olive-900 hover:bg-olive-50"
                      >
                        −
                      </button>
                      <span className="min-w-7 text-center text-sm font-semibold text-olive-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(item.slug, item.quantity + 1)
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full text-base font-bold text-olive-900 hover:bg-olive-50"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug)}
                      className="min-h-[36px] text-sm font-semibold text-olive-500 underline decoration-olive-900/20 underline-offset-4 hover:text-terracotta"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}

            <div className="pt-2">
              <a
                href="/menu"
                className="inline-flex items-center gap-2 font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8 hover:text-terracotta"
              >
                ← Continue browsing menu
              </a>
            </div>
          </section>

          <aside className="rounded-[2rem] bg-olive-900 p-6 text-cream sm:p-8">
            <h2 className="font-display text-2xl font-medium">Order summary</h2>

            <div
              role="radiogroup"
              aria-label="Order fulfillment"
              className="mt-5 grid grid-cols-2 gap-2 rounded-full bg-white/10 p-1"
            >
              {(
                [
                  { id: 'pickup', label: 'Pickup (20m)' },
                  { id: 'delivery', label: 'Delivery' },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={fulfillment === option.id}
                  onClick={() => handleFulfillmentChange(option.id)}
                  className="min-h-[40px] rounded-full px-3 py-2 text-sm font-semibold transition aria-checked:bg-lemon aria-checked:text-olive-900"
                >
                  {option.label}
                </button>
              ))}
            </div>

            <p className="mt-4 text-sm text-olive-200">
              {fulfillment === 'pickup'
                ? `Ready in ~20 minutes at ${contact.street}, ${contact.city}.`
                : `Flat ${formatPrice(DELIVERY_FEE)} Chicago local courier delivery in 35–45 minutes.`}
            </p>

            <dl className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
              <div className="flex justify-between text-olive-200">
                <dt>Subtotal ({count} {count === 1 ? 'item' : 'items'})</dt>
                <dd className="font-medium text-cream">
                  {formatPrice(totals.subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-olive-200">
                <dt>Estimated Chicago tax</dt>
                <dd className="font-medium text-cream">
                  {formatPrice(totals.tax)}
                </dd>
              </div>
              {fulfillment === 'delivery' && (
                <div className="flex justify-between text-olive-200">
                  <dt>Local delivery</dt>
                  <dd className="font-medium text-cream">
                    {formatPrice(totals.deliveryFee)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between border-t border-white/15 pt-3 text-lg font-semibold text-lemon">
                <dt>Total</dt>
                <dd>{formatPrice(totals.total)}</dd>
              </div>
            </dl>

            <a
              href="/checkout"
              className="mt-7 block w-full rounded-full bg-lemon px-6 py-4 text-center font-semibold text-olive-900 transition hover:-translate-y-0.5 hover:bg-lemon-soft"
            >
              Proceed to checkout →
            </a>
          </aside>
        </div>
      )}
    </div>
  )
}

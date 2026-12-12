import { useEffect, useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import { LemonMark } from '@/components/lemon-mark'
import {
  getCartTotals,
  readFulfillment,
  writeFulfillment,
  type CartItem,
  type FulfillmentType,
} from '@/lib/cart'
import { formatPrice } from '@/lib/menu'
import { cdn, contact, siteName } from '@/lib/site'
import { useCart } from '@/lib/use-cart'

export const Route = createFileRoute('/checkout')({
  head: () => ({
    meta: [
      { title: `Checkout | ${siteName}` },
      {
        name: 'description',
        content: 'Complete your Little Lemon takeaway or delivery demo order.',
      },
    ],
  }),
  component: CheckoutPage,
})

type PlacedOrder = {
  orderNumber: string
  fulfillment: FulfillmentType
  customerName: string
  email: string
  address?: string
  notes?: string
  items: CartItem[]
  subtotal: number
  tax: number
  deliveryFee: number
  total: number
}

const fieldClass =
  'mt-1.5 block w-full rounded-xl border border-olive-900/15 bg-white px-4 py-3 text-base text-olive-900 placeholder:text-olive-500/70 transition focus:border-olive-700 focus:ring-2 focus:ring-lemon focus:outline-none'
const labelClass = 'block text-sm font-semibold text-olive-900'

function CheckoutPage() {
  const { items, hydrated, count, clear } = useCart()
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('pickup')
  const [customerName, setCustomerName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null)

  useEffect(() => {
    setFulfillment(readFulfillment())
  }, [])

  function handleFulfillment(mode: FulfillmentType) {
    setFulfillment(mode)
    writeFulfillment(mode)
  }

  function fillDemoDetails() {
    setCustomerName('Alex Papadopoulos')
    setEmail('alex@example.com')
    setPhone('(312) 555-0192')
    if (fulfillment === 'delivery') {
      setAddress('2140 N Halsted St, Apt 3B, Chicago, IL 60614')
    }
    setNotes('Extra lemon wedges and napkins please.')
    setCardNumber('4242 •••• •••• 4242')
    setExpiry('08/28')
    setCvv('424')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (items.length === 0) return

    const totals = getCartTotals(items, fulfillment)
    const orderNumber = `LL-${Math.floor(1000 + Math.random() * 9000)}`
    setPlacedOrder({
      orderNumber,
      fulfillment,
      customerName: customerName.trim(),
      email: email.trim(),
      address: fulfillment === 'delivery' ? address.trim() : undefined,
      notes: notes.trim() || undefined,
      items: [...items],
      ...totals,
    })
    clear()
  }

  const totals = getCartTotals(items, fulfillment)

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 sm:pt-20">
        <div className="rounded-[2rem] bg-paper p-6 shadow-sm sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-lemon px-4 py-1.5 text-xs font-bold tracking-wider text-olive-900 uppercase">
            Demo order confirmed
          </div>
          <h1 className="font-display mt-4 text-3xl font-medium text-olive-900 sm:text-5xl">
            Thank you, {placedOrder.customerName}!
          </h1>
          <p className="mt-3 text-base leading-relaxed text-olive-700 sm:text-lg">
            Order{' '}
            <strong className="text-olive-900">
              {placedOrder.orderNumber}
            </strong>{' '}
            is queued in this local demo.{' '}
            {placedOrder.fulfillment === 'pickup'
              ? `In a live order, your dishes would be ready for pickup in ~20 minutes at ${contact.street}.`
              : `In a live order, our courier would deliver to ${placedOrder.address} in 35–45 minutes.`}
          </p>

          <div className="mt-8 rounded-[1.5rem] border border-olive-900/10 bg-white p-5 sm:p-6">
            <h2 className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
              Receipt summary
            </h2>
            <ul className="mt-4 divide-y divide-olive-900/10">
              {placedOrder.items.map((item) => (
                <li
                  key={item.slug}
                  className="flex items-center justify-between gap-4 py-3 text-sm sm:text-base"
                >
                  <span className="text-olive-900">
                    {item.quantity} × {item.name}
                  </span>
                  <span className="font-semibold text-olive-900">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2 border-t border-olive-900/15 pt-4 text-sm">
              <div className="flex justify-between text-olive-700">
                <dt>Subtotal</dt>
                <dd>{formatPrice(placedOrder.subtotal)}</dd>
              </div>
              <div className="flex justify-between text-olive-700">
                <dt>Estimated tax</dt>
                <dd>{formatPrice(placedOrder.tax)}</dd>
              </div>
              {placedOrder.deliveryFee > 0 && (
                <div className="flex justify-between text-olive-700">
                  <dt>Delivery</dt>
                  <dd>{formatPrice(placedOrder.deliveryFee)}</dd>
                </div>
              )}
              <div className="flex justify-between pt-1 text-base font-bold text-olive-900">
                <dt>Demo total</dt>
                <dd>{formatPrice(placedOrder.total)}</dd>
              </div>
            </dl>
            {placedOrder.notes && (
              <p className="mt-4 rounded-xl bg-olive-50 px-4 py-3 text-sm text-olive-700">
                <strong className="text-olive-900">Kitchen note:</strong>{' '}
                {placedOrder.notes}
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/menu"
              className="rounded-full bg-olive-900 px-7 py-3.5 text-center font-semibold text-cream hover:bg-olive-700"
            >
              Back to menu
            </a>
            <a
              href="/"
              className="rounded-full border border-olive-900/20 px-7 py-3.5 text-center font-semibold text-olive-900 hover:bg-cream"
            >
              Return home
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-16">
      <a
        href="/cart"
        className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-olive-700 hover:text-olive-900"
      >
        ← Back to cart
      </a>

      <p className="rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
        Dummy checkout
      </p>
      <h1 className="font-display rise rise-2 text-4xl font-medium text-olive-900 sm:text-5xl">
        Review &amp; place order
      </h1>
      <div className="mt-4 rounded-2xl border border-lemon bg-lemon-soft/70 px-4 py-3 text-sm text-olive-900">
        <strong>Demo mode:</strong> This is a dummy checkout for testing the
        Little Lemon ordering experience. No real payment is charged or sent to
        a processor.
      </div>

      {!hydrated ? (
        <div className="mt-10 rounded-[2rem] bg-paper p-8 text-olive-700">
          Loading checkout…
        </div>
      ) : count === 0 ? (
        <div className="mt-10 rounded-[2rem] bg-paper px-6 py-14 text-center sm:p-16">
          <LemonMark className="mx-auto mb-5 h-14 w-14" />
          <h2 className="font-display text-3xl font-medium text-olive-900">
            Nothing to check out yet
          </h2>
          <p className="mx-auto mt-3 max-w-md text-olive-700">
            Your cart is empty. Pick a few dishes from our menu first.
          </p>
          <a
            href="/menu"
            className="mt-8 inline-block rounded-full bg-olive-900 px-7 py-3.5 font-semibold text-cream hover:bg-olive-700"
          >
            Browse the menu
          </a>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-10">
          <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-[2rem] bg-paper p-5 sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-medium text-olive-900">
                1. Fulfillment &amp; contact
              </h2>
              <button
                type="button"
                onClick={fillDemoDetails}
                className="rounded-full border border-olive-900/20 bg-white px-4 py-2 text-xs font-semibold text-olive-900 hover:border-olive-900"
              >
                Fill demo details
              </button>
            </div>

            <div
              role="radiogroup"
              aria-label="Order fulfillment method"
              className="grid gap-3 sm:grid-cols-2"
            >
              {(
                [
                  {
                    id: 'pickup',
                    title: 'Restaurant pickup',
                    detail: `Ready in ~20 min · ${contact.street}`,
                  },
                  {
                    id: 'delivery',
                    title: 'Local delivery',
                    detail: 'Chicago delivery in 35–45 min (+$4.99)',
                  },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={fulfillment === option.id}
                  onClick={() => handleFulfillment(option.id)}
                  className="rounded-2xl border border-olive-900/15 bg-white p-4 text-left transition aria-checked:border-olive-900 aria-checked:bg-olive-900 aria-checked:text-cream"
                >
                  <span className="block font-semibold">{option.title}</span>
                  <span className="mt-1 block text-xs opacity-80">
                    {option.detail}
                  </span>
                </button>
              ))}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                Full name
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Papadopoulos"
                  autoComplete="name"
                  className={fieldClass}
                />
              </label>
              <label className={labelClass}>
                Email for receipt
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  autoComplete="email"
                  className={fieldClass}
                />
              </label>
              <label className={labelClass}>
                Mobile phone
                <input
                  required
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(312) 555-0192"
                  autoComplete="tel"
                  className={fieldClass}
                />
              </label>
              {fulfillment === 'delivery' && (
                <label className={labelClass}>
                  Delivery street address
                  <input
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="2140 N Halsted St, Apt 3B"
                    autoComplete="street-address"
                    className={fieldClass}
                  />
                </label>
              )}
            </div>

            <label className={labelClass}>
              Kitchen or delivery notes{' '}
              <span className="font-normal text-olive-500">(optional)</span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Allergies, extra pita, buzzer code…"
                className={fieldClass}
              />
            </label>

            <div className="border-t border-olive-900/15 pt-6">
              <h2 className="font-display text-2xl font-medium text-olive-900">
                2. Demo payment details
              </h2>
              <p className="mt-1 text-sm text-olive-500">
                Enter any placeholder values (or tap “Fill demo details” above).
              </p>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className={`${labelClass} sm:col-span-2`}>
                  Test card number
                  <input
                    required
                    inputMode="numeric"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4242 4242 4242 4242"
                    className={fieldClass}
                  />
                </label>
                <label className={labelClass}>
                  Expiry (MM/YY)
                  <input
                    required
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    placeholder="08/28"
                    className={fieldClass}
                  />
                </label>
                <label className={labelClass}>
                  Security code (CVV)
                  <input
                    required
                    inputMode="numeric"
                    maxLength={4}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    placeholder="424"
                    className={fieldClass}
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="min-h-[52px] w-full rounded-full bg-olive-900 px-8 py-4 text-base font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700"
            >
              Place demo order · {formatPrice(totals.total)}
            </button>
          </form>

          <aside className="rounded-[2rem] bg-olive-900 p-6 text-cream sm:p-8">
            <h2 className="font-display text-2xl font-medium">In your bag</h2>
            <ul className="mt-5 divide-y divide-white/10">
              {items.map((item) => (
                <li
                  key={item.slug}
                  className="flex items-center gap-3.5 py-3.5"
                >
                  <img
                    src={cdn(item.image, 160)}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-cream">
                      {item.name}
                    </p>
                    <p className="text-xs text-olive-200">
                      Qty {item.quantity} × {formatPrice(item.price)}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold text-olive-50">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-sm">
              <div className="flex justify-between text-olive-200">
                <dt>Subtotal</dt>
                <dd>{formatPrice(totals.subtotal)}</dd>
              </div>
              <div className="flex justify-between text-olive-200">
                <dt>Estimated tax</dt>
                <dd>{formatPrice(totals.tax)}</dd>
              </div>
              {fulfillment === 'delivery' && (
                <div className="flex justify-between text-olive-200">
                  <dt>Local delivery</dt>
                  <dd>{formatPrice(totals.deliveryFee)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-white/15 pt-3 text-lg font-semibold text-lemon">
                <dt>Total</dt>
                <dd>{formatPrice(totals.total)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </div>
  )
}

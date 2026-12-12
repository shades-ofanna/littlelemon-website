import { useRouterState } from '@tanstack/react-router'

import { getCartTotals } from '@/lib/cart'
import { formatPrice } from '@/lib/menu'
import { useCart } from '@/lib/use-cart'

export function MobileCartBar() {
  const { items, hydrated, count } = useCart()
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  if (
    !hydrated ||
    count === 0 ||
    pathname === '/cart' ||
    pathname === '/checkout'
  ) {
    return null
  }

  const { subtotal } = getCartTotals(items)

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 px-4 md:hidden">
      <a
        href="/cart"
        className="pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-4 rounded-full bg-olive-900 px-5 py-3.5 text-cream shadow-xl shadow-olive-900/25 ring-1 ring-white/10 transition active:scale-[0.99]"
      >
        <span className="flex items-center gap-2.5 text-sm font-semibold">
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-lemon px-1.5 text-xs font-bold text-olive-900">
            {count}
          </span>
          <span>
            {count === 1 ? '1 item in cart' : `${count} items in cart`}
          </span>
        </span>
        <span className="text-sm font-semibold text-lemon">
          {formatPrice(subtotal)} · View cart →
        </span>
      </a>
    </div>
  )
}

import { z } from 'zod'

export const CART_STORAGE_KEY = 'little-lemon-cart-v1'
export const FULFILLMENT_STORAGE_KEY = 'little-lemon-fulfillment-v1'
export const CART_UPDATED_EVENT = 'little-lemon:cart-updated'
export const TAX_RATE = 0.1025
export const DELIVERY_FEE = 4.99

const cartItemSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  price: z.number().nonnegative(),
  image: z.string().min(1),
  quantity: z.number().int().positive(),
})

const cartSchema = z.array(cartItemSchema)

export type CartItem = z.infer<typeof cartItemSchema>
export type FulfillmentType = 'pickup' | 'delivery'

export function parseCart(raw: string | null): CartItem[] {
  if (!raw) return []
  try {
    const parsed = cartSchema.safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : []
  } catch {
    return []
  }
}

export function readCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  return parseCart(window.localStorage.getItem(CART_STORAGE_KEY))
}

export function writeCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  window.dispatchEvent(new CustomEvent(CART_UPDATED_EVENT))
}

export function addItemToCartList(
  items: readonly CartItem[],
  item: Omit<CartItem, 'quantity'>,
  quantity = 1,
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity))
  const existing = items.find((entry) => entry.slug === item.slug)
  if (existing) {
    return items.map((entry) =>
      entry.slug === item.slug
        ? { ...entry, quantity: entry.quantity + safeQty }
        : entry,
    )
  }
  return [...items, { ...item, quantity: safeQty }]
}

export function updateItemQuantityInList(
  items: readonly CartItem[],
  slug: string,
  quantity: number,
): CartItem[] {
  const safeQty = Math.floor(quantity)
  if (safeQty <= 0) {
    return items.filter((entry) => entry.slug !== slug)
  }
  return items.map((entry) =>
    entry.slug === slug ? { ...entry, quantity: safeQty } : entry,
  )
}

export function addToCart(
  item: Omit<CartItem, 'quantity'>,
  quantity = 1,
): CartItem[] {
  const next = addItemToCartList(readCart(), item, quantity)
  writeCart(next)
  return next
}

export function updateCartQuantity(slug: string, quantity: number): CartItem[] {
  const next = updateItemQuantityInList(readCart(), slug, quantity)
  writeCart(next)
  return next
}

export function removeFromCart(slug: string): CartItem[] {
  const next = readCart().filter((entry) => entry.slug !== slug)
  writeCart(next)
  return next
}

export function clearCart(): CartItem[] {
  writeCart([])
  return []
}

export function readFulfillment(): FulfillmentType {
  if (typeof window === 'undefined') return 'pickup'
  const stored = window.localStorage.getItem(FULFILLMENT_STORAGE_KEY)
  return stored === 'delivery' ? 'delivery' : 'pickup'
}

export function writeFulfillment(mode: FulfillmentType): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(FULFILLMENT_STORAGE_KEY, mode)
}

export function getCartCount(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

export function getCartTotals(
  items: readonly CartItem[],
  fulfillment: FulfillmentType = 'pickup',
) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100
  const deliveryFee =
    fulfillment === 'delivery' && subtotal > 0 ? DELIVERY_FEE : 0
  const total = Math.round((subtotal + tax + deliveryFee) * 100) / 100
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    tax,
    deliveryFee,
    total,
  }
}

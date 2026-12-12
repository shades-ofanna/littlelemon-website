import { describe, expect, it } from 'vitest'

import {
  addItemToCartList,
  DELIVERY_FEE,
  getCartCount,
  getCartTotals,
  parseCart,
  TAX_RATE,
  updateItemQuantityInList,
  type CartItem,
} from './cart'

const salad: Omit<CartItem, 'quantity'> = {
  slug: 'greek-salad',
  name: 'Greek Salad',
  price: 12.99,
  image: '/img/greek-salad.png',
}

const cake: Omit<CartItem, 'quantity'> = {
  slug: 'lemon-olive-oil-cake',
  name: 'Lemon Olive-Oil Cake',
  price: 6.5,
  image: '/img/lemon-dessert.png',
}

describe('cart helpers', () => {
  it('parses valid cart JSON and falls back cleanly on invalid payloads', () => {
    expect(parseCart(null)).toEqual([])
    expect(parseCart('not-json')).toEqual([])
    expect(parseCart('[{"slug":"","quantity":0}]')).toEqual([])

    const raw = JSON.stringify([{ ...salad, quantity: 2 }])
    expect(parseCart(raw)).toEqual([{ ...salad, quantity: 2 }])
  })

  it('adds items and increments existing quantities', () => {
    let items: CartItem[] = []
    items = addItemToCartList(items, salad, 1)
    items = addItemToCartList(items, salad, 2)
    items = addItemToCartList(items, cake, 1)

    expect(items).toEqual([
      { ...salad, quantity: 3 },
      { ...cake, quantity: 1 },
    ])
    expect(getCartCount(items)).toBe(4)
  })

  it('updates item quantities and removes items at zero or below', () => {
    const items = [{ ...salad, quantity: 2 }, { ...cake, quantity: 1 }]

    expect(updateItemQuantityInList(items, salad.slug, 5)).toEqual([
      { ...salad, quantity: 5 },
      { ...cake, quantity: 1 },
    ])
    expect(updateItemQuantityInList(items, cake.slug, 0)).toEqual([
      { ...salad, quantity: 2 },
    ])
  })

  it('computes pickup and delivery totals accurately', () => {
    const items = [{ ...salad, quantity: 2 }, { ...cake, quantity: 1 }]
    const expectedSubtotal = 32.48
    const expectedTax = Math.round(expectedSubtotal * TAX_RATE * 100) / 100

    expect(getCartTotals(items, 'pickup')).toEqual({
      subtotal: expectedSubtotal,
      tax: expectedTax,
      deliveryFee: 0,
      total: Math.round((expectedSubtotal + expectedTax) * 100) / 100,
    })

    expect(getCartTotals(items, 'delivery')).toEqual({
      subtotal: expectedSubtotal,
      tax: expectedTax,
      deliveryFee: DELIVERY_FEE,
      total:
        Math.round((expectedSubtotal + expectedTax + DELIVERY_FEE) * 100) / 100,
    })

    expect(getCartTotals([], 'delivery')).toEqual({
      subtotal: 0,
      tax: 0,
      deliveryFee: 0,
      total: 0,
    })
  })
})

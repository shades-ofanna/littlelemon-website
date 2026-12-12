import { useEffect, useState } from 'react'

import {
  CART_STORAGE_KEY,
  CART_UPDATED_EVENT,
  addToCart,
  clearCart,
  getCartCount,
  readCart,
  removeFromCart,
  updateCartQuantity,
  type CartItem,
} from '@/lib/cart'

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const sync = () => setItems(readCart())
    sync()
    setHydrated(true)

    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) sync()
    }

    window.addEventListener(CART_UPDATED_EVENT, sync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, sync)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  return {
    items,
    hydrated,
    count: getCartCount(items),
    addItem: addToCart,
    updateQuantity: updateCartQuantity,
    removeItem: removeFromCart,
    clear: clearCart,
  }
}

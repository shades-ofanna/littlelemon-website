import { isNotFound } from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'

import {
  allMenuItems,
  featuredDishes,
  findMenuItem,
  getRelatedMenuItems,
} from './menu'

describe('menu catalog', () => {
  it('assigns unique slugs to every menu item and links all featured dishes', () => {
    const slugs = allMenuItems.map((item) => item.slug)
    expect(new Set(slugs).size).toBe(slugs.length)

    for (const featured of featuredDishes) {
      expect(slugs).toContain(featured.slug)
    }
  })

  it('finds an existing dish by slug and throws notFound for unknown slugs', () => {
    const dish = findMenuItem('greek-salad')
    expect(dish.name).toBe('Greek Salad')
    expect(dish.sectionId).toBe('salads')

    try {
      findMenuItem('does-not-exist')
      expect.fail('Expected a not-found result')
    } catch (error) {
      expect(isNotFound(error)).toBe(true)
    }
  })

  it('returns related dishes excluding the current dish', () => {
    const dish = findMenuItem('greek-salad')
    const related = getRelatedMenuItems(dish, 3)

    expect(related.length).toBe(3)
    expect(related.every((entry) => entry.slug !== dish.slug)).toBe(true)
  })
})

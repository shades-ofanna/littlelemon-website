export type MenuTag = 'V' | 'VG' | 'GF' | 'Spicy' | 'Favorite'

export type MenuItem = {
  name: string
  description: string
  price: number
  tags?: MenuTag[]
}

export type MenuSection = {
  id: string
  title: string
  blurb: string
  items: MenuItem[]
}

export const tagLabels: Record<MenuTag, string> = {
  V: 'Vegetarian',
  VG: 'Vegan',
  GF: 'Gluten-free',
  Spicy: 'Spicy',
  Favorite: 'House favorite',
}

export const featuredDishes = [
  {
    name: 'Greek Salad',
    price: 12.99,
    image: '/img/greek-salad.png',
    description:
      'Crisp lettuce, peppers, olives and creamy feta, finished with garlic and rosemary croutons.',
  },
  {
    name: 'Bruschetta',
    price: 7.99,
    image: '/img/bruschetta.png',
    description:
      'Grilled sourdough rubbed with garlic, piled with heirloom tomatoes, basil and good olive oil.',
  },
  {
    name: 'Lemon Olive-Oil Cake',
    price: 6.5,
    image: '/img/lemon-dessert.png',
    description:
      'Our grandmother’s recipe: a tender crumb, candied zest and a whisper of thyme syrup.',
  },
]

export const menu: MenuSection[] = [
  {
    id: 'starters',
    title: 'Starters',
    blurb: 'Small plates for sharing, or not.',
    items: [
      {
        name: 'Bruschetta',
        description: 'Grilled sourdough, garlic, heirloom tomato, basil.',
        price: 7.99,
        tags: ['VG'],
      },
      {
        name: 'Hummus & Warm Pita',
        description: 'Whipped chickpea, tahini, Aleppo oil, za’atar pita.',
        price: 8.5,
        tags: ['VG'],
      },
      {
        name: 'Grilled Halloumi',
        description: 'Honey, lemon, toasted sesame and mint.',
        price: 10.5,
        tags: ['V', 'GF'],
      },
      {
        name: 'Crispy Calamari',
        description: 'Lemon aioli, pickled chili, parsley.',
        price: 13,
        tags: ['Favorite'],
      },
      {
        name: 'Spanakopita',
        description: 'Spinach and feta in hand-rolled filo.',
        price: 9.5,
        tags: ['V'],
      },
    ],
  },
  {
    id: 'salads',
    title: 'Salads',
    blurb: 'Market produce, dressed simply.',
    items: [
      {
        name: 'Greek Salad',
        description: 'Lettuce, peppers, olives, feta, rosemary croutons.',
        price: 12.99,
        tags: ['V', 'Favorite'],
      },
      {
        name: 'Fattoush',
        description:
          'Cucumber, radish, sumac, crisp pita, pomegranate molasses.',
        price: 11.5,
        tags: ['VG'],
      },
      {
        name: 'Citrus & Fennel',
        description: 'Shaved fennel, blood orange, olives, mint.',
        price: 11,
        tags: ['VG', 'GF'],
      },
    ],
  },
  {
    id: 'mains',
    title: 'Mains',
    blurb: 'From the grill and the wood oven.',
    items: [
      {
        name: 'Grilled Sea Bream',
        description: 'Whole fish, charred lemon, capers, crushed potatoes.',
        price: 28,
        tags: ['GF', 'Favorite'],
      },
      {
        name: 'Lamb Kofta',
        description: 'Spiced lamb skewers, tzatziki, pickled onion, flatbread.',
        price: 24,
      },
      {
        name: 'Chicken Souvlaki',
        description: 'Lemon-oregano chicken, lemon rice, village salad.',
        price: 21,
        tags: ['GF'],
      },
      {
        name: 'Shakshuka Pasta',
        description: 'Bucatini, slow-cooked pepper and tomato, feta, harissa.',
        price: 19,
        tags: ['V', 'Spicy'],
      },
      {
        name: 'Roasted Cauliflower',
        description: 'Tahini, golden raisins, pine nuts, soft herbs.',
        price: 18,
        tags: ['VG', 'GF'],
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    blurb: 'A sweet finish, with lemon of course.',
    items: [
      {
        name: 'Lemon Olive-Oil Cake',
        description: 'Candied zest, thyme syrup, crème fraîche.',
        price: 6.5,
        tags: ['V', 'Favorite'],
      },
      {
        name: 'Baklava',
        description: 'Walnut, pistachio, orange-blossom honey.',
        price: 7,
        tags: ['V'],
      },
      {
        name: 'Yogurt Panna Cotta',
        description: 'Greek yogurt, roasted figs, sesame brittle.',
        price: 7.5,
        tags: ['V', 'GF'],
      },
    ],
  },
  {
    id: 'drinks',
    title: 'Drinks',
    blurb: 'House lemonades, cocktails and Mediterranean wines.',
    items: [
      {
        name: 'Little Lemonade',
        description: 'Fresh-squeezed, mint and a pinch of sea salt.',
        price: 5,
        tags: ['Favorite'],
      },
      {
        name: 'Limoncello Spritz',
        description: 'House limoncello, prosecco, soda.',
        price: 12,
      },
      {
        name: 'Assyrtiko, Santorini',
        description: 'Mineral, citrusy Greek white, by the glass.',
        price: 13,
      },
      {
        name: 'Greek Coffee',
        description: 'Slow-brewed in a briki, served with loukoumi.',
        price: 4.5,
      },
    ],
  },
]

export const formatPrice = (price: number) => `$${price.toFixed(2)}`

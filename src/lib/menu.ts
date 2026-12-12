import { notFound } from '@tanstack/react-router'

export type MenuTag = 'V' | 'VG' | 'GF' | 'Spicy' | 'Favorite'

export type MenuItem = {
  slug: string
  name: string
  description: string
  story: string
  price: number
  image: string
  imageAlt: string
  tags?: MenuTag[]
  ingredients: string[]
  allergens?: string[]
  prepTime: string
  pairing?: string
}

export type MenuSection = {
  id: string
  title: string
  blurb: string
  items: MenuItem[]
}

export type MenuItemWithSection = MenuItem & {
  sectionId: string
  sectionTitle: string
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
    slug: 'greek-salad',
    name: 'Greek Salad',
    price: 12.99,
    image: '/img/greek-salad.png',
    description:
      'Crisp lettuce, peppers, olives and creamy feta, finished with garlic and rosemary croutons.',
  },
  {
    slug: 'bruschetta',
    name: 'Bruschetta',
    price: 7.99,
    image: '/img/bruschetta.png',
    description:
      'Grilled sourdough rubbed with garlic, piled with heirloom tomatoes, basil and good olive oil.',
  },
  {
    slug: 'lemon-olive-oil-cake',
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
        slug: 'bruschetta',
        name: 'Bruschetta',
        description: 'Grilled sourdough, garlic, heirloom tomato, basil.',
        story:
          'Thick slices of rustic sourdough blistered over wood charcoal, rubbed while hot with raw garlic and finished with sweet summer tomatoes, torn basil and cold-pressed Koroneiki olive oil.',
        price: 7.99,
        image: '/img/bruschetta.png',
        imageAlt:
          'Grilled sourdough bruschetta topped with heirloom tomatoes and fresh basil',
        tags: ['VG'],
        ingredients: [
          'Country sourdough',
          'Heirloom tomatoes',
          'Roasted & raw garlic',
          'Sweet basil',
          'Koroneiki extra-virgin olive oil',
          'Flaky sea salt',
        ],
        allergens: ['Wheat / Gluten'],
        prepTime: '10 min',
        pairing: 'Pairs bright and clean with Little Lemonade or Assyrtiko.',
      },
      {
        slug: 'hummus-warm-pita',
        name: 'Hummus & Warm Pita',
        description: 'Whipped chickpea, tahini, Aleppo oil, za’atar pita.',
        story:
          'Dried chickpeas simmered slowly with bay leaf, whipped warm with roasted sesame tahini and fresh lemon juice until silky, then pooled with smoky Aleppo chili oil beside blistered za’atar pita.',
        price: 8.5,
        image: '/img/blog-market.png',
        imageAlt: 'Fresh Mediterranean market ingredients and herbs',
        tags: ['VG'],
        ingredients: [
          'Chickpeas',
          'Roasted sesame tahini',
          'Fresh lemon juice',
          'Aleppo pepper oil',
          'Za’atar flatbread',
        ],
        allergens: ['Sesame', 'Wheat / Gluten'],
        prepTime: '8 min',
        pairing: 'Ideal with Crisp Pita and a glass of chilled Assyrtiko.',
      },
      {
        slug: 'grilled-halloumi',
        name: 'Grilled Halloumi',
        description: 'Honey, lemon, toasted sesame and mint.',
        story:
          'Cypriot sheep-and-goat milk halloumi seared on the flat top until golden and squeaky, drizzled immediately with wildflower honey, fresh lemon juice, toasted sesame and garden mint.',
        price: 10.5,
        image: '/img/interior.png',
        imageAlt: 'Sunlit dining room table at Little Lemon',
        tags: ['V', 'GF'],
        ingredients: [
          'Cypriot halloumi',
          'Wildflower honey',
          'Lemon juice & zest',
          'Toasted sesame seeds',
          'Fresh mint',
        ],
        allergens: ['Dairy', 'Sesame'],
        prepTime: '10 min',
        pairing: 'Delicious alongside Limoncello Spritz.',
      },
      {
        slug: 'crispy-calamari',
        name: 'Crispy Calamari',
        description: 'Lemon aioli, pickled chili, parsley.',
        story:
          'Tender squid rings lightly dusted in semolina and fried crisp to order, tossed with pickled Fresno chilies and flat-leaf parsley, served with bright lemon-garlic aioli.',
        price: 13,
        image: '/img/grilled-fish.png',
        imageAlt: 'Mediterranean seafood dish garnished with charred lemon',
        tags: ['Favorite'],
        ingredients: [
          'Wild squid',
          'Semolina flour',
          'Pickled Fresno chili',
          'Lemon-garlic aioli',
          'Flat-leaf parsley',
        ],
        allergens: ['Shellfish', 'Wheat / Gluten', 'Egg'],
        prepTime: '12 min',
        pairing: 'A natural match for Assyrtiko, Santorini.',
      },
      {
        slug: 'spanakopita',
        name: 'Spanakopita',
        description: 'Spinach and feta in hand-rolled filo.',
        story:
          'Crisp, shattering layers of olive-oil brushed filo wrapped around baby spinach, dill, scallions and barrel-aged Greek feta, baked golden in small batches all evening.',
        price: 9.5,
        image: '/img/blog-kitchen.png',
        imageAlt: 'Warm savory plates prepared in the Little Lemon kitchen',
        tags: ['V'],
        ingredients: [
          'Hand-rolled filo pastry',
          'Baby spinach',
          'Barrel-aged feta',
          'Fresh dill & scallions',
          'Extra-virgin olive oil',
        ],
        allergens: ['Dairy', 'Wheat / Gluten'],
        prepTime: '14 min',
        pairing: 'Try it with Greek Salad for a classic light meal.',
      },
    ],
  },
  {
    id: 'salads',
    title: 'Salads',
    blurb: 'Market produce, dressed simply.',
    items: [
      {
        slug: 'greek-salad',
        name: 'Greek Salad',
        description: 'Lettuce, peppers, olives, feta, rosemary croutons.',
        story:
          'Our signature Chicago-style Greek salad built around crisp romaine, sweet bell peppers, Kalamata olives, creamy feta and warm rosemary-garlic croutons tossed in lemon-oregano vinaigrette.',
        price: 12.99,
        image: '/img/greek-salad.png',
        imageAlt:
          'Greek Salad with crisp lettuce, peppers, olives, feta and rosemary croutons',
        tags: ['V', 'Favorite'],
        ingredients: [
          'Crisp romaine & cucumbers',
          'Sweet bell peppers',
          'Kalamata olives',
          'Hill Dairy feta',
          'Rosemary-garlic croutons',
          'Lemon-oregano vinaigrette',
        ],
        allergens: ['Dairy', 'Wheat / Gluten'],
        prepTime: '8 min',
        pairing: 'Add Chicken Souvlaki or enjoy with Bruschetta.',
      },
      {
        slug: 'fattoush',
        name: 'Fattoush',
        description:
          'Cucumber, radish, sumac, crisp pita, pomegranate molasses.',
        story:
          'Crunchy Persian cucumbers, peppery red radishes, garden herbs and shards of toasted pita tossed in a tart pomegranate molasses and sumac dressing.',
        price: 11.5,
        image: '/img/blog-market.png',
        imageAlt: 'Fresh cucumbers, herbs and market vegetables',
        tags: ['VG'],
        ingredients: [
          'Persian cucumber',
          'Red radish',
          'Toasted pita chips',
          'Sumac',
          'Pomegranate molasses',
          'Mint & parsley',
        ],
        allergens: ['Wheat / Gluten'],
        prepTime: '8 min',
        pairing: 'Pairs wonderfully with Lamb Kofta.',
      },
      {
        slug: 'citrus-fennel',
        name: 'Citrus & Fennel',
        description: 'Shaved fennel, blood orange, olives, mint.',
        story:
          'Paper-thin fennel bulb, segmented blood orange, Castelvetrano olives and fennel fronds dressed lightly with cold-pressed olive oil and flaky sea salt.',
        price: 11,
        image: '/img/greek-salad.png',
        imageAlt: 'Bright seasonal Mediterranean salad',
        tags: ['VG', 'GF'],
        ingredients: [
          'Shaved fennel bulb',
          'Blood orange',
          'Castelvetrano olives',
          'Fresh mint',
          'Koroneiki olive oil',
        ],
        prepTime: '8 min',
        pairing: 'Refreshes the palate alongside Grilled Sea Bream.',
      },
    ],
  },
  {
    id: 'mains',
    title: 'Mains',
    blurb: 'From the grill and the wood oven.',
    items: [
      {
        slug: 'grilled-sea-bream',
        name: 'Grilled Sea Bream',
        description: 'Whole fish, charred lemon, capers, crushed potatoes.',
        story:
          'Whole Mediterranean sea bream scored, stuffed with thyme and lemon slices, and roasted over hot coals until the skin blisters. Finished with fried capers, olive oil and lemon-crushed potatoes.',
        price: 28,
        image: '/img/grilled-fish.png',
        imageAlt:
          'Whole grilled sea bream with charred lemon, capers and crushed potatoes',
        tags: ['GF', 'Favorite'],
        ingredients: [
          'Whole Mediterranean sea bream',
          'Charred lemon',
          'Crispy capers',
          'Yukon gold crushed potatoes',
          'Fresh thyme & parsley',
        ],
        allergens: ['Fish'],
        prepTime: '22 min',
        pairing: 'Best enjoyed with a crisp glass of Assyrtiko, Santorini.',
      },
      {
        slug: 'lamb-kofta',
        name: 'Lamb Kofta',
        description: 'Spiced lamb skewers, tzatziki, pickled onion, flatbread.',
        story:
          'Hand-minced lamb seasoned with cumin, coriander, smoked paprika and mint, grilled over open flame and served on warm flatbread with cool cucumber tzatziki and pickled red onions.',
        price: 24,
        image: '/img/blog-kitchen.png',
        imageAlt: 'Chef plating spiced lamb kofta skewers with tzatziki',
        ingredients: [
          'Grass-fed lamb',
          'Cumin, coriander & mint',
          'Cucumber-dill tzatziki',
          'Pickled red onion',
          'Wood-fired flatbread',
        ],
        allergens: ['Dairy', 'Wheat / Gluten'],
        prepTime: '18 min',
        pairing: 'Pair with Fattoush and Little Lemonade.',
      },
      {
        slug: 'chicken-souvlaki',
        name: 'Chicken Souvlaki',
        description: 'Lemon-oregano chicken, lemon rice, village salad.',
        story:
          'Free-range chicken thighs marinated overnight in lemon juice, wild Greek oregano and garlic, char-grilled on skewers and plated with fluffy lemon pilaf and tomato-cucumber salad.',
        price: 21,
        image: '/img/hero.png',
        imageAlt: 'Mediterranean grilled platter with herbs and lemon',
        tags: ['GF'],
        ingredients: [
          'Marinated chicken thighs',
          'Wild Greek oregano',
          'Lemon herb rice',
          'Tomato & cucumber salad',
          'Olive oil',
        ],
        prepTime: '18 min',
        pairing: 'Pairs great with Hummus & Warm Pita.',
      },
      {
        slug: 'shakshuka-pasta',
        name: 'Shakshuka Pasta',
        description: 'Bucatini, slow-cooked pepper and tomato, feta, harissa.',
        story:
          'Bronze-die bucatini tossed in a smoky roasted-pepper and tomato sauce spiked with house harissa, finished with crumbled warm feta and torn basil.',
        price: 19,
        image: '/img/bruschetta.png',
        imageAlt: 'Rich tomato and herb dish in terracotta hues',
        tags: ['V', 'Spicy'],
        ingredients: [
          'Bronze-die bucatini',
          'Slow-cooked red peppers & tomatoes',
          'House harissa',
          'Crumbled feta',
          'Fresh basil',
        ],
        allergens: ['Wheat / Gluten', 'Dairy'],
        prepTime: '16 min',
        pairing: 'Balance the heat with a cold Little Lemonade.',
      },
      {
        slug: 'roasted-cauliflower',
        name: 'Roasted Cauliflower',
        description: 'Tahini, golden raisins, pine nuts, soft herbs.',
        story:
          'Thick wood-roasted cauliflower steaks caramelized in the oven, plated over garlicky lemon-tahini sauce and showered with plump golden raisins, toasted pine nuts and soft herbs.',
        price: 18,
        image: '/img/blog-market.png',
        imageAlt: 'Market produce with fresh herbs and lemon',
        tags: ['VG', 'GF'],
        ingredients: [
          'Wood-roasted cauliflower',
          'Lemon-tahini sauce',
          'Golden raisins',
          'Toasted pine nuts',
          'Dill, parsley & cilantro',
        ],
        allergens: ['Sesame', 'Tree nuts (pine nuts)'],
        prepTime: '18 min',
        pairing: 'Wonderful with Citrus & Fennel salad.',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    blurb: 'A sweet finish, with lemon of course.',
    items: [
      {
        slug: 'lemon-olive-oil-cake',
        name: 'Lemon Olive-Oil Cake',
        description: 'Candied zest, thyme syrup, crème fraîche.',
        story:
          'Passed down in our grandmother’s handwritten notebook. Made with fruity extra-virgin olive oil, Greek yogurt and three whole zested lemons, soaked warm in thyme syrup and served with cool crème fraîche.',
        price: 6.5,
        image: '/img/lemon-dessert.png',
        imageAlt:
          'Slice of Little Lemon olive-oil cake with candied lemon zest',
        tags: ['V', 'Favorite'],
        ingredients: [
          'Extra-virgin olive oil',
          'Fresh lemon juice & candied zest',
          'Greek yogurt',
          'Thyme simple syrup',
          'Crème fraîche',
        ],
        allergens: ['Wheat / Gluten', 'Egg', 'Dairy'],
        prepTime: '5 min',
        pairing: 'Traditionally served with a hot cup of Greek Coffee.',
      },
      {
        slug: 'baklava',
        name: 'Baklava',
        description: 'Walnut, pistachio, orange-blossom honey.',
        story:
          'Forty delicate sheets of crisp filo layered with toasted walnuts, bright green pistachios, cinnamon and clove, steeped in fragrant orange-blossom honey syrup.',
        price: 7,
        image: '/img/lemon-dessert.png',
        imageAlt: 'Golden Mediterranean pastry dessert',
        tags: ['V'],
        ingredients: [
          'Filo pastry',
          'Toasted walnuts & pistachios',
          'Orange-blossom honey',
          'Cinnamon & clove',
          'Cultured butter',
        ],
        allergens: ['Tree nuts', 'Wheat / Gluten', 'Dairy'],
        prepTime: '5 min',
        pairing: 'A classic companion to Greek Coffee.',
      },
      {
        slug: 'yogurt-panna-cotta',
        name: 'Yogurt Panna Cotta',
        description: 'Greek yogurt, roasted figs, sesame brittle.',
        story:
          'Tangy strained Greek yogurt set lightly with cream and vanilla bean, topped with honey-roasted figs and a crisp shard of toasted sesame brittle.',
        price: 7.5,
        image: '/img/interior.png',
        imageAlt: 'Creamy dessert served at Little Lemon',
        tags: ['V', 'GF'],
        ingredients: [
          'Strained Greek yogurt',
          'Sweet cream & vanilla bean',
          'Honey-roasted figs',
          'Sesame brittle',
        ],
        allergens: ['Dairy', 'Sesame'],
        prepTime: '5 min',
        pairing: 'Lovely alongside Limoncello Spritz.',
      },
    ],
  },
  {
    id: 'drinks',
    title: 'Drinks',
    blurb: 'House lemonades, cocktails and Mediterranean wines.',
    items: [
      {
        slug: 'little-lemonade',
        name: 'Little Lemonade',
        description: 'Fresh-squeezed, mint and a pinch of sea salt.',
        story:
          'Pressed to order from bright Meyer and Eureka lemons, muddled lightly with farm-grown mint and balanced with raw cane syrup and a pinch of flaky sea salt.',
        price: 5,
        image: '/img/lemon-dessert.png',
        imageAlt: 'Fresh house-made lemonade with mint and lemon',
        tags: ['VG', 'GF', 'Favorite'],
        ingredients: [
          'Fresh-pressed lemon juice',
          'Garden mint',
          'Raw cane syrup',
          'Sea salt',
          'Sparkling or still water',
        ],
        prepTime: '4 min',
        pairing: 'Brightens up every plate on the table.',
      },
      {
        slug: 'limoncello-spritz',
        name: 'Limoncello Spritz',
        description: 'House limoncello, prosecco, soda.',
        story:
          'Our house-infused organic lemon peel limoncello topped with dry Italian prosecco, club soda and a fragrant lemon twist over plenty of ice.',
        price: 12,
        image: '/img/interior.png',
        imageAlt: 'Sunlit dining room bar pour at Little Lemon',
        tags: ['VG', 'GF'],
        ingredients: [
          'House lemon-peel limoncello',
          'Dry prosecco',
          'Soda water',
          'Fresh lemon twist',
        ],
        prepTime: '4 min',
        pairing: 'Our favorite aperitivo with Grilled Halloumi.',
      },
      {
        slug: 'assyrtiko-santorini',
        name: 'Assyrtiko, Santorini',
        description: 'Mineral, citrusy Greek white, by the glass.',
        story:
          'Grown in volcanic ash soils on Santorini, this crisp white pours with bright lime blossom, sea spray minerality and vibrant acidity.',
        price: 13,
        image: '/img/grilled-fish.png',
        imageAlt: 'Mediterranean seafood and citrus pairing',
        tags: ['VG', 'GF'],
        ingredients: ['100% Assyrtiko grapes (Santorini, Greece)'],
        allergens: ['Sulfites'],
        prepTime: '3 min',
        pairing: 'Built for Grilled Sea Bream and Crispy Calamari.',
      },
      {
        slug: 'greek-coffee',
        name: 'Greek Coffee',
        description: 'Slow-brewed in a briki, served with loukoumi.',
        story:
          'Finely ground dark-roast Arabica coffee simmered slowly in a copper briki until a thick velvety foam rises, served hot with a cube of rosewater loukoumi.',
        price: 4.5,
        image: '/img/blog-kitchen.png',
        imageAlt: 'Warm Little Lemon kitchen hospitality',
        tags: ['VG', 'GF'],
        ingredients: [
          'Finely ground dark-roast coffee',
          'Filtered water',
          'Rosewater loukoumi',
        ],
        prepTime: '6 min',
        pairing: 'An essential finish with Lemon Olive-Oil Cake or Baklava.',
      },
    ],
  },
]

export const allMenuItems: MenuItemWithSection[] = menu.flatMap((section) =>
  section.items.map((item) => ({
    ...item,
    sectionId: section.id,
    sectionTitle: section.title,
  })),
)

export function findMenuItem(slug: string): MenuItemWithSection {
  const item = allMenuItems.find((entry) => entry.slug === slug)
  if (!item) throw notFound()
  return item
}

export function getRelatedMenuItems(
  item: MenuItemWithSection,
  limit = 3,
): MenuItemWithSection[] {
  const sameSection = allMenuItems.filter(
    (entry) => entry.sectionId === item.sectionId && entry.slug !== item.slug,
  )
  if (sameSection.length >= limit) return sameSection.slice(0, limit)
  const extras = allMenuItems.filter(
    (entry) =>
      entry.slug !== item.slug &&
      entry.sectionId !== item.sectionId &&
      entry.tags?.includes('Favorite'),
  )
  return [...sameSection, ...extras].slice(0, limit)
}

export const formatPrice = (price: number) => `$${price.toFixed(2)}`

import { Link } from '@tanstack/react-router'

const pill =
  'rounded-full border px-4 py-1.5 text-sm font-medium transition aria-[current=page]:border-olive-900 aria-[current=page]:bg-olive-900 aria-[current=page]:text-cream border-olive-900/15 text-olive-700 hover:border-olive-900/40 hover:text-olive-900'

export function CategoryLinks({
  categories,
  selected,
  showAll = false,
}: {
  categories: string[]
  selected?: string
  showAll?: boolean
}) {
  if (!categories.length) return null
  return (
    <nav aria-label="Categories" className="flex flex-wrap gap-2">
      {showAll && (
        <Link
          to="/blog"
          aria-current={selected ? undefined : 'page'}
          className={pill}
        >
          All stories
        </Link>
      )}
      {categories.map((category) => (
        <Link
          key={category}
          to="/category/$category"
          params={{ category }}
          aria-current={selected === category ? 'page' : undefined}
          className={pill}
        >
          {category}
        </Link>
      ))}
    </nav>
  )
}

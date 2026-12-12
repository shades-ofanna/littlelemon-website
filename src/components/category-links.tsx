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

  const pill =
    'inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 text-sm font-medium transition aria-[current=page]:border-olive-900 aria-[current=page]:bg-olive-900 aria-[current=page]:text-cream border-olive-900/15 text-olive-700 hover:border-olive-900/40 hover:text-olive-900'

  return (
    <nav aria-label="Categories" className="flex flex-wrap gap-2">
      {showAll && (
        <a
          href="/blog"
          aria-current={selected ? undefined : 'page'}
          className={pill}
        >
          All stories
        </a>
      )}
      {categories.map((category) => (
        <a
          key={category}
          href={`/category/${encodeURIComponent(category)}`}
          aria-current={selected === category ? 'page' : undefined}
          className={pill}
        >
          {category}
        </a>
      ))}
    </nav>
  )
}

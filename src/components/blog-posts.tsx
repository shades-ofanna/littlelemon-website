import { type Post } from 'content-collections'
import { formatDate, newestPosts } from '@/lib/blog'
import { cdn } from '@/lib/site'
import { CategoryLinks } from './category-links'

export default function BlogPosts({
  title,
  intro,
  posts,
  categories,
  selectedCategory,
}: {
  title: string
  intro?: string
  posts: Post[]
  categories: string[]
  selectedCategory?: string
}) {
  const [lead, ...rest] = newestPosts(posts)

  return (
    <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20">
      <p className="rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
        {selectedCategory ? 'Journal · Category' : 'Journal'}
      </p>
      <h1 className="font-display rise rise-2 max-w-3xl text-4xl leading-[1.06] font-medium text-olive-900 sm:text-5xl md:text-6xl">
        {title}
      </h1>
      {intro && (
        <p className="rise rise-3 mt-4 max-w-xl text-base text-olive-700 sm:mt-5 sm:text-lg">
          {intro}
        </p>
      )}
      <div className="rise rise-4 mt-7 sm:mt-8">
        <CategoryLinks
          categories={categories}
          selected={selectedCategory}
          showAll
        />
      </div>

      {!lead && (
        <div className="mt-12 rounded-[1.5rem] bg-paper p-8 text-olive-700 sm:mt-16 sm:p-10">
          <p>
            {selectedCategory
              ? `No stories in ${selectedCategory} yet.`
              : 'No stories published yet. Check back soon.'}
          </p>
          {selectedCategory && (
            <a
              href="/blog"
              className="mt-4 inline-block font-semibold underline decoration-lemon underline-offset-4"
            >
              Browse all stories
            </a>
          )}
        </div>
      )}

      {lead && (
        <article className="group mt-12 grid items-center gap-6 sm:mt-14 sm:gap-8 md:grid-cols-[1.3fr_1fr] md:gap-12">
          {lead.image && (
            <a
              href={`/posts/${lead.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className="block aspect-[4/3] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]"
            >
              <img
                src={cdn(lead.image, 1100)}
                alt=""
                width={1100}
                height={825}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </a>
          )}
          <div>
            <PostMeta post={lead} />
            <h2 className="font-display mt-3 text-3xl leading-tight font-medium text-olive-900 md:text-4xl">
              <a
                href={`/posts/${lead.slug}`}
                className="hover:text-terracotta"
              >
                {lead.title}
              </a>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-olive-700 sm:text-lg">
              {lead.summary}
            </p>
            <a
              href={`/posts/${lead.slug}`}
              className="mt-6 inline-block font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8"
              aria-label={`Read ${lead.title}`}
            >
              Read the story →
            </a>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <div className="mt-14 grid gap-x-8 gap-y-12 border-t border-olive-900/15 pt-12 sm:mt-20 sm:grid-cols-2 sm:gap-y-14 sm:pt-14 lg:grid-cols-3">
          {rest.map((post) => (
            <article key={post.slug} className="group">
              {post.image && (
                <a
                  href={`/posts/${post.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block aspect-[4/3] overflow-hidden rounded-[1.5rem]"
                >
                  <img
                    src={cdn(post.image, 700)}
                    alt=""
                    loading="lazy"
                    width={700}
                    height={525}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </a>
              )}
              <div className="mt-5">
                <PostMeta post={post} />
              </div>
              <h2 className="font-display mt-2 text-2xl leading-snug font-medium text-olive-900">
                <a
                  href={`/posts/${post.slug}`}
                  className="hover:text-terracotta"
                >
                  {post.title}
                </a>
              </h2>
              <p className="mt-2 leading-relaxed text-olive-700">
                {post.summary}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

function PostMeta({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-olive-500">
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      {post.categories.length > 0 && (
        <>
          <span aria-hidden="true">·</span>
          <span>{post.categories.join(', ')}</span>
        </>
      )}
    </p>
  )
}

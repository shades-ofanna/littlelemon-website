import { Link } from '@tanstack/react-router'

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
    <div className="mx-auto max-w-6xl px-6 pt-20">
      <p className="rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
        {selectedCategory ? 'Journal · Category' : 'Journal'}
      </p>
      <h1 className="font-display rise rise-2 max-w-3xl text-5xl leading-[1.05] font-medium text-olive-900 md:text-6xl">
        {title}
      </h1>
      {intro && (
        <p className="rise rise-3 mt-5 max-w-xl text-lg text-olive-700">
          {intro}
        </p>
      )}
      <div className="rise rise-4 mt-8">
        <CategoryLinks
          categories={categories}
          selected={selectedCategory}
          showAll
        />
      </div>

      {!lead && (
        <div className="mt-16 rounded-[1.5rem] bg-paper p-10 text-olive-700">
          <p>
            {selectedCategory
              ? `No stories in ${selectedCategory} yet.`
              : 'No stories published yet. Check back soon.'}
          </p>
          {selectedCategory && (
            <Link
              to="/blog"
              className="mt-4 inline-block font-semibold underline decoration-lemon underline-offset-4"
            >
              Browse all stories
            </Link>
          )}
        </div>
      )}

      {lead && (
        <article className="group mt-14 grid items-center gap-8 md:grid-cols-[1.3fr_1fr] md:gap-12">
          {lead.image && (
            <Link
              to="/posts/$slug"
              params={{ slug: lead.slug }}
              tabIndex={-1}
              aria-hidden="true"
              className="block aspect-[4/3] overflow-hidden rounded-[2rem]"
            >
              <img
                src={cdn(lead.image, 1100)}
                alt=""
                width={1100}
                height={825}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </Link>
          )}
          <div>
            <PostMeta post={lead} />
            <h2 className="font-display mt-3 text-3xl leading-tight font-medium text-olive-900 md:text-4xl">
              <Link
                to="/posts/$slug"
                params={{ slug: lead.slug }}
                className="hover:text-terracotta"
              >
                {lead.title}
              </Link>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-olive-700">
              {lead.summary}
            </p>
            <Link
              to="/posts/$slug"
              params={{ slug: lead.slug }}
              className="mt-6 inline-block font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8"
              aria-label={`Read ${lead.title}`}
            >
              Read the story →
            </Link>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <div className="mt-20 grid gap-x-8 gap-y-14 border-t border-olive-900/15 pt-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article key={post.slug} className="group">
              {post.image && (
                <Link
                  to="/posts/$slug"
                  params={{ slug: post.slug }}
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
                </Link>
              )}
              <div className="mt-5">
                <PostMeta post={post} />
              </div>
              <h2 className="font-display mt-2 text-2xl leading-snug font-medium text-olive-900">
                <Link
                  to="/posts/$slug"
                  params={{ slug: post.slug }}
                  className="hover:text-terracotta"
                >
                  {post.title}
                </Link>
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

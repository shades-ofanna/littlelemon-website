import { createFileRoute } from '@tanstack/react-router'
import { findPost, formatDate, newestPosts } from '@/lib/blog'
import { cdn, siteName } from '@/lib/site'
import { CategoryLinks } from '@/components/category-links'

import { allPosts } from 'content-collections'

export const Route = createFileRoute('/posts/$slug')({
  loader: async ({ params }) => {
    return findPost(allPosts, params.slug)
  },
  head: ({ loaderData: post }) => ({
    meta: post
      ? [
          { title: `${post.title} | ${siteName}` },
          { name: 'description', content: post.summary },
          { property: 'og:title', content: post.title },
          { property: 'og:description', content: post.summary },
          { property: 'og:type', content: 'article' },
          ...(post.image
            ? [{ property: 'og:image', content: post.image }]
            : []),
          {
            property: 'article:published_time',
            content: `${post.date}T00:00:00Z`,
          },
          ...post.categories.map((category) => ({
            property: 'article:tag',
            content: category,
          })),
        ]
      : [],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const post = Route.useLoaderData()
  const more = newestPosts(allPosts)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2)

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-16">
        <a
          href="/blog"
          className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-olive-700 hover:text-olive-900 sm:mb-10"
        >
          ← Back to the journal
        </a>
        <time
          dateTime={post.date}
          className="rise rise-1 block text-sm font-medium tracking-wide text-terracotta"
        >
          {formatDate(post.date)}
        </time>
        <h1 className="font-display rise rise-2 mt-3 text-3xl leading-[1.1] font-medium text-olive-900 sm:text-4xl md:text-5xl">
          {post.title}
        </h1>
        <p className="rise rise-3 mt-4 text-lg leading-relaxed text-olive-700 sm:mt-5 sm:text-xl">
          {post.summary}
        </p>
        <div className="rise rise-4 mt-6">
          <CategoryLinks categories={post.categories} />
        </div>
      </article>

      {post.image && (
        <div className="mx-auto mt-8 max-w-5xl px-4 sm:mt-12 sm:px-6">
          <img
            src={cdn(post.image, 1400)}
            srcSet={`${cdn(post.image, 800)} 800w, ${cdn(post.image, 1400)} 1400w`}
            sizes="(min-width: 1024px) 1000px, 100vw"
            alt={post.imageAlt ?? post.title}
            width={1400}
            height={1050}
            className="aspect-[16/10] w-full rounded-[1.5rem] object-cover sm:rounded-[2rem]"
          />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div
          className="prose prose-base sm:prose-lg prose-headings:font-display prose-headings:font-medium prose-headings:text-olive-900 prose-p:text-olive-700 prose-li:text-olive-700 prose-strong:text-olive-900 prose-a:text-terracotta prose-a:decoration-lemon prose-a:underline-offset-4 prose-blockquote:border-lemon prose-blockquote:font-display prose-blockquote:text-xl sm:prose-blockquote:text-2xl prose-blockquote:font-light prose-blockquote:text-olive-900 prose-pre:overflow-x-auto prose-img:rounded-2xl mt-10 max-w-none break-words sm:mt-12"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] bg-paper p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-display text-2xl font-medium text-olive-900">
              Hungry yet?
            </p>
            <p className="mt-1 text-sm text-olive-700">
              Order your favorites for pickup or save a table in our dining
              room.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/menu"
              className="rounded-full bg-olive-900 px-5 py-2.5 text-sm font-semibold text-cream hover:bg-olive-700"
            >
              See the menu
            </a>
            <a
              href="/booking"
              className="rounded-full border border-olive-900/20 px-5 py-2.5 text-sm font-semibold text-olive-900 hover:bg-cream"
            >
              Book a table
            </a>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <aside className="mx-auto mt-16 max-w-5xl px-4 sm:mt-20 sm:px-6">
          <h2 className="text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
            Keep reading
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {more.map((p) => (
              <a
                key={p.slug}
                href={`/posts/${p.slug}`}
                className="group flex gap-4 rounded-[1.5rem] bg-paper p-4 transition hover:bg-lemon-soft/50 sm:gap-5"
              >
                {p.image && (
                  <img
                    src={cdn(p.image, 300)}
                    alt=""
                    loading="lazy"
                    width={300}
                    height={300}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24"
                  />
                )}
                <span className="self-center">
                  <span className="block text-sm text-olive-500">
                    {formatDate(p.date)}
                  </span>
                  <span className="font-display mt-1 block text-lg leading-snug text-olive-900 group-hover:text-terracotta sm:text-xl">
                    {p.title}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </aside>
      )}
    </>
  )
}

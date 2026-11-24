import { createFileRoute, Link } from '@tanstack/react-router'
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
      <article className="mx-auto max-w-3xl px-6 pt-16">
        <Link
          to="/blog"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-olive-700 hover:text-olive-900"
        >
          ← Back to the journal
        </Link>
        <time
          dateTime={post.date}
          className="rise rise-1 block text-sm font-medium tracking-wide text-terracotta"
        >
          {formatDate(post.date)}
        </time>
        <h1 className="font-display rise rise-2 mt-3 text-4xl leading-[1.08] font-medium text-olive-900 md:text-5xl">
          {post.title}
        </h1>
        <p className="rise rise-3 mt-5 text-xl leading-relaxed text-olive-700">
          {post.summary}
        </p>
        <div className="rise rise-4 mt-6">
          <CategoryLinks categories={post.categories} />
        </div>
      </article>

      {post.image && (
        <div className="mx-auto mt-12 max-w-5xl px-6">
          <img
            src={cdn(post.image, 1400)}
            srcSet={`${cdn(post.image, 800)} 800w, ${cdn(post.image, 1400)} 1400w`}
            sizes="(min-width: 1024px) 1000px, 100vw"
            alt={post.imageAlt ?? post.title}
            width={1400}
            height={1050}
            className="aspect-[16/10] w-full rounded-[2rem] object-cover"
          />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-6">
        <div
          className="prose prose-lg prose-headings:font-display prose-headings:font-medium prose-headings:text-olive-900 prose-p:text-olive-700 prose-li:text-olive-700 prose-strong:text-olive-900 prose-a:text-terracotta prose-a:decoration-lemon prose-a:underline-offset-4 prose-blockquote:border-lemon prose-blockquote:font-display prose-blockquote:text-2xl prose-blockquote:font-light prose-blockquote:text-olive-900 prose-pre:overflow-x-auto prose-img:rounded-2xl mt-12 max-w-none break-words"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </div>

      {more.length > 0 && (
        <aside className="mx-auto mt-20 max-w-5xl px-6">
          <h2 className="text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
            Keep reading
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {more.map((p) => (
              <Link
                key={p.slug}
                to="/posts/$slug"
                params={{ slug: p.slug }}
                className="group flex gap-5 rounded-[1.5rem] bg-paper p-4 transition hover:bg-lemon-soft/50"
              >
                {p.image && (
                  <img
                    src={cdn(p.image, 300)}
                    alt=""
                    loading="lazy"
                    width={300}
                    height={300}
                    className="h-24 w-24 shrink-0 rounded-xl object-cover"
                  />
                )}
                <span className="self-center">
                  <span className="block text-sm text-olive-500">
                    {formatDate(p.date)}
                  </span>
                  <span className="font-display mt-1 block text-xl leading-snug text-olive-900 group-hover:text-terracotta">
                    {p.title}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </aside>
      )}
    </>
  )
}

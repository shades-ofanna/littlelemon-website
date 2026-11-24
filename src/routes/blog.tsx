import { createFileRoute } from '@tanstack/react-router'

import { allPosts } from 'content-collections'

import BlogPosts from '@/components/blog-posts'
import { getCategories } from '@/lib/blog'
import { siteName } from '@/lib/site'

export const Route = createFileRoute('/blog')({
  head: () => ({
    meta: [
      { title: `Journal | ${siteName}` },
      {
        name: 'description',
        content:
          'Recipes, people and stories from the Little Lemon kitchen in Chicago.',
      },
    ],
  }),
  component: BlogIndex,
})

function BlogIndex() {
  return (
    <BlogPosts
      title="The Little Lemon Journal"
      intro="Recipes, the people behind them, and notes from the market. Pour a lemonade and stay a while."
      posts={allPosts}
      categories={getCategories(allPosts)}
    />
  )
}

# Little Lemon — agent guide

Marketing website for Little Lemon, a Mediterranean restaurant in Chicago: home page, menu, blog ("Journal"), and a contact/reservation form. There is no database, authentication, or custom server code. Everything is static content rendered by TanStack Start, and form submissions go to Netlify Forms.

## Architecture

- **TanStack Start + React 19**, file routes in `src/routes/`. `src/routeTree.gen.ts` is generated, so don't edit or commit it.
- **Tailwind CSS v4**. Brand tokens (cream/paper backgrounds, olive scale, lemon, terracotta, plus the Fraunces display and Figtree sans fonts) live in the `@theme` block of `src/styles.css`. Use these tokens (`bg-olive-900`, `text-lemon`, `font-display`, etc.) rather than raw hex values. Fonts load from Google Fonts in `src/routes/__root.tsx`.
- **Content Collections** turns `content/posts/*.md` into `allPosts` (import from `content-collections`). Schema and Markdown sanitization are in `src/lib/post-content.ts`. Keep sanitization if you extend Markdown features.
- **Netlify Forms**: `src/components/contact-form.tsx` submits by AJAX (URL-encoded) to `/contact-form.html`. That static file in `public/` registers the `contact` form at deploy time. **Every field name in the React form must also exist in `public/contact-form.html`** (`name, email, phone, topic, date, guests, message, bot-field`). Netlify rejects fields it doesn't know about. Don't POST to `/`, because the SSR catch-all intercepts it. Forms detection is enabled through `.netlify/features/netlify-forms`.
- **Images**: AI-generated photography in `public/img/*.png` (large originals). Always render them through `cdn(src, width)` from `src/lib/site.ts`, which returns a Netlify Image CDN URL (`/.netlify/images?...&fm=webp`). Don't reference the raw PNGs in `<img src>`.

## Key files

- `src/lib/site.ts`: name, description, address/phone/email, hours, nav links, and the `cdn()` helper
- `src/lib/menu.ts`: menu sections, dishes, dietary tags, and homepage `featuredDishes`
- `src/lib/blog.ts`: sorting, categories, date formatting (UTC), and post lookup (`notFound()`)
- `src/routes/__root.tsx`: document shell, sticky header with mobile nav, footer, 404 page
- `src/routes/index.tsx`: home page (hero, specials, story, services, testimonials, journal teaser, CTA)
- `src/routes/menu.tsx`: menu with sticky section links and dietary filter
- `src/routes/blog.tsx`, `category.$category.tsx`, `posts.$slug.tsx`: journal pages
- `src/components/blog-posts.tsx`: shared journal list (featured lead post + grid)
- `src/routes/contact.tsx` and `src/components/contact-form.tsx`: contact page and form

## Conventions

- Restaurant copy and data live in `src/lib/*.ts` or Markdown, not inline in many components.
- Section headings use the pattern: small uppercase terracotta eyebrow, then a `font-display` heading.
- Rounded cards use `rounded-[1.5rem]`/`rounded-[2rem]`. Pill buttons use `rounded-full`.
- Entrance animations use the `.rise` / `.rise-N` classes (which respect reduced motion).
- Internal links use typed TanStack `Link`. Reservation CTAs link to `/contact#reserve`.
- Don't run build or typecheck commands in agent sessions. The deploy pipeline validates builds.

## Possible next steps

Online ordering, a reservation system with availability, a CMS for the journal, and photo galleries were not requested and are not built.

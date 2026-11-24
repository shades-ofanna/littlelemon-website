# Little Lemon

The website for **Little Lemon**, a family-owned Mediterranean restaurant in Chicago. It introduces the restaurant and what it offers, shows the full menu, publishes a journal (blog), and lets guests send reservation and event requests through a contact form.

## Pages

| Route              | What it shows                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| `/`                | Hero, weekly specials, the restaurant's story, services (dine-in, takeaway, private dining, catering), guest reviews, latest journal posts |
| `/menu`            | Full menu by section, with section links and dietary filters (vegetarian, vegan, gluten-free, house favorites) |
| `/blog`            | The Little Lemon Journal: a featured story plus the rest, filterable by category                    |
| `/posts/:slug`     | A single journal article, with related stories                                                      |
| `/category/:name`  | Journal stories in one category                                                                     |
| `/contact`         | Reservation and contact form, address, phone, email, and opening hours                             |

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19) with file-based routing
- Tailwind CSS v4 with the typography plugin
- [Content Collections](https://www.content-collections.dev/) for Markdown blog posts
- **Netlify Forms** for contact form submissions (no backend code needed)
- **Netlify Image CDN** for resized WebP versions of all photography
- Hosted on Netlify

## Running locally

Requires Node 22.13+ or Node 24.

```bash
npm install
npm run dev          # Vite dev server on http://localhost:3000
# or, to emulate Netlify features such as the Image CDN:
netlify dev
```

Form submissions are only processed on a deployed Netlify site. Locally the form shows an error state instead of pretending to send.

## Editing content

- **Blog posts:** add a Markdown file to `content/posts/` with `title`, `summary`, `date` (`'YYYY-MM-DD'`), optional `categories`, `image` (e.g. `img/photo.png`) and `imageAlt`.
- **Menu:** edit `src/lib/menu.ts` (sections, dishes, prices, dietary tags, and homepage specials).
- **Address, phone, email, hours:** edit `src/lib/site.ts`.
- **Images:** place files in `public/img/`.

## Contact form submissions

Submissions appear in the Netlify dashboard under the site's Forms. Email notifications can be turned on there too.

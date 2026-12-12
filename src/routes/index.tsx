import { createFileRoute } from '@tanstack/react-router'

import { allPosts } from 'content-collections'

import { featuredDishes, formatPrice } from '@/lib/menu'
import { formatDate, newestPosts } from '@/lib/blog'
import { cdn } from '@/lib/site'

export const Route = createFileRoute('/')({
  component: Home,
})

const testimonials = [
  {
    quote:
      'The sea bream was the best fish I’ve had outside of Greece. We’ve already booked our next visit.',
    name: 'Priya S.',
    detail: 'Lincoln Park',
  },
  {
    quote:
      'Warm service, a lemonade I keep thinking about, and that cake. Little Lemon feels like a family dinner.',
    name: 'Daniel R.',
    detail: 'Regular since 2017',
  },
  {
    quote:
      'Perfect for our team lunch: big shared plates, plenty of vegan options and everyone left happy.',
    name: 'Amara K.',
    detail: 'Private dining guest',
  },
]

function Home() {
  const latest = newestPosts(allPosts).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-olive-900 text-cream">
        <img
          src={cdn('/img/hero.png', 1800)}
          srcSet={`${cdn('/img/hero.png', 900)} 900w, ${cdn('/img/hero.png', 1400)} 1400w, ${cdn('/img/hero.png', 2000)} 2000w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-olive-900 via-olive-900/80 to-olive-900/20" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pt-16 pb-20 sm:px-6 md:grid-cols-[1.25fr_1fr] md:pt-32 md:pb-36">
          <div>
            <p className="rise rise-1 mb-5 inline-flex items-center gap-2 rounded-full border border-lemon/40 bg-olive-900/40 px-4 py-1.5 text-xs font-semibold tracking-wide text-lemon sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-lemon" /> Open today from
              11:30am
            </p>
            <h1 className="font-display rise rise-2 text-4xl leading-[1.04] font-medium tracking-tight sm:text-6xl lg:text-7xl">
              Sun-bright plates,
              <br />
              <em className="text-lemon">family recipes.</em>
            </h1>
            <p className="rise rise-3 mt-5 max-w-lg text-base leading-relaxed text-olive-50/90 sm:mt-6 sm:text-lg">
              Little Lemon is a family-owned Mediterranean restaurant in the
              heart of Chicago. Traditional recipes, served with a modern twist
              and plenty of lemon.
            </p>
            <div className="rise rise-4 mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
              <a
                href="/booking"
                className="rounded-full bg-lemon px-7 py-3.5 text-center font-semibold text-olive-900 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-lemon-soft"
              >
                Reserve a table
              </a>
              <a
                href="/menu"
                className="rounded-full border border-cream/40 px-7 py-3.5 text-center font-semibold text-cream transition hover:border-cream hover:bg-cream/10"
              >
                See the menu
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Ribbon */}
      <div className="border-y border-olive-900/10 bg-lemon text-olive-900">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-2 px-4 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase sm:gap-x-10 sm:px-6 sm:py-4 sm:text-sm">
          <span>Dine in</span>
          <span aria-hidden="true">✦</span>
          <span>Takeaway</span>
          <span aria-hidden="true">✦</span>
          <span>Private events</span>
          <span aria-hidden="true">✦</span>
          <span>Catering</span>
        </div>
      </div>

      {/* Specials */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
              This week’s specials
            </p>
            <h2 className="font-display max-w-xl text-3xl leading-tight font-medium text-olive-900 sm:text-4xl md:text-5xl">
              Guests come back for these
            </h2>
          </div>
          <a
            href="/menu"
            className="group font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8"
          >
            Full menu{' '}
            <span className="inline-block transition group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
        <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 md:grid-cols-3">
          {featuredDishes.map((dish) => (
            <article
              key={dish.slug}
              className="group overflow-hidden rounded-[1.75rem] bg-paper shadow-[0_1px_0_rgba(38,45,26,.08)] transition hover:-translate-y-1 hover:shadow-xl hover:shadow-olive-900/10"
            >
              <a
                href={`/menu/${dish.slug}`}
                className="block aspect-[4/3] overflow-hidden"
              >
                <img
                  src={cdn(dish.image, 700)}
                  alt={dish.name}
                  loading="lazy"
                  width={700}
                  height={525}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </a>
              <div className="p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-medium text-olive-900">
                    <a
                      href={`/menu/${dish.slug}`}
                      className="hover:text-terracotta"
                    >
                      {dish.name}
                    </a>
                  </h3>
                  <span className="font-semibold text-terracotta">
                    {formatPrice(dish.price)}
                  </span>
                </div>
                <p className="mt-3 leading-relaxed text-olive-700">
                  {dish.description}
                </p>
                <a
                  href={`/menu/${dish.slug}`}
                  className="mt-5 inline-block text-sm font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-4 hover:text-terracotta"
                >
                  View dish & order →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:gap-14 sm:px-6 sm:py-24 md:grid-cols-2">
          <div className="relative">
            <img
              src={cdn('/img/interior.png', 900)}
              alt="The Little Lemon dining room with wooden tables and a potted lemon tree"
              loading="lazy"
              width={900}
              height={600}
              className="aspect-[4/5] w-full rounded-[2rem] object-cover"
            />
            <div className="absolute -right-4 -bottom-6 hidden h-36 w-36 items-center justify-center rounded-full bg-lemon text-center text-olive-900 shadow-xl sm:flex md:-right-8">
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0">
                <defs>
                  <path
                    id="circle"
                    d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                  />
                </defs>
                <text
                  fontSize="9.5"
                  fontWeight="700"
                  letterSpacing="2.6"
                  fill="currentColor"
                >
                  <textPath href="#circle">
                    FAMILY OWNED · SINCE 2015 · CHICAGO ·
                  </textPath>
                </text>
              </svg>
              <span className="font-display text-3xl font-semibold">10</span>
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
              Our story
            </p>
            <h2 className="font-display text-3xl leading-tight font-medium text-olive-900 sm:text-4xl md:text-5xl">
              Two brothers, one grandmother’s notebook
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-olive-700 sm:text-lg">
              <p>
                Little Lemon was founded by brothers Mario and Adrian, who grew
                up cooking with their grandmother along the Aegean coast. When
                they moved to Chicago, they brought her recipes with them.
              </p>
              <p>
                Ten years on, we still cook the same way: seasonal produce from
                local farms, olive oil from small producers, and a lemon tree in
                the dining room that never quite produces enough lemons.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-olive-900/15 pt-8 sm:mt-10 sm:gap-6">
              {[
                ['10', 'years in Chicago'],
                ['14', 'local farm partners'],
                ['4.8★', 'average guest rating'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-3xl font-medium text-olive-900 sm:text-4xl">
                    {value}
                  </dd>
                  <dd className="mt-1 text-xs text-olive-500 sm:text-sm">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
          What we offer
        </p>
        <h2 className="font-display max-w-2xl text-3xl leading-tight font-medium text-olive-900 sm:text-4xl md:text-5xl">
          More than a dinner reservation
        </h2>
        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {[
            {
              title: 'Dine in',
              text: 'Lunch, dinner and Sunday brunch in our sunlit dining room or on the patio.',
              icon: 'M4 11h16M6 11V7a6 6 0 0 1 12 0v4M5 11l1 9h12l1-9',
              href: '/booking',
            },
            {
              title: 'Takeaway',
              text: 'Order online for pickup in 20 minutes, packed in compostable boxes.',
              icon: 'M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2',
              href: '/menu',
            },
            {
              title: 'Private dining',
              text: 'Our back room seats up to 30 for birthdays, rehearsal dinners and team nights.',
              icon: 'M8 21h8M12 17v4M7 4h10l-1 7a4 4 0 0 1-8 0L7 4Z',
              href: '/booking',
            },
            {
              title: 'Catering',
              text: 'Mezze platters and family-style trays delivered across the city.',
              icon: 'M3 15h18M5 15a7 7 0 0 1 14 0M12 6V4M2 19h20',
              href: '/contact',
            },
          ].map((s) => (
            <a
              key={s.title}
              href={s.href}
              className="block rounded-[1.5rem] border border-olive-900/10 bg-cream p-6 transition hover:border-lemon hover:bg-lemon-soft/40 sm:p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-olive-900 text-lemon">
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  <path
                    d={s.icon}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="font-display mt-5 text-2xl font-medium text-olive-900">
                {s.title}
              </h3>
              <p className="mt-2 leading-relaxed text-olive-700">{s.text}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-olive-900 text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="mb-3 text-sm font-bold tracking-[0.2em] text-lemon uppercase">
            Kind words
          </p>
          <h2 className="font-display text-3xl font-medium sm:text-4xl md:text-5xl">
            From our guests
          </h2>
          <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col justify-between rounded-[1.5rem] bg-white/5 p-6 ring-1 ring-white/10 sm:p-8"
              >
                <div>
                  <p className="text-lemon" aria-label="Rated 5 out of 5">
                    ★★★★★
                  </p>
                  <blockquote className="font-display mt-4 text-xl leading-snug font-light italic">
                    “{t.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-8 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-olive-200"> · {t.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Journal */}
      {latest.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
                From the journal
              </p>
              <h2 className="font-display text-3xl font-medium text-olive-900 sm:text-4xl md:text-5xl">
                Stories from our kitchen
              </h2>
            </div>
            <a
              href="/blog"
              className="group font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8"
            >
              All stories{' '}
              <span className="inline-block transition group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
          <div className="mt-10 grid gap-8 sm:mt-12 md:grid-cols-3">
            {latest.map((post) => (
              <a
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group block"
              >
                {post.image && (
                  <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                    <img
                      src={cdn(post.image, 700)}
                      alt=""
                      loading="lazy"
                      width={700}
                      height={525}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <time
                  dateTime={post.date}
                  className="mt-5 block text-sm font-medium text-olive-500"
                >
                  {formatDate(post.date)}
                </time>
                <h3 className="font-display mt-2 text-2xl leading-snug font-medium text-olive-900 group-hover:text-terracotta">
                  {post.title}
                </h3>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-lemon px-6 py-12 text-center text-olive-900 sm:px-8 sm:py-16 md:px-16">
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-16 h-64 w-64 rounded-full bg-lemon-soft/60"
          />
          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-28 h-72 w-72 rounded-full bg-olive-900/10"
          />
          <h2 className="font-display relative text-3xl font-medium sm:text-4xl md:text-5xl">
            Pull up a chair
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-base sm:text-lg">
            Save a table in our dining room or on the patio, or message our
            team about private events and catering.
          </p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="/booking"
              className="inline-block rounded-full bg-olive-900 px-8 py-4 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700"
            >
              Book a table
            </a>
            <a
              href="/contact"
              className="inline-block rounded-full border border-olive-900/25 px-8 py-4 font-semibold text-olive-900 transition hover:bg-olive-900/5"
            >
              Contact us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

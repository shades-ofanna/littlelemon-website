import { createFileRoute } from '@tanstack/react-router'

import { BookingForm } from '@/components/booking-form'
import { cdn, contact, hours, siteName } from '@/lib/site'

export const Route = createFileRoute('/booking')({
  head: () => ({
    meta: [
      { title: `Book a table | ${siteName}` },
      {
        name: 'description',
        content:
          'Reserve a table in the dining room, sunlit patio, or chef’s counter at Little Lemon in Chicago.',
      },
    ],
  }),
  component: BookingPage,
})

function BookingPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20 sm:pb-12">
        <p className="rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
          Reservations
        </p>
        <h1 className="font-display rise rise-2 max-w-3xl text-4xl leading-[1.06] font-medium text-olive-900 sm:text-5xl md:text-6xl">
          Save a table under <em className="text-olive-500">the lemon tree</em>
        </h1>
        <p className="rise rise-3 mt-4 max-w-xl text-base text-olive-700 sm:mt-5 sm:text-lg">
          Book lunch, dinner, or Sunday brunch online. Prefer to plan a private
          party or catering? Visit our{' '}
          <a
            href="/contact"
            className="font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-4 hover:text-terracotta"
          >
            contact page
          </a>
          .
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-10">
        <BookingForm />

        <aside className="space-y-6">
          <div className="overflow-hidden rounded-[2rem] bg-olive-900 text-cream">
            <img
              src={cdn('/img/interior.png', 800)}
              alt="The Little Lemon dining room with wooden tables and a lemon tree"
              width={800}
              height={500}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h2 className="text-xs font-bold tracking-[0.2em] text-lemon uppercase">
                Dining notes
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-olive-100">
                We hold a third of our tables each night for walk-in guests.
                Running late? Give us a ring and we’ll hold your table for 15
                minutes.
              </p>
              <p className="mt-4">
                <a
                  href={contact.phoneHref}
                  className="inline-block rounded-full bg-lemon px-5 py-2.5 text-sm font-semibold text-olive-900 hover:bg-lemon-soft"
                >
                  Call {contact.phone}
                </a>
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-olive-900/10 p-6 sm:p-8">
            <h2 className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
              Opening hours
            </h2>
            <ul className="mt-4 divide-y divide-olive-900/10">
              {hours.map((h) => (
                <li
                  key={h.days}
                  className="flex flex-wrap justify-between gap-2 py-3 text-sm text-olive-900 sm:text-base"
                >
                  <span className="font-semibold">{h.days}</span>
                  <span className="text-olive-700">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-olive-500">
              Private back room seats up to 30 guests.{' '}
              <a
                href="/contact"
                className="font-semibold text-olive-900 underline decoration-lemon underline-offset-4"
              >
                Ask about private dining →
              </a>
            </p>
          </div>
        </aside>
      </section>
    </>
  )
}

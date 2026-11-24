import { createFileRoute } from '@tanstack/react-router'

import { ContactForm } from '@/components/contact-form'
import { contact, hours, siteName } from '@/lib/site'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: `Contact & reservations | ${siteName}` },
      {
        name: 'description',
        content:
          'Reserve a table, plan a private event or ask about catering at Little Lemon in Chicago.',
      },
    ],
  }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-12">
        <p className="rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
          Contact & reservations
        </p>
        <h1 className="font-display rise rise-2 max-w-3xl text-5xl leading-[1.05] font-medium text-olive-900 md:text-6xl">
          We’d love to <em className="text-olive-500">cook for you</em>
        </h1>
        <p className="rise rise-3 mt-5 max-w-xl text-lg text-olive-700">
          Book a table, plan a celebration or ask us anything. For same-day
          reservations, calling is quickest.
        </p>
      </section>

      <section
        id="reserve"
        className="mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-6 lg:grid-cols-[1.5fr_1fr]"
      >
        <ContactForm />

        <aside className="space-y-6">
          <div className="rounded-[2rem] bg-olive-900 p-8 text-cream">
            <h2 className="text-xs font-bold tracking-[0.2em] text-lemon uppercase">
              Find us
            </h2>
            <address className="font-display mt-3 text-2xl leading-snug not-italic">
              {contact.street}
              <br />
              {contact.city}
            </address>
            <div className="mt-6 space-y-2 text-olive-50">
              <p>
                <a
                  href={contact.phoneHref}
                  className="font-semibold underline decoration-lemon underline-offset-4"
                >
                  {contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="underline decoration-lemon/60 underline-offset-4"
                >
                  {contact.email}
                </a>
              </p>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${contact.street}, ${contact.city}`)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-lemon px-5 py-2.5 text-sm font-semibold text-olive-900 hover:bg-lemon-soft"
            >
              Get directions ↗
            </a>
          </div>

          <div className="rounded-[2rem] border border-olive-900/10 p-8">
            <h2 className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
              Opening hours
            </h2>
            <ul className="mt-4 divide-y divide-olive-900/10">
              {hours.map((h) => (
                <li
                  key={h.days}
                  className="flex justify-between gap-4 py-3 text-olive-900"
                >
                  <span className="font-semibold">{h.days}</span>
                  <span className="text-right text-olive-700">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-olive-500">
              Sunday brunch is served until 2pm. The kitchen closes 30 minutes
              before we do.
            </p>
          </div>
        </aside>
      </section>
    </>
  )
}

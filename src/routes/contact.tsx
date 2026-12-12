import { createFileRoute } from '@tanstack/react-router'

import { ContactForm } from '@/components/contact-form'
import { contact, hours, siteName } from '@/lib/site'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: `Contact | ${siteName}` },
      {
        name: 'description',
        content:
          'Get in touch with Little Lemon in Chicago for private events, catering, press, and general inquiries.',
      },
    ],
  }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20 sm:pb-12">
        <p className="rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
          Contact us
        </p>
        <h1 className="font-display rise rise-2 max-w-3xl text-4xl leading-[1.06] font-medium text-olive-900 sm:text-5xl md:text-6xl">
          We’d love to <em className="text-olive-500">hear from you</em>
        </h1>
        <p className="rise rise-3 mt-4 max-w-xl text-base text-olive-700 sm:mt-5 sm:text-lg">
          Send us a note about catering, private dining, allergies, or anything
          else. Looking to reserve a table?{' '}
          <a
            href="/booking"
            className="font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-4 hover:text-terracotta"
          >
            Book on our reservations page →
          </a>
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-10">
        <ContactForm />

        <aside className="space-y-6">
          <div className="rounded-[2rem] bg-olive-900 p-6 text-cream sm:p-8">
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
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${contact.street}, ${contact.city}`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-full bg-lemon px-5 py-2.5 text-sm font-semibold text-olive-900 hover:bg-lemon-soft"
              >
                Get directions ↗
              </a>
              <a
                href="/booking"
                className="inline-block rounded-full border border-cream/30 px-5 py-2.5 text-sm font-semibold text-cream hover:bg-white/10"
              >
                Book a table
              </a>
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
              Sunday brunch is served until 2pm. The kitchen closes 30 minutes
              before we do.
            </p>
          </div>
        </aside>
      </section>
    </>
  )
}

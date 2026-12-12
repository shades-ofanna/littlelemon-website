import { useState, type FormEvent } from 'react'

type State = 'idle' | 'pending' | 'success' | 'error'

const topics = [
  'General question',
  'Private event',
  'Catering',
  'Table reservation',
]

const field =
  'mt-1.5 block w-full rounded-xl border border-olive-900/15 bg-white px-4 py-3 text-base text-olive-900 placeholder:text-olive-500/70 transition focus:border-olive-700 focus:ring-2 focus:ring-lemon focus:outline-none'
const label = 'block text-sm font-semibold text-olive-900'

export function ContactForm() {
  const [state, setState] = useState<State>('idle')
  const [topic, setTopic] = useState(topics[0])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return
    const form = event.currentTarget
    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => body.append(key, String(value)))
    setState('pending')
    try {
      const response = await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      const isUnprocessedRegistration = /\bdata-netlify\s*=/i.test(
        await response.text(),
      )
      if (isUnprocessedRegistration)
        throw new Error('Form handling is unavailable')
      form.reset()
      setTopic(topics[0])
      setState('success')
    } catch {
      setState('error')
    }
  }

  const wantsDate = topic !== 'General question'

  return (
    <form
      name="contact"
      method="POST"
      action="/contact-form.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      onChange={() => {
        if (state === 'error' || state === 'success') setState('idle')
      }}
      className="rounded-[2rem] bg-paper p-5 shadow-[0_1px_0_rgba(38,45,26,.08)] sm:p-10"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <fieldset disabled={state === 'pending'} className="space-y-6">
        <legend className="font-display mb-2 text-2xl font-medium text-olive-900 sm:text-3xl">
          Send us a note
        </legend>

        <div>
          <span className={label} id="topic-label">
            What can we help with?
          </span>
          <div
            role="radiogroup"
            aria-labelledby="topic-label"
            className="mt-2 flex flex-wrap gap-2"
          >
            {topics.map((t) => (
              <label
                key={t}
                className="min-h-[40px] cursor-pointer rounded-full border border-olive-900/15 bg-white px-4 py-2 text-sm font-medium text-olive-700 transition has-checked:border-olive-900 has-checked:bg-olive-900 has-checked:text-cream has-focus-visible:ring-2 has-focus-visible:ring-lemon"
              >
                <input
                  type="radio"
                  name="topic"
                  value={t}
                  checked={topic === t}
                  onChange={() => setTopic(t)}
                  className="sr-only"
                />
                {t}
              </label>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>
            Your name
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Jane Doe"
              className={field}
            />
          </label>
          <label className={label}>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="jane@example.com"
              className={field}
            />
          </label>
          <label className={label}>
            Phone <span className="font-normal text-olive-500">(optional)</span>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={30}
              placeholder="(312) 555-0100"
              className={field}
            />
          </label>
          <div className="grid grid-cols-[1.4fr_1fr] gap-3">
            <label className={label}>
              Date
              <input
                name="date"
                type="date"
                required={wantsDate}
                className={field}
              />
            </label>
            <label className={label}>
              Guests
              <input
                name="guests"
                type="number"
                inputMode="numeric"
                min={1}
                max={60}
                defaultValue={2}
                className={field}
              />
            </label>
          </div>
        </div>

        <label className={label}>
          Message
          <textarea
            name="message"
            required
            maxLength={2000}
            rows={5}
            placeholder={
              topic === 'Catering'
                ? 'Event date, neighborhood, dietary needs, estimated headcount…'
                : 'Tell us a little about what you have in mind.'
            }
            className={field}
          />
        </label>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <button
            type="submit"
            className="min-h-[48px] rounded-full bg-olive-900 px-8 py-3.5 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700 disabled:translate-y-0 disabled:opacity-60"
          >
            {state === 'pending' ? 'Sending…' : 'Send message'}
          </button>
          <p className="text-sm text-olive-500">
            We usually reply within one business day.
          </p>
        </div>
      </fieldset>

      {state === 'error' && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm text-olive-900"
        >
          Your message wasn’t sent. Your details are still here, so please try
          again, or call us at (312) 555-0147.
        </p>
      )}
      {state === 'success' && (
        <p
          role="status"
          className="mt-6 rounded-xl bg-lemon-soft px-4 py-3 text-sm font-medium text-olive-900"
        >
          Thank you! Your message is with our team and we’ll be in touch soon.
        </p>
      )}
    </form>
  )
}

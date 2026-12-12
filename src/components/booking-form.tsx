import { useState, type FormEvent } from 'react'

type BookingState = 'idle' | 'pending' | 'success' | 'preview' | 'error'

type ConfirmedReservation = {
  reference: string
  name: string
  date: string
  time: string
  guests: string
  seating: string
  occasion: string
}

const timeSlots = [
  '11:30 AM',
  '12:30 PM',
  '1:30 PM',
  '5:30 PM',
  '6:15 PM',
  '7:00 PM',
  '7:45 PM',
  '8:30 PM',
]

const seatingOptions = [
  'Main dining room',
  'Sunlit patio',
  'Chef’s counter',
  'Private back room',
]

const occasions = [
  'Casual dining',
  'Birthday',
  'Anniversary',
  'Date night',
  'Business meal',
]

const field =
  'mt-1.5 block w-full rounded-xl border border-olive-900/15 bg-white px-4 py-3 text-base text-olive-900 placeholder:text-olive-500/70 transition focus:border-olive-700 focus:ring-2 focus:ring-lemon focus:outline-none'
const label = 'block text-sm font-semibold text-olive-900'

function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

export function BookingForm() {
  const [state, setState] = useState<BookingState>('idle')
  const [time, setTime] = useState('7:00 PM')
  const [seating, setSeating] = useState(seatingOptions[0])
  const [guests, setGuests] = useState(2)
  const [date, setDate] = useState(todayIso)
  const [occasion, setOccasion] = useState(occasions[0])
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return

    const form = event.currentTarget
    const formData = new FormData(form)
    const body = new URLSearchParams()
    formData.forEach((value, key) => body.append(key, String(value)))

    const summary: ConfirmedReservation = {
      reference: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      name: String(formData.get('name') ?? ''),
      date: String(formData.get('date') ?? date),
      time: String(formData.get('time') ?? time),
      guests: String(formData.get('guests') ?? guests),
      seating: String(formData.get('seating') ?? seating),
      occasion: String(formData.get('occasion') ?? occasion),
    }

    setState('pending')
    try {
      const response = await fetch('/booking-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      const isUnprocessedRegistration = /\bdata-netlify\s*=/i.test(
        await response.text(),
      )
      if (isUnprocessedRegistration) {
        if (import.meta.env.DEV) {
          setConfirmed(summary)
          setState('preview')
          return
        }
        throw new Error('Booking form handling is unavailable')
      }
      setConfirmed(summary)
      form.reset()
      setState('success')
    } catch {
      setState('error')
    }
  }

  if ((state === 'success' || state === 'preview') && confirmed) {
    return (
      <div className="rounded-[2rem] bg-paper p-6 shadow-[0_1px_0_rgba(38,45,26,.08)] sm:p-10">
        <span className="inline-block rounded-full bg-lemon px-4 py-1.5 text-xs font-bold tracking-wider text-olive-900 uppercase">
          {state === 'preview' ? 'Local preview confirmation' : 'Table requested'}
        </span>
        <h2 className="font-display mt-4 text-3xl font-medium text-olive-900 sm:text-4xl">
          See you soon, {confirmed.name}!
        </h2>
        <p className="mt-2 text-olive-700">
          {state === 'preview'
            ? 'Running in local dev mode — on a deployed Netlify site this sends directly to our host stand via Netlify Forms.'
            : 'We have received your reservation request and our host team will confirm shortly.'}
        </p>

        <dl className="mt-6 grid gap-4 rounded-2xl border border-olive-900/10 bg-white p-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold tracking-wider text-olive-500 uppercase">
              Reference
            </dt>
            <dd className="mt-1 font-semibold text-olive-900">
              {confirmed.reference}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wider text-olive-500 uppercase">
              Party size
            </dt>
            <dd className="mt-1 font-semibold text-olive-900">
              {confirmed.guests} {Number(confirmed.guests) === 1 ? 'guest' : 'guests'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wider text-olive-500 uppercase">
              Date &amp; time
            </dt>
            <dd className="mt-1 font-semibold text-olive-900">
              {confirmed.date} at {confirmed.time}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wider text-olive-500 uppercase">
              Seating &amp; occasion
            </dt>
            <dd className="mt-1 font-semibold text-olive-900">
              {confirmed.seating} · {confirmed.occasion}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              setConfirmed(null)
              setState('idle')
            }}
            className="rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream hover:bg-olive-700"
          >
            Make another reservation
          </button>
          <a
            href="/menu"
            className="rounded-full border border-olive-900/20 px-6 py-3 text-center font-semibold text-olive-900 hover:bg-cream"
          >
            Browse the menu →
          </a>
        </div>
      </div>
    )
  }

  return (
    <form
      name="booking"
      method="POST"
      action="/booking-form.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      onChange={() => {
        if (state === 'error') setState('idle')
      }}
      className="rounded-[2rem] bg-paper p-5 shadow-[0_1px_0_rgba(38,45,26,.08)] sm:p-10"
    >
      <input type="hidden" name="form-name" value="booking" />
      <p hidden>
        <label>
          Leave empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <fieldset disabled={state === 'pending'} className="space-y-6">
        <legend className="font-display mb-2 text-2xl font-medium text-olive-900 sm:text-3xl">
          Reserve your table
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>
            Date
            <input
              name="date"
              type="date"
              required
              min={todayIso()}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={field}
            />
          </label>

          <label className={label}>
            Number of guests
            <select
              name="guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className={field}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? 'guest' : 'guests'}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <span className={label} id="time-slot-label">
            Preferred seating time
          </span>
          <div
            role="radiogroup"
            aria-labelledby="time-slot-label"
            className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {timeSlots.map((slot) => (
              <label
                key={slot}
                className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-olive-900/15 bg-white px-3 py-2 text-sm font-medium text-olive-700 transition has-checked:border-olive-900 has-checked:bg-olive-900 has-checked:text-cream has-focus-visible:ring-2 has-focus-visible:ring-lemon"
              >
                <input
                  type="radio"
                  name="time"
                  value={slot}
                  checked={time === slot}
                  onChange={() => setTime(slot)}
                  className="sr-only"
                />
                {slot}
              </label>
            ))}
          </div>
        </div>

        <div>
          <span className={label} id="seating-label">
            Seating preference
          </span>
          <div
            role="radiogroup"
            aria-labelledby="seating-label"
            className="mt-2 flex flex-wrap gap-2"
          >
            {seatingOptions.map((option) => (
              <label
                key={option}
                className="min-h-[40px] cursor-pointer rounded-full border border-olive-900/15 bg-white px-4 py-2 text-sm font-medium text-olive-700 transition has-checked:border-olive-900 has-checked:bg-olive-900 has-checked:text-cream has-focus-visible:ring-2 has-focus-visible:ring-lemon"
              >
                <input
                  type="radio"
                  name="seating"
                  value={option}
                  checked={seating === option}
                  onChange={() => setSeating(option)}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>
            Occasion
            <select
              name="occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className={field}
            >
              {occasions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className={label}>
            Your name
            <input
              name="name"
              required
              autoComplete="name"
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
              required
              autoComplete="email"
              maxLength={254}
              placeholder="jane@example.com"
              className={field}
            />
          </label>
          <label className={label}>
            Phone number
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              maxLength={30}
              placeholder="(312) 555-0100"
              className={field}
            />
          </label>
        </div>

        <label className={label}>
          Dietary notes or special requests{' '}
          <span className="font-normal text-olive-500">(optional)</span>
          <textarea
            name="notes"
            rows={3}
            maxLength={1000}
            placeholder="Allergies, high chair, celebration dessert…"
            className={field}
          />
        </label>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <button
            type="submit"
            className="min-h-[48px] rounded-full bg-olive-900 px-8 py-3.5 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700 disabled:translate-y-0 disabled:opacity-60"
          >
            {state === 'pending' ? 'Submitting…' : 'Confirm table request'}
          </button>
          <p className="text-sm text-olive-500">
            Parties of 8+ or same-day tables: feel free to call too.
          </p>
        </div>
      </fieldset>

      {state === 'error' && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm text-olive-900"
        >
          We couldn’t send your reservation right now. Please try again or call
          our host stand at (312) 555-0147.
        </p>
      )}
    </form>
  )
}

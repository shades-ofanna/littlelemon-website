export function LemonMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 6c-3 0-5 1.6-6.4 3.4C11 10.6 6 16.8 6 24.6 6 33.6 13.8 42 24 42s18-8.4 18-17.4c0-7.8-5-14-11.6-15.2C29 7.6 27 6 24 6Z"
        fill="var(--color-lemon)"
      />
      <path
        d="M24 6c1.4-2.6 4.6-4 8.6-3.2-.8 3.6-3.6 5.8-7.4 5.6"
        fill="var(--color-olive-500)"
      />
      <path
        d="M15 22c1.6-4.4 5-7 9-7.6"
        stroke="#fff"
        strokeOpacity=".7"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

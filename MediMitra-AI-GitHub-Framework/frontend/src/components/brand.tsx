export function Brand({
  href = '#home',
  label = 'MediMitra AI home',
}: {
  href?: string
  label?: string
}) {
  return (
    <a className="brand" href={href} aria-label={label}>
      <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true" fill="currentColor">
        <path d="M22 42C18 35 1 32 2 13C13 14 25 24 22 42Z" />
        <path d="M24 42C28 35 45 32 44 13C33 14 21 24 24 42Z" fill="var(--green)" />
        <path
          d="M23 27C21 20 7 14 16 6C19 4 22 5 23 8C26 2 34 5 34 11C34 17 26 20 23 27Z"
          fill="var(--teal)"
        />
      </svg>
      <span>
        MediMitra <b>AI</b>
      </span>
    </a>
  )
}

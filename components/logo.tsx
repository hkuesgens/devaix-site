import Link from 'next/link'

export function Logo({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      aria-label={label}
    >
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-md border border-border bg-card text-sm font-bold tracking-tight text-foreground shadow-sm"
      >
        D<span className="text-primary">A</span>
      </span>
      <span aria-hidden="true" className="text-xl font-semibold tracking-tight text-foreground">
        Dev<span className="text-primary">Aix</span>
      </span>
    </Link>
  )
}

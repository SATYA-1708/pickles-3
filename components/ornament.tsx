import { cn } from '@/lib/utils'

export function Ornament({
  className,
  tone = 'gold',
}: {
  className?: string
  tone?: 'gold' | 'cream'
}) {
  const color = tone === 'gold' ? 'text-gold' : 'text-cream'
  return (
    <div className={cn('flex items-center justify-center gap-3', color, className)}>
      <span className="h-px w-10 bg-current opacity-40 sm:w-16" />
      <svg width="34" height="12" viewBox="0 0 34 12" fill="none" aria-hidden="true">
        <path
          d="M17 1.5 22 6l-5 4.5L12 6l5-4.5Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <circle cx="4" cy="6" r="1.4" fill="currentColor" />
        <circle cx="30" cy="6" r="1.4" fill="currentColor" />
      </svg>
      <span className="h-px w-10 bg-current opacity-40 sm:w-16" />
    </div>
  )
}

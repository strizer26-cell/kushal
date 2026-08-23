import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  markClassName?: string
  showText?: boolean
  textClassName?: string
  tagline?: boolean
}

/**
 * KaushalPulse brand mark: a rounded government-blue tile with a pulse/heartbeat
 * signal — evoking a live "pulse" on skilling outcomes.
 */
export function Logo({
  className,
  markClassName,
  showText = true,
  textClassName,
  tagline = false,
}: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm',
          markClassName,
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-5"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12h4l2.5-7 4 14 2.5-7H22" />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              'text-base font-semibold tracking-tight text-foreground',
              textClassName,
            )}
          >
            Kaushal<span className="text-primary">Pulse</span>
          </span>
          {tagline && (
            <span className="mt-1 text-[11px] font-medium text-muted-foreground">
              Skilling Outcomes Tracking
            </span>
          )}
        </div>
      )}
    </div>
  )
}

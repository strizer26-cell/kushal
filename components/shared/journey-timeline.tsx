import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/format'
import type { JourneyStage } from '@/lib/types'

/**
 * The trainee journey stepper: Enrolled -> Training -> Certified -> Placement
 * -> Employed -> Follow-up -> Retention. Rendered vertically for narrow
 * layouts and used in both the trainee dashboard and the admin passport.
 */
export function JourneyTimeline({ stages }: { stages: JourneyStage[] }) {
  return (
    <ol className="relative flex flex-col">
      {stages.map((stage, i) => {
        const isLast = i === stages.length - 1
        const done = stage.state === 'completed'
        const current = stage.state === 'current'
        return (
          <li key={stage.key} className="relative flex gap-4 pb-6 last:pb-0">
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-7 left-3.5 h-[calc(100%-1.25rem)] w-px -translate-x-1/2',
                  done ? 'bg-success' : 'bg-border',
                )}
              />
            )}
            <span
              className={cn(
                'relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold',
                done && 'border-success bg-success text-success-foreground',
                current &&
                  'border-primary bg-primary/10 text-primary ring-4 ring-primary/10',
                stage.state === 'pending' &&
                  'border-border bg-background text-muted-foreground',
              )}
            >
              {done ? <Check className="size-3.5" /> : i + 1}
            </span>
            <div className="flex min-w-0 flex-col pt-0.5">
              <span
                className={cn(
                  'text-sm font-medium',
                  current ? 'text-foreground' : 'text-foreground/90',
                  stage.state === 'pending' && 'text-muted-foreground',
                )}
              >
                {stage.label}
              </span>
              <span className="text-xs text-muted-foreground">
                {done && stage.date
                  ? `Completed ${formatDate(stage.date)}`
                  : current
                    ? 'In progress'
                    : 'Upcoming'}
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

import { cn } from '@/lib/utils'
import type { BadgeIntent } from '@/lib/labels'

const intentClasses: Record<BadgeIntent, string> = {
  success: 'bg-success/12 text-success border-success/25',
  warning: 'bg-warning/15 text-warning-foreground border-warning/40',
  critical: 'bg-destructive/12 text-destructive border-destructive/25',
  info: 'bg-info/12 text-info border-info/25',
  neutral: 'bg-muted text-muted-foreground border-border',
}

interface StatusBadgeProps {
  intent: BadgeIntent
  children: React.ReactNode
  className?: string
  dot?: boolean
}

/**
 * Semantic status pill used across roles for employment, verification and
 * training states. Colors are driven by design tokens, never raw values.
 */
export function StatusBadge({
  intent,
  children,
  className,
  dot = true,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-6 w-fit items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium whitespace-nowrap',
        intentClasses[intent],
        className,
      )}
    >
      {dot && (
        <span
          className={cn('size-1.5 shrink-0 rounded-full', {
            'bg-success': intent === 'success',
            'bg-warning': intent === 'warning',
            'bg-destructive': intent === 'critical',
            'bg-info': intent === 'info',
            'bg-muted-foreground': intent === 'neutral',
          })}
        />
      )}
      {children}
    </span>
  )
}

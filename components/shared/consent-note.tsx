import { ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Privacy / consent messaging shown before collecting outcome data — reflects
 * the requirement that trainees consent to follow-up tracking and that
 * personal data is handled responsibly.
 */
export function ConsentNote({
  className,
  variant = 'inline',
}: {
  className?: string
  variant?: 'inline' | 'card'
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-2.5 text-xs text-muted-foreground',
        variant === 'card' &&
          'rounded-lg border border-border bg-muted/40 p-3',
        className,
      )}
    >
      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" />
      <p className="text-pretty leading-relaxed">
        Your responses are used only to improve skilling programmes and are
        handled in line with data-protection norms. You consented to periodic
        follow-ups at enrolment and can opt out anytime.
      </p>
    </div>
  )
}

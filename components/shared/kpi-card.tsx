import { ArrowDownRight, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { OutcomeMetric } from '@/lib/types'

const intentAccent: Record<string, string> = {
  primary: 'text-primary',
  success: 'text-success',
  warning: 'text-warning-foreground',
  info: 'text-info',
  neutral: 'text-muted-foreground',
}

const intentBg: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/12 text-success',
  warning: 'bg-warning/15 text-warning-foreground',
  info: 'bg-info/12 text-info',
  neutral: 'bg-muted text-muted-foreground',
}

interface KpiCardProps {
  metric: OutcomeMetric
  icon?: LucideIcon
}

export function KpiCard({ metric, icon: Icon }: KpiCardProps) {
  const intent = metric.intent ?? 'neutral'
  const trendUp = (metric.trend ?? 0) >= 0

  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="text-sm font-medium text-muted-foreground text-pretty">
            {metric.label}
          </span>
          {Icon && (
            <span
              className={cn(
                'flex size-8 shrink-0 items-center justify-center rounded-lg',
                intentBg[intent],
              )}
            >
              <Icon className="size-4" />
            </span>
          )}
        </div>
        <div className="flex items-end gap-2">
          <span
            className={cn(
              'font-mono text-3xl font-semibold tracking-tight tabular-nums',
              intentAccent[intent],
            )}
          >
            {metric.value}
          </span>
          {metric.trend !== undefined && (
            <span
              className={cn(
                'mb-1 inline-flex items-center gap-0.5 text-xs font-medium',
                trendUp ? 'text-success' : 'text-destructive',
              )}
            >
              {trendUp ? (
                <ArrowUpRight className="size-3.5" />
              ) : (
                <ArrowDownRight className="size-3.5" />
              )}
              {Math.abs(metric.trend)}%
            </span>
          )}
        </div>
        {metric.helpText && (
          <span className="text-xs text-muted-foreground">
            {metric.helpText}
          </span>
        )}
      </CardContent>
    </Card>
  )
}

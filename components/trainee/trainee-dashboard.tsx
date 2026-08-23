'use client'

import {
  Briefcase,
  MapPin,
  TrendingUp,
  BadgeCheck,
  CalendarClock,
  IndianRupee,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/shared/status-badge'
import { JourneyTimeline } from '@/components/shared/journey-timeline'
import { WageProgressionChart } from '@/components/charts/wage-progression-chart'
import {
  employmentStatusLabels,
  employmentStatusIntent,
  verificationStatusLabels,
  verificationStatusIntent,
  trainingStatusLabels,
  trainingStatusIntent,
} from '@/lib/labels'
import { formatINR, formatDate } from '@/lib/format'
import type { Trainee } from '@/lib/types'

export function TraineeDashboard({
  trainee,
  onUpdateEmployment,
}: {
  trainee: Trainee
  onUpdateEmployment: () => void
}) {
  const emp = trainee.employment
  const initials = trainee.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="flex flex-col gap-5">
      {/* Passport header */}
      <Card className="overflow-hidden">
        <div className="h-1.5 w-full bg-primary" />
        <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="size-14 border border-border">
              <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold tracking-tight">
                  {trainee.name}
                </h2>
                <StatusBadge
                  intent={trainingStatusIntent[trainee.trainingStatus]}
                >
                  {trainingStatusLabels[trainee.trainingStatus]}
                </StatusBadge>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {trainee.id}
              </span>
              <span className="text-sm text-muted-foreground">
                {trainee.programName} · {trainee.district}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <StatusBadge
              intent={emp.verification === 'verified' ? 'success' : 'neutral'}
            >
              <BadgeCheck className="size-3.5" />
              {emp.verification === 'verified'
                ? 'Employer verified'
                : 'Self-reported'}
            </StatusBadge>
            <span className="text-xs text-muted-foreground">
              Provider: {trainee.providerName}
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Journey */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Your Outcome Journey</CardTitle>
            <CardDescription>
              From enrolment to long-term retention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <JourneyTimeline stages={trainee.journey} />
          </CardContent>
        </Card>

        {/* Employment + wage */}
        <div className="flex flex-col gap-5 lg:col-span-2">
          <Card>
            <CardHeader className="flex-row items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <CardTitle className="text-base">Current Employment</CardTitle>
                <CardDescription>Your latest reported status</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={onUpdateEmployment}>
                Update
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge intent={employmentStatusIntent[emp.status]}>
                  {employmentStatusLabels[emp.status]}
                </StatusBadge>
                {emp.verification !== 'not_applicable' && (
                  <StatusBadge intent={verificationStatusIntent[emp.verification]}>
                    {verificationStatusLabels[emp.verification]}
                  </StatusBadge>
                )}
              </div>

              {(emp.status === 'employed' ||
                emp.status === 'apprenticeship') && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Detail
                    icon={<Briefcase className="size-4" />}
                    label="Role & employer"
                    value={`${emp.jobRole} · ${emp.employerName}`}
                  />
                  <Detail
                    icon={<IndianRupee className="size-4" />}
                    label="Monthly wage"
                    value={emp.monthlyWage ? formatINR(emp.monthlyWage) : '—'}
                  />
                  <Detail
                    icon={<MapPin className="size-4" />}
                    label="Location"
                    value={emp.workLocation ?? '—'}
                  />
                  <Detail
                    icon={<CalendarClock className="size-4" />}
                    label="Started"
                    value={formatDate(emp.startDate)}
                  />
                </div>
              )}

              {emp.status === 'self_employed' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Detail
                    icon={<Briefcase className="size-4" />}
                    label="Business"
                    value={emp.businessType ?? '—'}
                  />
                  <Detail
                    icon={<IndianRupee className="size-4" />}
                    label="Income range"
                    value={emp.incomeRange ?? '—'}
                  />
                </div>
              )}

              {emp.status === 'looking' && (
                <p className="rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm text-warning-foreground">
                  You&apos;re currently marked as looking for work. Completing
                  your follow-up survey helps us connect you with better
                  opportunities.
                </p>
              )}
            </CardContent>
          </Card>

          {emp.wageProgression && emp.wageProgression.length > 1 && (
            <Card>
              <CardHeader className="flex-row items-center justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <CardTitle className="text-base">Wage Progression</CardTitle>
                  <CardDescription>
                    How your earnings have grown since certification
                  </CardDescription>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-success">
                  <TrendingUp className="size-4" />
                  +
                  {Math.round(
                    ((emp.wageProgression[emp.wageProgression.length - 1]
                      .amount -
                      emp.wageProgression[0].amount) /
                      emp.wageProgression[0].amount) *
                      100,
                  )}
                  %
                </span>
              </CardHeader>
              <CardContent>
                <WageProgressionChart
                  data={emp.wageProgression}
                  className="aspect-[16/7] w-full"
                />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        {icon}
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-sm font-medium text-pretty">{value}</span>
      </div>
    </div>
  )
}

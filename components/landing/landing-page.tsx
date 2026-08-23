'use client'

import Image from 'next/image'
import {
  ArrowRight,
  BarChart3,
  Building2,
  GraduationCap,
  LineChart,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useApp } from '@/context/app-context'
import { cn } from '@/lib/utils'
import type { Role } from '@/lib/types'

const roles: {
  role: Role
  title: string
  audience: string
  description: string
  icon: typeof GraduationCap
  points: string[]
}[] = [
  {
    role: 'trainee',
    title: 'Trainee',
    audience: 'Graduates & candidates',
    description:
      'Report your employment, track your Outcome Passport and complete follow-up check-ins.',
    icon: GraduationCap,
    points: ['Outcome Passport', 'Update employment', 'Follow-up surveys'],
  },
  {
    role: 'employer',
    title: 'Employer',
    audience: 'Hiring organisations',
    description:
      'Verify employment claims of skilling graduates and confirm wages and job roles.',
    icon: Building2,
    points: ['Verify hires', 'Confirm wages', 'Track your workforce'],
  },
  {
    role: 'admin',
    title: 'Programme Admin',
    audience: 'Skill Mission & PMU',
    description:
      'Monitor outcomes, retention and skill gaps across districts, courses and providers.',
    icon: BarChart3,
    points: ['Outcome analytics', 'Skill-gap detection', 'AI insights'],
  },
]

const measures = [
  {
    icon: TrendingUp,
    title: 'Employment outcomes',
    text: 'Placement, self-employment and apprenticeship rates by course and district.',
  },
  {
    icon: LineChart,
    title: 'Wage progression',
    text: 'How earnings grow from certification through 3, 6 and 12 months.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified data',
    text: 'Employer-confirmed employment for credible, auditable outcomes.',
  },
]

export function LandingPage() {
  const { setRole } = useApp()

  return (
    <div className="min-h-dvh bg-background">
      {/* Top bar */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Logo tagline />
          <span className="hidden rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
            Skill Development Mission
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              Outcome tracking for skilling programmes
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              From training completion to real{' '}
              <span className="text-primary">livelihood outcomes</span>.
            </h1>
            <p className="max-w-xl text-base text-muted-foreground text-pretty">
              KaushalPulse closes the loop after certification — tracking
              whether trainees found work, how their wages progressed, how long
              they stayed employed, and where skill gaps remain. So programmes
              can be measured on impact, not just enrolment.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={() => setRole('admin')}>
                Explore the dashboard
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setRole('trainee')}
              >
                I&apos;m a trainee
              </Button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border shadow-sm">
            <Image
              src="/images/skilling-hero.png"
              alt="Vocational trainees working in a modern skill-development workshop"
              width={720}
              height={560}
              priority
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-4 bg-gradient-to-t from-foreground/85 to-transparent p-5 pt-12">
              <HeroStat value="68%" label="Employment rate" />
              <HeroStat value="81%" label="6-month retention" />
              <HeroStat value="₹18.4k" label="Avg monthly wage" />
            </div>
          </div>
        </div>
      </section>

      {/* Role selection */}
      <section className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <div className="mb-5 flex flex-col gap-1">
          <h2 className="text-lg font-semibold tracking-tight">
            Choose your role to continue
          </h2>
          <p className="text-sm text-muted-foreground">
            Each role has a tailored view of the skilling-outcome lifecycle.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {roles.map((r) => (
            <Card
              key={r.role}
              className="group cursor-pointer transition-colors hover:border-primary/40"
              onClick={() => setRole(r.role)}
            >
              <CardContent className="flex flex-col gap-4 p-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <r.icon className="size-5.5" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-base font-semibold">{r.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {r.audience}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground text-pretty">
                  {r.description}
                </p>
                <ul className="flex flex-col gap-1.5">
                  {r.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-xs text-foreground/80"
                    >
                      <span className="size-1 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Enter as {r.title}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* What we measure */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-border bg-muted/30 p-6 sm:p-8">
          <h2 className="text-lg font-semibold tracking-tight">
            What KaushalPulse measures
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {measures.map((m) => (
              <div key={m.title} className="flex flex-col gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-background text-primary shadow-sm">
                  <m.icon className="size-4.5" />
                </span>
                <span className="text-sm font-semibold">{m.title}</span>
                <span className="text-sm text-muted-foreground text-pretty">
                  {m.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <Logo showText={false} />
          <span>
            KaushalPulse — a skilling outcomes prototype. Demo data only.
          </span>
        </div>
      </footer>
    </div>
  )
}

function HeroStat({
  value,
  label,
  className,
}: {
  value: string
  label: string
  className?: string
}) {
  return (
    <div className={cn('flex flex-col', className)}>
      <span className="font-mono text-2xl font-semibold text-background">
        {value}
      </span>
      <span className="text-xs font-medium text-background/80">{label}</span>
    </div>
  )
}

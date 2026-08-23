'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from '@/components/ui/field'
import { ConsentNote } from '@/components/shared/consent-note'
import { updateEmployment } from '@/services/traineeService'
import { employmentStatusLabels, nonPlacementReasonLabels } from '@/lib/labels'
import { cn } from '@/lib/utils'
import type {
  Trainee,
  EmploymentStatus,
  TrainingRelevance,
  NonPlacementReason,
} from '@/lib/types'

const statusOptions: { value: EmploymentStatus; hint: string }[] = [
  { value: 'employed', hint: 'Working for a salaried employer' },
  { value: 'self_employed', hint: 'Running your own business or trade' },
  { value: 'apprenticeship', hint: 'In a paid apprenticeship or OJT' },
  { value: 'looking', hint: 'Certified but seeking work' },
  { value: 'studying', hint: 'Pursuing further education' },
]

export function EmploymentForm({
  trainee,
  onDone,
}: {
  trainee: Trainee
  onDone: () => void
}) {
  const [status, setStatus] = useState<EmploymentStatus>(
    trainee.employment.status,
  )
  const [employerName, setEmployerName] = useState(
    trainee.employment.employerName ?? '',
  )
  const [jobRole, setJobRole] = useState(trainee.employment.jobRole ?? '')
  const [wage, setWage] = useState(
    trainee.employment.monthlyWage?.toString() ?? '',
  )
  const [location, setLocation] = useState(
    trainee.employment.workLocation ?? '',
  )
  const [relevance, setRelevance] = useState<TrainingRelevance>(
    trainee.employment.trainingRelevance ?? 'highly_relevant',
  )
  const [businessType, setBusinessType] = useState(
    trainee.employment.businessType ?? '',
  )
  const [reason, setReason] = useState<NonPlacementReason>(
    trainee.employment.nonPlacementReason ?? 'lack_of_opportunities',
  )
  const [submitting, setSubmitting] = useState(false)

  const showJob = status === 'employed' || status === 'apprenticeship'
  const showBusiness = status === 'self_employed'
  const showReason = status === 'looking'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    await updateEmployment(trainee.id, {
      ...trainee.employment,
      status,
      employerName: showJob ? employerName : undefined,
      jobRole: showJob ? jobRole : undefined,
      monthlyWage: showJob && wage ? Number(wage) : undefined,
      workLocation: showJob ? location : undefined,
      trainingRelevance: showJob ? relevance : undefined,
      businessType: showBusiness ? businessType : undefined,
      nonPlacementReason: showReason ? reason : undefined,
      verification: showJob ? 'pending' : 'not_applicable',
    })
    setSubmitting(false)
    toast.success('Employment details updated', {
      description:
        status === 'employed'
          ? 'Sent to your employer for verification.'
          : 'Thank you — your outcome record is up to date.',
    })
    onDone()
  }

  return (
    <Card className="mx-auto w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="text-base">Update Employment Status</CardTitle>
        <CardDescription>
          Keep your Outcome Passport current. This helps improve skilling
          programmes for future trainees.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <FieldGroup>
            <Field>
              <FieldLabel>What is your current status?</FieldLabel>
              <RadioGroup
                value={status}
                onValueChange={(v) => setStatus(v as EmploymentStatus)}
                className="grid gap-2.5 sm:grid-cols-2"
              >
                {statusOptions.map((opt) => (
                  <label
                    key={opt.value}
                    className={cn(
                      'flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 transition-colors',
                      'has-[[data-checked]]:border-primary has-[[data-checked]]:bg-primary/5',
                    )}
                  >
                    <RadioGroupItem value={opt.value} className="mt-0.5" />
                    <span className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">
                        {employmentStatusLabels[opt.value]}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {opt.hint}
                      </span>
                    </span>
                  </label>
                ))}
              </RadioGroup>
            </Field>

            {showJob && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="jobRole">Job role</FieldLabel>
                    <Input
                      id="jobRole"
                      value={jobRole}
                      onChange={(e) => setJobRole(e.target.value)}
                      placeholder="e.g. Electrical Technician"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="employer">Employer name</FieldLabel>
                    <Input
                      id="employer"
                      value={employerName}
                      onChange={(e) => setEmployerName(e.target.value)}
                      placeholder="e.g. ABC Electrical Services"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="wage">Monthly wage (₹)</FieldLabel>
                    <Input
                      id="wage"
                      type="number"
                      inputMode="numeric"
                      value={wage}
                      onChange={(e) => setWage(e.target.value)}
                      placeholder="18000"
                      min={0}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="location">Work location</FieldLabel>
                    <Input
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City, State"
                    />
                  </Field>
                </div>
                <Field>
                  <FieldLabel>
                    Is this job related to your training?
                  </FieldLabel>
                  <Select
                    value={relevance}
                    onValueChange={(v) =>
                      setRelevance(v as TrainingRelevance)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="highly_relevant">
                        Highly relevant
                      </SelectItem>
                      <SelectItem value="somewhat_relevant">
                        Somewhat relevant
                      </SelectItem>
                      <SelectItem value="not_relevant">Not relevant</SelectItem>
                    </SelectContent>
                  </Select>
                  <FieldDescription>
                    Helps us measure whether training matches real jobs.
                  </FieldDescription>
                </Field>
              </>
            )}

            {showBusiness && (
              <Field>
                <FieldLabel htmlFor="business">
                  What kind of business or trade?
                </FieldLabel>
                <Input
                  id="business"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  placeholder="e.g. Home care services"
                  required
                />
              </Field>
            )}

            {showReason && (
              <Field>
                <FieldLabel>
                  What&apos;s the main reason you haven&apos;t been placed?
                </FieldLabel>
                <Select
                  value={reason}
                  onValueChange={(v) => setReason(v as NonPlacementReason)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(
                      Object.keys(
                        nonPlacementReasonLabels,
                      ) as NonPlacementReason[]
                    ).map((r) => (
                      <SelectItem key={r} value={r}>
                        {nonPlacementReasonLabels[r]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldDescription>
                  Your feedback directly informs curriculum and placement
                  improvements.
                </FieldDescription>
              </Field>
            )}
          </FieldGroup>

          <ConsentNote variant="card" />

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onDone}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting && (
                <Loader2 data-icon="inline-start" className="animate-spin" />
              )}
              Save details
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

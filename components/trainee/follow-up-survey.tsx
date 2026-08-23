'use client'

import { useState } from 'react'
import { Loader2, ClipboardCheck } from 'lucide-react'
import { toast } from 'sonner'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from '@/components/ui/field'
import { ConsentNote } from '@/components/shared/consent-note'
import { submitFollowUp, type FollowUpAnswers } from '@/services/followUpService'
import { cn } from '@/lib/utils'
import type { Trainee } from '@/lib/types'

const employmentOptions = [
  { value: 'still_employed', label: 'Still in the same job' },
  { value: 'changed_job', label: 'Changed to a new job' },
  { value: 'lost_job', label: 'No longer employed' },
  { value: 'promoted', label: 'Promoted / took on more responsibility' },
]

const relatednessOptions = [
  { value: 'yes', label: 'Yes, directly' },
  { value: 'partly', label: 'Partly' },
  { value: 'no', label: 'No' },
]

const skillChoices = [
  'Advanced technical skills',
  'Digital / computer literacy',
  'Communication & soft skills',
  'Safety & compliance',
  'Financial / business basics',
  'English language',
]

export function FollowUpSurvey({
  trainee,
  onDone,
}: {
  trainee: Trainee
  onDone: () => void
}) {
  const [employmentStatus, setEmploymentStatus] = useState('still_employed')
  const [workRelated, setWorkRelated] = useState('yes')
  const [missingSkills, setMissingSkills] = useState<string[]>([])
  const [challenge, setChallenge] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function toggleSkill(skill: string, checked: boolean) {
    setMissingSkills((prev) =>
      checked ? [...prev, skill] : prev.filter((s) => s !== skill),
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    const answers: FollowUpAnswers = {
      employmentStatus,
      workRelatedToTraining: workRelated,
      missingSkills,
      biggestChallenge: challenge,
      additionalNotes: notes,
    }
    await submitFollowUp(trainee.id, answers)
    setSubmitting(false)
    toast.success('Follow-up submitted', {
      description: 'Thank you — your responses strengthen the programme.',
    })
    onDone()
  }

  return (
    <Card className="mx-auto w-full max-w-2xl">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ClipboardCheck className="size-5" />
          </span>
          <div className="flex flex-col gap-0.5">
            <CardTitle className="text-base">180-Day Follow-up Survey</CardTitle>
            <CardDescription>
              A few quick questions about how things are going since your
              placement.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <FieldGroup>
            <Field>
              <FieldLabel>
                How is your employment situation right now?
              </FieldLabel>
              <RadioGroup
                value={employmentStatus}
                onValueChange={setEmploymentStatus}
                className="flex flex-col gap-2"
              >
                {employmentOptions.map((opt) => (
                  <label
                    key={opt.value}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 transition-colors',
                      'has-[[data-checked]]:border-primary has-[[data-checked]]:bg-primary/5',
                    )}
                  >
                    <RadioGroupItem value={opt.value} />
                    <span className="text-sm font-medium">{opt.label}</span>
                  </label>
                ))}
              </RadioGroup>
            </Field>

            <Field>
              <FieldLabel>Is your current work related to your training?</FieldLabel>
              <RadioGroup
                value={workRelated}
                onValueChange={setWorkRelated}
                className="flex flex-wrap gap-2"
              >
                {relatednessOptions.map((opt) => (
                  <label
                    key={opt.value}
                    className={cn(
                      'flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 transition-colors',
                      'has-[[data-checked]]:border-primary has-[[data-checked]]:bg-primary/5',
                    )}
                  >
                    <RadioGroupItem value={opt.value} />
                    <span className="text-sm font-medium">{opt.label}</span>
                  </label>
                ))}
              </RadioGroup>
            </Field>

            <Field>
              <FieldLabel>
                Which skills do you wish your training had covered more?
              </FieldLabel>
              <FieldDescription>
                Select all that apply — this feeds directly into curriculum
                improvements.
              </FieldDescription>
              <div className="grid gap-2 sm:grid-cols-2">
                {skillChoices.map((skill) => {
                  const checked = missingSkills.includes(skill)
                  return (
                    <label
                      key={skill}
                      className={cn(
                        'flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 transition-colors',
                        checked && 'border-primary bg-primary/5',
                      )}
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(v) => toggleSkill(skill, v === true)}
                      />
                      <span className="text-sm">{skill}</span>
                    </label>
                  )
                })}
              </div>
            </Field>

            <Field>
              <FieldLabel htmlFor="challenge">
                What has been your biggest challenge since placement?
              </FieldLabel>
              <Textarea
                id="challenge"
                value={challenge}
                onChange={(e) => setChallenge(e.target.value)}
                placeholder="e.g. commuting distance, keeping up with new machinery…"
                rows={2}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="notes">
                {"Anything else you'd like to share?"}
              </FieldLabel>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional"
                rows={2}
              />
            </Field>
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
              Submit follow-up
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

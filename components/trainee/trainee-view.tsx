'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { ArrowLeft, ClipboardCheck, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { TraineeDashboard } from '@/components/trainee/trainee-dashboard'
import { EmploymentForm } from '@/components/trainee/employment-form'
import { FollowUpSurvey } from '@/components/trainee/follow-up-survey'
import { getCurrentTrainee } from '@/services/traineeService'

type View = 'dashboard' | 'employment' | 'followup'

export function TraineeView() {
  const { data: trainee, isLoading } = useSWR('current-trainee', getCurrentTrainee)
  const [view, setView] = useState<View>('dashboard')

  if (isLoading || !trainee) {
    return (
      <div className="flex flex-col gap-5">
        <Skeleton className="h-28 w-full rounded-xl" />
        <div className="grid gap-5 lg:grid-cols-3">
          <Skeleton className="h-80 rounded-xl lg:col-span-1" />
          <Skeleton className="h-80 rounded-xl lg:col-span-2" />
        </div>
      </div>
    )
  }

  const pendingFollowUp = trainee.followUps.find(
    (f) => f.status === 'pending' || f.status === 'overdue',
  )

  if (view === 'employment') {
    return (
      <div className="flex flex-col gap-4">
        <BackButton onClick={() => setView('dashboard')} />
        <EmploymentForm trainee={trainee} onDone={() => setView('dashboard')} />
      </div>
    )
  }

  if (view === 'followup') {
    return (
      <div className="flex flex-col gap-4">
        <BackButton onClick={() => setView('dashboard')} />
        <FollowUpSurvey trainee={trainee} onDone={() => setView('dashboard')} />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      {pendingFollowUp && (
        <Alert>
          <ClipboardCheck />
          <AlertTitle>Your {pendingFollowUp.label} is due</AlertTitle>
          <AlertDescription className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Completing it takes two minutes and helps improve skilling for
              everyone.
            </span>
            <Button size="sm" onClick={() => setView('followup')}>
              Start survey
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setView('employment')}>
          <FileText data-icon="inline-start" />
          Update employment
        </Button>
        <Button variant="outline" size="sm" onClick={() => setView('followup')}>
          <ClipboardCheck data-icon="inline-start" />
          Follow-up survey
        </Button>
      </div>

      <TraineeDashboard
        trainee={trainee}
        onUpdateEmployment={() => setView('employment')}
      />
    </div>
  )
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="ghost" size="sm" className="self-start" onClick={onClick}>
      <ArrowLeft data-icon="inline-start" />
      Back to passport
    </Button>
  )
}

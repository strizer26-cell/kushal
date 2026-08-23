import type {
  EmploymentStatus,
  TrainingStatus,
  VerificationStatus,
  TrainingRelevance,
  NonPlacementReason,
} from '@/lib/types'

export const employmentStatusLabels: Record<EmploymentStatus, string> = {
  employed: 'Employed',
  self_employed: 'Self-employed',
  apprenticeship: 'Apprenticeship',
  looking: 'Looking for work',
  studying: 'Studying',
  other: 'Other',
}

export const trainingStatusLabels: Record<TrainingStatus, string> = {
  enrolled: 'Enrolled',
  in_training: 'In training',
  completed: 'Completed',
  certified: 'Certified',
  dropped_out: 'Dropped out',
}

export const verificationStatusLabels: Record<VerificationStatus, string> = {
  verified: 'Verified',
  pending: 'Pending verification',
  rejected: 'Rejected',
  not_applicable: 'Not applicable',
}

export const trainingRelevanceLabels: Record<TrainingRelevance, string> = {
  highly_relevant: 'Highly Relevant',
  somewhat_relevant: 'Somewhat Relevant',
  not_relevant: 'Not Relevant',
}

export const nonPlacementReasonLabels: Record<NonPlacementReason, string> = {
  skill_mismatch: 'Skill mismatch',
  lack_of_opportunities: 'Lack of opportunities',
  location_transport: 'Location / transport',
  salary_expectations: 'Salary expectations',
  personal_reasons: 'Personal reasons',
  other: 'Other',
}

// Intent used by StatusBadge to pick a semantic color.
export type BadgeIntent =
  | 'success'
  | 'warning'
  | 'critical'
  | 'info'
  | 'neutral'

export const employmentStatusIntent: Record<EmploymentStatus, BadgeIntent> = {
  employed: 'success',
  self_employed: 'success',
  apprenticeship: 'info',
  looking: 'warning',
  studying: 'info',
  other: 'neutral',
}

export const verificationStatusIntent: Record<VerificationStatus, BadgeIntent> =
  {
    verified: 'success',
    pending: 'warning',
    rejected: 'critical',
    not_applicable: 'neutral',
  }

export const trainingStatusIntent: Record<TrainingStatus, BadgeIntent> = {
  enrolled: 'neutral',
  in_training: 'info',
  completed: 'info',
  certified: 'success',
  dropped_out: 'critical',
}

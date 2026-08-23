// ---------------------------------------------------------------------------
// KaushalPulse domain types
// These model the trainee journey:
// Training -> Certification -> Placement -> Employment -> Wage progression
//   -> Retention -> Skill gaps -> Programme improvement
// ---------------------------------------------------------------------------

export type Role = 'trainee' | 'employer' | 'admin'

export type JourneyStageKey =
  | 'enrolled'
  | 'training_completed'
  | 'certified'
  | 'placement'
  | 'employed'
  | 'followup_3m'
  | 'retention_6m'

export type StageState = 'completed' | 'current' | 'pending'

export interface JourneyStage {
  key: JourneyStageKey
  label: string
  state: StageState
  date?: string
}

export type EmploymentStatus =
  | 'employed'
  | 'self_employed'
  | 'apprenticeship'
  | 'looking'
  | 'studying'
  | 'other'

export type TrainingStatus =
  | 'enrolled'
  | 'in_training'
  | 'completed'
  | 'certified'
  | 'dropped_out'

export type VerificationStatus = 'verified' | 'pending' | 'rejected' | 'not_applicable'

export type TrainingRelevance =
  | 'highly_relevant'
  | 'somewhat_relevant'
  | 'not_relevant'

export type NonPlacementReason =
  | 'skill_mismatch'
  | 'lack_of_opportunities'
  | 'location_transport'
  | 'salary_expectations'
  | 'personal_reasons'
  | 'other'

export interface WagePoint {
  label: string // e.g. "At certification", "3 months"
  amount: number // monthly wage in INR
}

export interface EmploymentRecord {
  status: EmploymentStatus
  employerName?: string
  jobRole?: string
  startDate?: string
  monthlyWage?: number
  workLocation?: string
  trainingRelevance?: TrainingRelevance
  verification: VerificationStatus
  // self-employed fields
  businessType?: string
  businessStartDate?: string
  incomeRange?: string
  numberOfWorkers?: number
  // unemployed fields
  nonPlacementReason?: NonPlacementReason
  wageProgression?: WagePoint[]
}

export interface FollowUp {
  id: string
  milestone: '30_day' | '90_day' | '180_day' | '365_day'
  label: string
  status: 'completed' | 'pending' | 'overdue'
  completedOn?: string
}

export interface TrainingProvider {
  id: string
  name: string
  district: string
}

export interface TrainingProgram {
  id: string
  name: string
  sector: string
}

export interface Skill {
  id: string
  name: string
}

export interface Trainee {
  id: string
  name: string
  district: string
  programId: string
  programName: string
  providerId: string
  providerName: string
  gender: 'M' | 'F'
  age: number
  cohort: string
  consentGiven: boolean
  trainingStatus: TrainingStatus
  journey: JourneyStage[]
  employment: EmploymentRecord
  followUps: FollowUp[]
  lastFollowUp?: string
  retentionMonths: number
}

export interface Employer {
  id: string
  name: string
  sector: string
  district: string
  verifiedCount: number
}

export interface VerificationRequest {
  id: string
  traineeId: string
  traineeName: string
  jobRole: string
  reportedEmployer: string
  joiningDate: string
  monthlyWage: number
  status: VerificationStatus
}

// ------------------------------- Analytics ---------------------------------

export interface OutcomeMetric {
  key: string
  label: string
  value: string
  helpText?: string
  trend?: number // percentage point change vs previous period
  intent?: 'primary' | 'success' | 'warning' | 'info' | 'neutral'
}

export interface FunnelStage {
  key: string
  label: string
  value: number
}

export interface DistrictPerformance {
  district: string
  employmentRate: number
  trainees: number
  retention: number
}

export interface CourseAnalytics {
  course: string
  trainees: number
  completion: number
  employment: number
  retention: number
  averageWage: number
}

export type DemandLevel = 'HIGH' | 'MEDIUM' | 'LOW'

export interface SkillGap {
  skill: string
  course: string
  employerDemand: DemandLevel
  trainingCoverage: DemandLevel
  demandScore: number // 0-100
  coverageScore: number // 0-100
}

export interface NonPlacementBreakdown {
  reason: NonPlacementReason
  label: string
  percentage: number
}

export interface RetentionPoint {
  label: string
  retention: number
}

export interface AIInsight {
  id: string
  category: 'skill_gap' | 'retention' | 'provider' | 'non_placement'
  title: string
  description: string
  severity: 'info' | 'warning' | 'critical'
  evidence: string[]
}

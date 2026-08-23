import {
  KPI_METRICS,
  OUTCOME_FUNNEL,
  DISTRICT_PERFORMANCE,
  COURSE_ANALYTICS,
  SKILL_GAPS,
  NON_PLACEMENT,
  RETENTION_CURVE,
  WAGE_PROGRESSION_COHORT,
  AI_INSIGHTS,
} from '@/lib/mock-data'
import type {
  OutcomeMetric,
  FunnelStage,
  DistrictPerformance,
  CourseAnalytics,
  SkillGap,
  NonPlacementBreakdown,
  RetentionPoint,
  AIInsight,
} from '@/lib/types'

const delay = (ms = 450) => new Promise((r) => setTimeout(r, ms))

/** TODO(api): `GET /api/analytics/kpis` */
export async function getKpis(): Promise<OutcomeMetric[]> {
  await delay()
  return KPI_METRICS
}

/** TODO(api): `GET /api/analytics/funnel` */
export async function getOutcomeFunnel(): Promise<FunnelStage[]> {
  await delay()
  return OUTCOME_FUNNEL
}

/** TODO(api): `GET /api/analytics/districts` */
export async function getDistrictPerformance(): Promise<DistrictPerformance[]> {
  await delay()
  return DISTRICT_PERFORMANCE
}

/** TODO(api): `GET /api/analytics/courses` */
export async function getCourseAnalytics(): Promise<CourseAnalytics[]> {
  await delay()
  return COURSE_ANALYTICS
}

/** TODO(api): `GET /api/analytics/skill-gaps?course=` */
export async function getSkillGaps(): Promise<SkillGap[]> {
  await delay()
  return SKILL_GAPS
}

/** TODO(api): `GET /api/analytics/non-placement` */
export async function getNonPlacement(): Promise<NonPlacementBreakdown[]> {
  await delay()
  return NON_PLACEMENT
}

/** TODO(api): `GET /api/analytics/retention` */
export async function getRetentionCurve(): Promise<RetentionPoint[]> {
  await delay()
  return RETENTION_CURVE
}

/** TODO(api): `GET /api/analytics/wage-progression` */
export async function getWageProgression(): Promise<
  { label: string; amount: number }[]
> {
  await delay()
  return WAGE_PROGRESSION_COHORT
}

/** TODO(api): `GET /api/analytics/ai-insights` */
export async function getAIInsights(): Promise<AIInsight[]> {
  await delay()
  return AI_INSIGHTS
}

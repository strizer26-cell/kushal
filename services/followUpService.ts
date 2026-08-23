import type { NonPlacementReason } from '@/lib/types'

const delay = (ms = 450) => new Promise((r) => setTimeout(r, ms))

export interface FollowUpAnswers {
  employmentStatus?: string
  workRelatedToTraining?: string
  missingSkills?: string[]
  biggestChallenge?: string
  additionalNotes?: string
  nonPlacementReason?: NonPlacementReason
}

/**
 * Submit a periodic follow-up survey response.
 * TODO(api): replace with `POST /api/trainees/:id/follow-ups`
 */
export async function submitFollowUp(
  traineeId: string,
  answers: FollowUpAnswers,
): Promise<{ ok: true }> {
  await delay(700)
  console.log('[v0] submitFollowUp', traineeId, answers)
  return { ok: true }
}

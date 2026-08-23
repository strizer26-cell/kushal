import { TRAINEES, FEATURED_TRAINEE_ID } from '@/lib/mock-data'
import type { Trainee, EmploymentRecord } from '@/lib/types'

// Simulate network latency so loading skeletons/empty states are demonstrable.
const delay = (ms = 450) => new Promise((r) => setTimeout(r, ms))

export interface TraineeFilters {
  query?: string
  district?: string
  course?: string
  provider?: string
}

/**
 * List trainees, optionally filtered.
 * TODO(api): replace with `GET /api/trainees?query=&district=&course=&provider=`
 */
export async function listTrainees(
  filters: TraineeFilters = {},
): Promise<Trainee[]> {
  await delay()
  const { query, district, course, provider } = filters
  return TRAINEES.filter((t) => {
    if (query) {
      const q = query.toLowerCase()
      const match =
        t.name.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)
      if (!match) return false
    }
    if (district && district !== 'all' && t.district !== district) return false
    if (course && course !== 'all' && t.programName !== course) return false
    if (provider && provider !== 'all' && t.providerName !== provider)
      return false
    return true
  })
}

/**
 * Fetch a single trainee's full Outcome Passport.
 * TODO(api): replace with `GET /api/trainees/:id`
 */
export async function getTrainee(id: string): Promise<Trainee | undefined> {
  await delay()
  return TRAINEES.find((t) => t.id === id)
}

/**
 * Fetch the featured demo trainee (Rahul Patil) for the trainee role view.
 * TODO(api): replace with the authenticated trainee's own record.
 */
export async function getCurrentTrainee(): Promise<Trainee> {
  await delay()
  return TRAINEES.find((t) => t.id === FEATURED_TRAINEE_ID) ?? TRAINEES[0]
}

/**
 * Persist an employment outcome update.
 * TODO(api): replace with `PUT /api/trainees/:id/employment`
 */
export async function updateEmployment(
  id: string,
  employment: EmploymentRecord,
): Promise<{ ok: true }> {
  await delay(700)
  // For the prototype we simply log; real impl would POST to the backend.
  console.log('[v0] updateEmployment', id, employment)
  return { ok: true }
}

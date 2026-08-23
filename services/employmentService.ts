import { VERIFICATION_REQUESTS, VERIFIED_EMPLOYEES } from '@/lib/mock-data'
import type { VerificationRequest } from '@/lib/types'

const delay = (ms = 450) => new Promise((r) => setTimeout(r, ms))

/**
 * Pending employer verification requests.
 * TODO(api): replace with `GET /api/employer/verification-requests`
 */
export async function listVerificationRequests(): Promise<
  VerificationRequest[]
> {
  await delay()
  return VERIFICATION_REQUESTS
}

/**
 * Employees already verified by the employer.
 * TODO(api): replace with `GET /api/employer/verified-employees`
 */
export async function listVerifiedEmployees(): Promise<VerificationRequest[]> {
  await delay()
  return VERIFIED_EMPLOYEES
}

/**
 * Verify or reject an employment claim.
 * TODO(api): replace with `POST /api/employer/verification-requests/:id`
 */
export async function resolveVerification(
  id: string,
  decision: 'verified' | 'rejected',
): Promise<{ ok: true }> {
  await delay(600)
  console.log('[v0] resolveVerification', id, decision)
  return { ok: true }
}

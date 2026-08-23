'use client'

import { useState } from 'react'
import useSWR, { mutate } from 'swr'
import { Check, X, ShieldCheck, Clock, Users, Loader2 } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from '@/components/ui/empty'
import { toast } from 'sonner'
import { KpiCard } from '@/components/shared/kpi-card'
import { SectionHeader } from '@/components/shared/section-header'
import { StatusBadge } from '@/components/shared/status-badge'
import {
  listVerificationRequests,
  listVerifiedEmployees,
  resolveVerification,
} from '@/services/employmentService'
import { formatINR, formatDate } from '@/lib/format'
import type { VerificationRequest } from '@/lib/types'

export function EmployerView() {
  const { data: requests, isLoading: loadingReq } = useSWR(
    'verification-requests',
    listVerificationRequests,
  )
  const { data: verified, isLoading: loadingVer } = useSWR(
    'verified-employees',
    listVerifiedEmployees,
  )
  const [resolving, setResolving] = useState<string | null>(null)

  async function handleResolve(
    req: VerificationRequest,
    decision: 'verified' | 'rejected',
  ) {
    setResolving(req.id + decision)
    await resolveVerification(req.id, decision)
    setResolving(null)
    toast.success(
      decision === 'verified'
        ? `${req.traineeName}'s employment verified`
        : `${req.traineeName}'s claim marked as rejected`,
    )
    // Optimistically drop the request from the pending list.
    mutate(
      'verification-requests',
      (curr: VerificationRequest[] | undefined) =>
        (curr ?? []).filter((r) => r.id !== req.id),
      false,
    )
  }

  const pendingCount = requests?.length ?? 0
  const verifiedCount = verified?.length ?? 0

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Employer portal"
        title="ABC Electrical Services"
        description="Verify employment claims from certified trainees and keep your workforce records accurate."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label="Pending verifications"
          value={String(pendingCount)}
          icon={Clock}
          intent="warning"
        />
        <KpiCard
          label="Verified employees"
          value={String(verifiedCount)}
          icon={ShieldCheck}
          intent="success"
        />
        <KpiCard
          label="Total workforce"
          value={String(pendingCount + verifiedCount)}
          icon={Users}
          intent="primary"
        />
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending{pendingCount > 0 ? ` (${pendingCount})` : ''}
          </TabsTrigger>
          <TabsTrigger value="verified">Verified</TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Verification Requests</CardTitle>
              <CardDescription>
                Confirm whether these individuals work at your organisation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loadingReq ? (
                <TableSkeleton />
              ) : pendingCount === 0 ? (
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <ShieldCheck />
                    </EmptyMedia>
                    <EmptyTitle>All caught up</EmptyTitle>
                    <EmptyDescription>
                      There are no pending verification requests right now.
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Trainee</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Joining date</TableHead>
                        <TableHead className="text-right">Wage</TableHead>
                        <TableHead className="text-right">Decision</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {requests!.map((req) => (
                        <TableRow key={req.id}>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-medium">{req.traineeName}</span>
                              <span className="font-mono text-xs text-muted-foreground">
                                {req.traineeId}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>{req.jobRole}</TableCell>
                          <TableCell>{formatDate(req.joiningDate)}</TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatINR(req.monthlyWage)}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={!!resolving}
                                onClick={() => handleResolve(req, 'rejected')}
                              >
                                {resolving === req.id + 'rejected' ? (
                                  <Loader2 data-icon="inline-start" className="animate-spin" />
                                ) : (
                                  <X data-icon="inline-start" />
                                )}
                                Reject
                              </Button>
                              <Button
                                size="sm"
                                disabled={!!resolving}
                                onClick={() => handleResolve(req, 'verified')}
                              >
                                {resolving === req.id + 'verified' ? (
                                  <Loader2 data-icon="inline-start" className="animate-spin" />
                                ) : (
                                  <Check data-icon="inline-start" />
                                )}
                                Verify
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verified">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Verified Employees</CardTitle>
              <CardDescription>
                Employment records you have already confirmed.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loadingVer ? (
                <TableSkeleton />
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Trainee</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Joining date</TableHead>
                        <TableHead className="text-right">Wage</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {verified!.map((emp) => (
                        <TableRow key={emp.id}>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-medium">{emp.traineeName}</span>
                              <span className="font-mono text-xs text-muted-foreground">
                                {emp.traineeId}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>{emp.jobRole}</TableCell>
                          <TableCell>{formatDate(emp.joiningDate)}</TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatINR(emp.monthlyWage)}
                          </TableCell>
                          <TableCell className="text-right">
                            <StatusBadge intent="success">
                              <ShieldCheck className="size-3.5" />
                              Verified
                            </StatusBadge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function TableSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <Skeleton key={i} className="h-12 w-full rounded-lg" />
      ))}
    </div>
  )
}

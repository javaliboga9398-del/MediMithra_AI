import { slips, canRemind } from '@/features/landing/instructions'
import type { DashboardOverview, MedicationScheduleItem } from '@/types/dashboard'

export function sampleDashboard(empty = false): DashboardOverview {
  return {
    patient: { name: 'Ravi', synthetic: true },
    demoDay: '2027-01-01',
    documents: empty
      ? []
      : [
          { id: 'R-01', category: 'lab', uploadedAt: '2026-12-28', status: 'explained' },
          { id: 'P-01', category: 'prescription', uploadedAt: '2026-12-29', status: 'needsReview' },
          { id: 'S-01', category: 'scan', uploadedAt: '2026-12-30', status: 'processing' },
          { id: 'L-02', category: 'lab', uploadedAt: '2027-01-01', status: 'uploaded' },
        ],
    medications: empty
      ? []
      : [
          ...slips.filter(canRemind).map((item, i): MedicationScheduleItem => ({
            id: 'med-' + i,
            label: item.name,
            sources: [item.source],
            verified: true,
            time: item.time!,
            status: i === 0 ? 'acknowledged' : i === 2 ? 'deferred' : 'upcoming',
          })),
          {
            id: 'pending-e',
            label: 'Example E',
            sources: ['01', '02'],
            verified: false,
            time: null,
            status: 'needsVerification',
          },
        ],
    reviews: empty ? [] : [{ id: 'review-e', medicine: 'Example E', sources: ['01', '02'] }],
    activity: empty
      ? []
      : [
          { id: 'a4', time: '10:30', kind: 'flagged', reference: 'Example E' },
          { id: 'a3', time: '09:20', kind: 'explanationReady', reference: 'R-01' },
          { id: 'a2', time: '09:00', kind: 'reportAdded', reference: 'R-01' },
          { id: 'a1', time: '08:00', kind: 'reminderAcknowledged', reference: 'Example A' },
        ],
  }
}
export function updateReminder(
  data: DashboardOverview,
  id: string,
  status: 'acknowledged' | 'deferred',
): DashboardOverview {
  const item = data.medications.find((item) => item.id === id && item.verified)
  if (!item || !item.verified) return data
  if (item.status === status) return data
  return {
    ...data,
    medications: data.medications.map((m) => (m.id === id && m.verified ? { ...m, status } : m)),
    activity: [
      {
        id: 'local-' + data.activity.length,
        time: '13:00',
        kind: status === 'acknowledged' ? 'reminderAcknowledged' : 'reminderDeferred',
        reference: item.label,
      },
      ...data.activity,
    ],
  }
}

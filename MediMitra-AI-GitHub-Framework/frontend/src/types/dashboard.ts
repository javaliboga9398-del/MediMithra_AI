export type DocumentStatus = 'uploaded' | 'processing' | 'explained' | 'needsReview'
export type ReminderStatus = 'upcoming' | 'acknowledged' | 'deferred'
export type MedicalDocumentSummary = {
  id: string
  category: 'lab' | 'prescription' | 'scan'
  uploadedAt: string
  status: DocumentStatus
}
export type MedicationScheduleItem = { id: string; label: string; sources: string[] } & (
  | { verified: true; time: string; status: ReminderStatus }
  | { verified: false; time: null; status: 'needsVerification' }
)
export type HealthcareActivity = {
  id: string
  time: string
  kind: 'reportAdded' | 'explanationReady' | 'flagged' | 'reminderAcknowledged' | 'reminderDeferred'
  reference: string
}
export type ProfessionalReviewItem = { id: string; medicine: string; sources: string[] }
export type DashboardOverview = {
  patient: { name: string; synthetic: true }
  demoDay: string
  documents: MedicalDocumentSummary[]
  medications: MedicationScheduleItem[]
  reviews: ProfessionalReviewItem[]
  activity: HealthcareActivity[]
}
export type DemoScenario = 'sample' | 'empty' | 'error'
export type DashboardResult =
  { ok: true; data: DashboardOverview } | { ok: false; reason: 'offline' | 'unconfigured' }

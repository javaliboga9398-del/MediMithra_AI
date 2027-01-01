type Instruction = {
  name: string
  source: '01' | '02'
  period: string
} & ({ verified: true; time: string } | { verified: false; time: null; issue: string })

export const slips = [
  { name: 'Example A', source: '01', period: 'Morning', time: '08:00', verified: true },
  { name: 'Example B', source: '02', period: 'Afternoon', time: '13:00', verified: true },
  { name: 'Example C', source: '01', period: 'Evening', time: '18:00', verified: true },
  { name: 'Example D', source: '02', period: 'Bedtime', time: '21:00', verified: true },
  {
    name: 'Example E',
    source: '01',
    period: 'Later',
    time: null,
    verified: false,
    issue: 'Unclear timing',
  },
  {
    name: 'Example E',
    source: '02',
    period: '',
    time: null,
    verified: false,
    issue: 'Missing instructions',
  },
] satisfies Instruction[]

export function canRemind(item: Instruction) {
  return item.verified && item.time !== null && /^([01]\d|2[0-3]):[0-5]\d$/.test(item.time)
}
export const verified = slips.filter(canRemind)
export const pending = slips.filter((item) => !canRemind(item))
export const prescriptions = [
  { id: '01', author: 'Doctor 1' },
  { id: '02', author: 'Doctor 2' },
] as const

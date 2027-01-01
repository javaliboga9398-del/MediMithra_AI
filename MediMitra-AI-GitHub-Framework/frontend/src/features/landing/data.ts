export type Finding = {
  name: string
  short: 'Hgb' | 'Hct' | 'PLT'
  row: string
  result: string
  unit: string
  range: [string, string]
}
const findings: Finding[] = [
  {
    name: 'Hemoglobin',
    short: 'Hgb',
    row: '01',
    result: '10.2',
    unit: 'g/dL',
    range: ['12.0', '15.5'],
  },
  {
    name: 'Hematocrit',
    short: 'Hct',
    row: '02',
    result: '31',
    unit: '%',
    range: ['36', '46'],
  },
  {
    name: 'Platelets',
    short: 'PLT',
    row: '03',
    result: '240',
    unit: '× 10³/µL',
    range: ['150', '450'],
  },
]
export function compareRange(
  result: number,
  low: number,
  high: number,
): 'Below' | 'Within' | 'Above' {
  return result < low ? 'Below' : result > high ? 'Above' : 'Within'
}
export const labs = findings.map((f) => ({
  ...f,
  value: f.result + ' ' + f.unit,
  reference: f.range.join('–') + ' ' + f.unit,
  status: compareRange(+f.result, +f.range[0], +f.range[1]),
}))

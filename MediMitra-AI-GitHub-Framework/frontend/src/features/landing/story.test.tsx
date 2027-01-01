import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Reminder } from './Medication'
import { Comparison } from './Reading'
import { languages, type Language } from './languages'
import { Details } from './Report'
import { useState } from 'react'
import { PrescriptionFold } from './PrescriptionFold'
import { Family } from './Network'
import { labs, compareRange } from './data'
import { verified, canRemind, pending } from './instructions'
describe('Ravi’s story', () => {
  const scripts = {
    en: /[A-Za-z]/,
    te: /[\u0c00-\u0c7f]/,
    hi: /[\u0900-\u097f]/,
    ta: /[\u0b80-\u0bff]/,
    kn: /[\u0c80-\u0cff]/,
    ml: /[\u0d00-\u0d7f]/,
    mr: /[\u0900-\u097f]/,
    bn: /[\u0980-\u09ff]/,
  }
  it('covers every label and explanation in its own script without changing measurements', () => {
    const contents = (obj: object): string[] =>
      Object.values(obj).flatMap((v) => (typeof v === 'string' ? [v] : contents(v)))
    expect(languages.map((l) => l.code)).toEqual(Object.keys(scripts))
    for (const { code, copy } of languages) {
      const strings = contents(copy)
      expect(strings).toHaveLength(56)
      for (const value of strings) {
        expect(value).toMatch(scripts[code])
        expect(value.replace('{test}', '')).not.toMatch(/[0-9]|unavailable|undefined/)
      }
      expect(copy.explain).toContain('{test}')
      expect(Object.keys(copy.findings)).toEqual(labs.map((l) => l.short))
    }
    expect(new Set(languages.map(({ copy }) => copy.findings.Hgb.meaning)).size).toBe(8)
    expect(labs.map((l) => [l.value, l.reference])).toEqual([
      ['10.2 g/dL', '12.0–15.5 g/dL'],
      ['31 %', '36–46 %'],
      ['240 × 10³/µL', '150–450 × 10³/µL'],
    ])
  })
  it('keeps all measurements, limitations and doctor questions in every language', async () => {
    const user = userEvent.setup()
    function Samples() {
      const [language, choose] = useState<Language>(languages[0])
      return (
        <>
          {labs.map((lab) => (
            <Details key={lab.short} lab={lab} language={language} choose={choose} />
          ))}
        </>
      )
    }
    render(<Samples />)
    const control = screen.getAllByRole('combobox')[0]
    for (const { code, copy } of languages) {
      await user.selectOptions(control, code)
      for (const lab of labs) {
        expect(screen.getByText(copy[lab.short] + ' · ' + lab.value)).toBeVisible()
        const details = copy.findings[lab.short]
        for (const line of Object.values(details))
          expect(screen.getByText(line).closest('[lang]')).toHaveAttribute('lang', code)
      }
    }
  })
  it('compares only with the printed interval and includes its boundaries', () => {
    expect(labs[0]).toMatchObject({
      status: 'Below',
      reference: '12.0–15.5 g/dL',
      value: '10.2 g/dL',
    })
    expect([11, 12, 15.5, 16].map((x) => compareRange(x, 12, 15.5))).toEqual([
      'Below',
      'Within',
      'Within',
      'Above',
    ])
  })
  it('rejects missing or invalid times and both conflicting entries', () => {
    expect(pending).toHaveLength(2)
    for (const item of pending) expect(canRemind(item)).toBe(false)
    expect(
      canRemind({
        name: 'No time',
        source: '01',
        period: 'Morning',
        verified: true,
        time: '25:00',
      }),
    ).toBe(false)
  })
  it('keeps unclear instructions out of the reminder schedule', () => {
    expect(verified.map((item) => item.name)).toEqual([
      'Example A',
      'Example B',
      'Example C',
      'Example D',
    ])
  })
  it('acknowledges only the notice and supports replay', async () => {
    const user = userEvent.setup()
    render(<Reminder />)
    await user.click(screen.getByText('Acknowledge'))
    expect(screen.getByRole('status')).toHaveTextContent('No dose recorded')
    await user.click(screen.getByText('Replay reminder'))
    await user.click(screen.getByText('Remind me later'))
    expect(screen.getByRole('status')).toHaveTextContent('No notification')
  })
  it('keeps the report private when the schedule is shared', async () => {
    const user = userEvent.setup()
    render(<Family />)
    await user.click(screen.getByText('Share schedule in demo'))
    expect(screen.getByText(/Private to Ravi/)).toBeVisible()
    await user.click(screen.getByText('Revoke access'))
    expect(screen.getByText('No caregiver access.')).toBeVisible()
  })
  it('offers both comparison endpoints without dragging', async () => {
    render(<Comparison />)
    expect(screen.queryByRole('button', { name: 'Both' })).toBeNull()
    const control = screen.getByRole('slider')
    for (const [label, value] of [
      ['Before', '100'],
      ['After', '0'],
    ]) {
      await userEvent.click(screen.getByRole('button', { name: label }))
      expect(control).toHaveValue(value)
    }
  })
  it('keeps all three panels and the unresolved time in the prescription', () => {
    render(<PrescriptionFold />)
    expect(screen.getByRole('article')).toHaveTextContent('Example E')
    expect(screen.getByRole('article')).toHaveTextContent('No reminder')
  })
})

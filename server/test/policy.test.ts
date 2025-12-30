import { describe, it, expect } from 'vitest'
import { evaluatePolicy } from '../src/lib/policy'

describe('policy', () => {
  it('allows escalate for high severity', async () => {
    const r = await evaluatePolicy('ESCALATE', { severity: 'HIGH' }, { role: 'analyst' })
    expect(r.allow).toBe(true)
  })

  it('denies escalate for low severity non-admin', async () => {
    const r = await evaluatePolicy('ESCALATE', { severity: 'LOW' }, { role: 'analyst' })
    expect(r.allow).toBe(false)
  })

  it('allows temp_restrict only for ops/admin', async () => {
    const r1 = await evaluatePolicy('TEMP_RESTRICT', {}, { role: 'ops' })
    expect(r1.allow).toBe(true)
    const r2 = await evaluatePolicy('TEMP_RESTRICT', {}, { role: 'analyst' })
    expect(r2.allow).toBe(false)
  })
})
import { describe, it, expect, beforeEach } from 'vitest'
import { ingestEvent, getSummary, getTrends, resetAnalytics } from '../src/lib/analytics'

beforeEach(() => {
  resetAnalytics()
})

describe('analytics', () => {
  it('ingests events and updates summary', () => {
    ingestEvent({ id: '1', type: 'complaint.action', payload: { from: 'SUBMITTED', to: 'ENTERPRISE_REVIEW' }, timestamp: new Date().toISOString() })
    const s = getSummary()
    expect(s.total_events).toBe(1)
    expect(s.actions['complaint.action']).toBe(1)
    expect(s.complaintsByStage['ENTERPRISE_REVIEW']).toBe(1)
  })

  it('produces trends for hours', () => {
    ingestEvent({ id: '1', type: 'complaint.action', payload: {}, timestamp: new Date().toISOString() })
    const t = getTrends(2)
    expect(t.series.length).toBe(2)
    expect(typeof t.series[0].count).toBe('number')
  })
})
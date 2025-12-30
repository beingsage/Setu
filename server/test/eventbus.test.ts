import { describe, it, expect } from 'vitest'
import { listEvents, publish } from '../src/lib/eventBus'
import { resetAnalytics } from '../src/lib/analytics'

describe('eventBus', () => {
  it('publishes and lists events', () => {
    resetAnalytics()
    const e = publish('test.event', { foo: 'bar' })
    const events = listEvents()
    expect(events[0].id).toBe(e.id)
    expect(events[0].type).toBe('test.event')
  })
})
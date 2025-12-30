import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { generateMockDeliveryPartners } from '../../../../../../lib/mock-data'

// Simple SSE stream to simulate live location updates for an enterprise
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const enterpriseId = searchParams.get('enterpriseId') || 'emp_001'

  const partners = generateMockDeliveryPartners(enterpriseId, 80)

  // Basic demonstration auth: in production validate session and ensure employer can only access their own workers
  const headerEmp = req.headers.get('x-employer-id')
  if (headerEmp && headerEmp !== enterpriseId) {
    return new Response('Forbidden', { status: 403 })
  }

  let iv: any = null
  const stream = new ReadableStream({
    start(controller) {
      // initial event
      try {
        controller.enqueue(encodeSSE({ type: 'initial', data: partners }))
      } catch (e) {
        // if controller is already closed, bail
        return
      }

      iv = setInterval(() => {
        // mutate some partners randomly to simulate movement
        for (let i = 0; i < 8; i++) {
          const idx = Math.floor(Math.random() * partners.length)
          const p = partners[idx]
          p.lat += (Math.random() - 0.5) * 0.01
          p.lng += (Math.random() - 0.5) * 0.01
          p.accuracy = Math.round(20 + Math.random() * 200)
          p.confidence = Math.round(40 + Math.random() * 60)
          p.updatedAt = new Date().toISOString()
          if (Math.random() < 0.02) p.status = 'alert'
        }
        try {
          controller.enqueue(encodeSSE({ type: 'update', data: partners }))
        } catch (err) {
          // controller may be closed; stop the interval
          if (iv) clearInterval(iv)
        }
      }, 1200)
    },
    cancel() {
      if (iv) clearInterval(iv)
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  })
}

function encodeSSE(event: { type?: string; data?: unknown }) {
  const ev = [] as string[]
  if (event.type) ev.push(`event: ${event.type}`)
  ev.push(`data: ${JSON.stringify(event.data)}`)
  ev.push('\n')
  return new TextEncoder().encode(ev.join('\n'))
}

import { NextResponse } from 'next/server'

function makeResponse(workerId: string) {
  const now = new Date()
  const base = {
    requestId: `VER-${Date.now()}`,
    workerId,
    workerName: 'Demo Worker',
    workerPhoto: null,
    trustScore: 78,
    trustLevel: 'GREEN',
    employmentStatus: { isEmployed: true, employers: [{ name: 'Demo Employer', role: 'Delivery Partner', since: '2024-01-01' }] },
    backgroundCheck: { status: 'cleared', policeVerification: 'cleared', lastChecked: now.toISOString() },
    activeTask: { taskId: 'T-001', employer: 'Demo Employer', type: 'delivery', destination: 'Somewhere', timeWindow: '9-10 AM' },
    deviceStatus: { verified: true, lastSeen: now.toISOString() },
    riskFlags: [],
    recommendations: [],
    responseTimeMs: 123,
    timestamp: now,
  }

  if (workerId.includes('005678') || workerId.includes('YELLOW')) {
    return { ...base, result: 'YELLOW', trustScore: 56, trustLevel: 'YELLOW', recommendations: ['Manual review recommended'] }
  }
  if (workerId.includes('007890') || workerId.includes('RED')) {
    return { ...base, result: 'RED', trustScore: 22, trustLevel: 'RED', riskFlags: ['Mismatch in records'] }
  }
  return { ...base, result: 'GREEN' }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const workerId = body.workerId || 'NWIR-2024-001234'
    const rsp = makeResponse(String(workerId))
    return NextResponse.json(rsp)
  } catch (err: any) {
    return NextResponse.json({ error: String(err?.message || err) }, { status: 500 })
  }
}

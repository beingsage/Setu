import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { sampleDeliveryPartners, generateMockDeliveryPartners } from '../../../../../../lib/mock-data'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const enterpriseId = searchParams.get('enterpriseId') || 'emp_001'
  // Basic demonstration auth: in production, validate session and ensure employer can only access their own workers
  const headerEmp = req.headers.get('x-employer-id')
  if (headerEmp && headerEmp !== enterpriseId) {
    return NextResponse.json({ success: false, error: 'forbidden' }, { status: 403 })
  }
  // For now return sample/mock data; in production, query DB and apply auth checks
  const partners = enterpriseId === 'emp_001' ? sampleDeliveryPartners : generateMockDeliveryPartners(enterpriseId, 60)
  return NextResponse.json({ success: true, data: partners })
}

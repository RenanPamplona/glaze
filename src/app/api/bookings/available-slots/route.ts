import { NextRequest, NextResponse } from 'next/server'
import { getAvailableSlots } from '@/lib/db'

// Public route — no auth required (used on public booking page)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const date = searchParams.get('date')
    const serviceId = searchParams.get('serviceId')

    if (!date) {
      return NextResponse.json({ error: 'date query param is required' }, { status: 400 })
    }
    if (!serviceId) {
      return NextResponse.json({ error: 'serviceId query param is required' }, { status: 400 })
    }

    const slots = await getAvailableSlots(date, serviceId)
    return NextResponse.json({ data: slots })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch available slots' }, { status: 500 })
  }
}

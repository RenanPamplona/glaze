import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { linkTrialToEvent } from '@/lib/db'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth()
    const { id } = await params
    const body = await req.json()

    if (!body.linkedBookingId) {
      return NextResponse.json({ error: 'linkedBookingId is required' }, { status: 400 })
    }

    const success = await linkTrialToEvent(id, body.linkedBookingId)
    if (!success) {
      return NextResponse.json({ error: 'One or both bookings not found' }, { status: 404 })
    }
    return NextResponse.json({ data: { linked: true } })
  } catch {
    return NextResponse.json({ error: 'Failed to link bookings' }, { status: 500 })
  }
}

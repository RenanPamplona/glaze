import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getBookings, createBooking } from '@/lib/db'
import type { BookingType } from '@/types'

export async function GET(req: NextRequest) {
  try {
    await requireAuth()
    const { searchParams } = new URL(req.url)
    const date = searchParams.get('date') ?? undefined
    const clientId = searchParams.get('clientId') ?? undefined
    const month = searchParams.get('month') ?? undefined // YYYY-MM format for calendar

    let data = await getBookings({ date, clientId })

    // Filter by month if provided (calendar view)
    if (month) {
      data = data.filter(b => b.date.startsWith(month))
    }

    return NextResponse.json({ data })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth()
    const body = await req.json()

    if (!body.clientId) {
      return NextResponse.json({ error: 'Client ID is required' }, { status: 400 })
    }
    if (!body.serviceId) {
      return NextResponse.json({ error: 'Service ID is required' }, { status: 400 })
    }
    if (!body.date) {
      return NextResponse.json({ error: 'Date is required' }, { status: 400 })
    }
    if (!body.startTime) {
      return NextResponse.json({ error: 'Start time is required' }, { status: 400 })
    }
    const validTypes: BookingType[] = ['trial', 'event']
    if (!body.type || !validTypes.includes(body.type)) {
      return NextResponse.json({ error: 'Valid booking type is required (trial or event)' }, { status: 400 })
    }

    const booking = await createBooking(body)
    return NextResponse.json({ data: booking }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getUpcomingEvents } from '@/lib/db'

export async function GET(req: NextRequest) {
  try {
    await requireAuth()
    const { searchParams } = new URL(req.url)
    const days = parseInt(searchParams.get('days') ?? '14', 10)
    const data = await getUpcomingEvents(isNaN(days) ? 14 : days)
    return NextResponse.json({ data })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch upcoming events' }, { status: 500 })
  }
}

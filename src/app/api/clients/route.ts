import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getClients, createClient } from '@/lib/db'
import type { EventType } from '@/types'

export async function GET(req: NextRequest) {
  try {
    await requireAuth()
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status') ?? undefined
    const search = searchParams.get('search') ?? undefined
    const data = await getClients({ status, search })
    return NextResponse.json({ data })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch clients' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth()
    const body = await req.json()
    if (!body.firstName || !body.lastName) {
      return NextResponse.json({ error: 'First and last name are required' }, { status: 400 })
    }
    if (!body.email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }
    if (!body.eventDate) {
      return NextResponse.json({ error: 'Event date is required' }, { status: 400 })
    }
    if (!body.eventType) {
      return NextResponse.json({ error: 'Event type is required' }, { status: 400 })
    }
    const validEventTypes: EventType[] = ['wedding', 'prom', 'editorial', 'event', 'other']
    if (!validEventTypes.includes(body.eventType)) {
      return NextResponse.json({ error: 'Invalid event type' }, { status: 400 })
    }
    const client = await createClient(body)
    return NextResponse.json({ data: client }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create client' }, { status: 500 })
  }
}

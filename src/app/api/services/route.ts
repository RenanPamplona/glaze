import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getServices, createService } from '@/lib/db'
import type { ServiceCategory } from '@/types'

const VALID_CATEGORIES: ServiceCategory[] = [
  'bridal', 'editorial', 'prom', 'special_event', 'other',
]

export async function GET() {
  try {
    await requireAuth()
    const data = await getServices()
    return NextResponse.json({ data })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth()
    const body = await req.json()

    if (!body.name) {
      return NextResponse.json({ error: 'Service name is required' }, { status: 400 })
    }
    if (!body.duration || body.duration <= 0) {
      return NextResponse.json({ error: 'Valid duration is required' }, { status: 400 })
    }
    if (body.price === undefined || body.price < 0) {
      return NextResponse.json({ error: 'Valid price is required' }, { status: 400 })
    }
    if (body.depositAmount === undefined || body.depositAmount < 0) {
      return NextResponse.json({ error: 'Valid deposit amount is required' }, { status: 400 })
    }
    if (!body.category || !VALID_CATEGORIES.includes(body.category)) {
      return NextResponse.json({ error: 'Valid category is required' }, { status: 400 })
    }

    const service = await createService(body)
    return NextResponse.json({ data: service }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create service' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { createContract, getContract } from '@/lib/db'

export async function GET(req: NextRequest) {
  try {
    await requireAuth()
    const { searchParams } = new URL(req.url)
    const clientId = searchParams.get('clientId')
    if (!clientId) {
      return NextResponse.json({ error: 'clientId is required' }, { status: 400 })
    }
    const contract = await getContract(clientId)
    return NextResponse.json({ data: contract })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch contract' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth()
    const body = await req.json()

    if (!body.clientId) {
      return NextResponse.json({ error: 'clientId is required' }, { status: 400 })
    }
    if (!body.bookingId) {
      return NextResponse.json({ error: 'bookingId is required' }, { status: 400 })
    }

    const contract = await createContract({
      clientId: body.clientId,
      bookingId: body.bookingId,
      content: body.content,
    })
    return NextResponse.json({ data: contract }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create contract' }, { status: 500 })
  }
}

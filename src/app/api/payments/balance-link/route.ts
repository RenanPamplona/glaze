import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { createBalancePaymentLink } from '@/lib/payments'

export async function POST(req: NextRequest) {
  try {
    await requireAuth()
    const body = await req.json()

    if (!body.bookingId) {
      return NextResponse.json({ error: 'bookingId is required' }, { status: 400 })
    }
    if (!body.amount || body.amount <= 0) {
      return NextResponse.json({ error: 'Valid amount is required' }, { status: 400 })
    }
    if (!body.description) {
      return NextResponse.json({ error: 'Description is required' }, { status: 400 })
    }

    const result = await createBalancePaymentLink({
      bookingId: body.bookingId,
      amount: body.amount,
      description: body.description,
    })

    return NextResponse.json({ data: result })
  } catch {
    return NextResponse.json({ error: 'Failed to create payment link' }, { status: 500 })
  }
}

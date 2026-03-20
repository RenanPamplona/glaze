import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { copyProductsToEvent } from '@/lib/db'

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth()
    const { id } = await params
    const products = await copyProductsToEvent(id)
    return NextResponse.json({ data: products })
  } catch {
    return NextResponse.json({ error: 'Failed to copy products to event' }, { status: 500 })
  }
}

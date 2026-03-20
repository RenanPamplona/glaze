import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { reorderProducts } from '@/lib/db'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth()
    const { id } = await params
    const body = await req.json()
    if (!Array.isArray(body.productIds)) {
      return NextResponse.json({ error: 'productIds array is required' }, { status: 400 })
    }
    const products = await reorderProducts(id, body.productIds)
    return NextResponse.json({ data: products })
  } catch {
    return NextResponse.json({ error: 'Failed to reorder products' }, { status: 500 })
  }
}

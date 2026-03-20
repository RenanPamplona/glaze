import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getProducts, addProduct } from '@/lib/db'
import type { ProductCategory, ProductUsage } from '@/types'

const VALID_CATEGORIES: ProductCategory[] = [
  'foundation', 'primer', 'blush', 'lip', 'eye', 'brow', 'setting', 'other',
]
const VALID_USAGE: ProductUsage[] = ['trial', 'event', 'both']

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth()
    const { id } = await params
    const data = await getProducts(id)
    return NextResponse.json({ data })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth()
    const { id } = await params
    const body = await req.json()

    if (!body.category || !VALID_CATEGORIES.includes(body.category)) {
      return NextResponse.json({ error: 'Valid category is required' }, { status: 400 })
    }
    if (!body.brand) {
      return NextResponse.json({ error: 'Brand is required' }, { status: 400 })
    }
    if (!body.productName) {
      return NextResponse.json({ error: 'Product name is required' }, { status: 400 })
    }
    if (!body.usedIn || !VALID_USAGE.includes(body.usedIn)) {
      return NextResponse.json({ error: 'Valid usedIn value is required' }, { status: 400 })
    }

    const product = await addProduct(id, body)
    return NextResponse.json({ data: product }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to add product' }, { status: 500 })
  }
}

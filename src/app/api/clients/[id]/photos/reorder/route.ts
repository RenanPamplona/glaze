import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { reorderPhotos } from '@/lib/db'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth()
    const { id } = await params
    const body = await req.json()
    if (!Array.isArray(body.photoIds)) {
      return NextResponse.json({ error: 'photoIds array is required' }, { status: 400 })
    }
    const photos = await reorderPhotos(id, body.photoIds)
    return NextResponse.json({ data: photos })
  } catch {
    return NextResponse.json({ error: 'Failed to reorder photos' }, { status: 500 })
  }
}

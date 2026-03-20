import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getPhotos, addPhoto } from '@/lib/db'
import type { PhotoType } from '@/types'

const VALID_TYPES: PhotoType[] = ['reference', 'trial', 'day_of']

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth()
    const { id } = await params
    const data = await getPhotos(id)
    return NextResponse.json({ data })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch photos' }, { status: 500 })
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

    if (!body.url) {
      return NextResponse.json({ error: 'Photo URL is required' }, { status: 400 })
    }
    if (!body.type || !VALID_TYPES.includes(body.type)) {
      return NextResponse.json({ error: 'Valid photo type is required' }, { status: 400 })
    }

    const photo = await addPhoto(id, body)
    return NextResponse.json({ data: photo }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to add photo' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { uploadFile } from '@/lib/storage'

export async function POST(req: NextRequest) {
  try {
    await requireAuth()
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    const path = formData.get('path') as string | null

    if (!file) {
      return NextResponse.json({ error: 'File is required' }, { status: 400 })
    }

    const uploadPath = path ?? `uploads/${Date.now()}-${file.name}`
    const result = await uploadFile(file, uploadPath)

    return NextResponse.json({ data: result })
  } catch {
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getDayOfClients } from '@/lib/db'

export async function GET(req: NextRequest) {
  try {
    await requireAuth()
    const { searchParams } = new URL(req.url)
    const date =
      searchParams.get('date') ?? new Date().toISOString().split('T')[0]
    const data = await getDayOfClients(date)
    return NextResponse.json({ data })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch day-of clients' }, { status: 500 })
  }
}

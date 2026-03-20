import { NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getDashboardStats } from '@/lib/db'

export async function GET() {
  try {
    await requireAuth()
    const data = await getDashboardStats()
    return NextResponse.json({ data })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch dashboard stats' }, { status: 500 })
  }
}

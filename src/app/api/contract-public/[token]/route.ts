import { NextRequest, NextResponse } from 'next/server'
import { getContractById } from '@/lib/db'

// Public route — no auth required (used by client to view/sign contract)
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params
    const contract = await getContractById(token)
    if (!contract) {
      return NextResponse.json({ error: 'Contract not found' }, { status: 404 })
    }
    return NextResponse.json({ data: contract })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch contract' }, { status: 500 })
  }
}

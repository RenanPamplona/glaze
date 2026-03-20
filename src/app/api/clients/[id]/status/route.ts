import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { updateClientStatus } from '@/lib/db'
import type { ClientStatus } from '@/types'

const VALID_STATUSES: ClientStatus[] = [
  'contacted',
  'trial_scheduled',
  'trial_done',
  'contract_signed',
  'confirmed',
  'completed',
]

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth()
    const { id } = await params
    const body = await req.json()

    if (!body.status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 })
    }
    if (!VALID_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }

    const client = await updateClientStatus(id, body.status)
    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 })
    }
    return NextResponse.json({ data: client })
  } catch {
    return NextResponse.json({ error: 'Failed to update client status' }, { status: 500 })
  }
}

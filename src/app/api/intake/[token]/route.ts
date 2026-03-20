import { NextRequest, NextResponse } from 'next/server'
import { getIntakeForm, submitIntakeForm } from '@/lib/db'

// Public route — no auth required (client fills the form)
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params
    const result = await getIntakeForm(token)
    if (!result) {
      return NextResponse.json({ error: 'Intake form not found' }, { status: 404 })
    }
    return NextResponse.json({ data: result })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch intake form' }, { status: 500 })
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params
    const body = await req.json()

    // Basic validation
    if (!body.firstName) {
      return NextResponse.json({ error: 'First name is required' }, { status: 400 })
    }
    if (!body.email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const client = await submitIntakeForm(token, body)
    if (!client) {
      return NextResponse.json({ error: 'Invalid intake form token' }, { status: 404 })
    }
    return NextResponse.json({ data: client })
  } catch {
    return NextResponse.json({ error: 'Failed to submit intake form' }, { status: 500 })
  }
}

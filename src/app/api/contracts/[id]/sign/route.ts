import { NextRequest, NextResponse } from 'next/server'
import { getContractById, signContract, getClient, updateClientStatus } from '@/lib/db'
import { sendEmail } from '@/lib/email'

// Public route — no auth required (client signs the contract)
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await req.json()

    if (!body.signatureName || !body.signatureName.trim()) {
      return NextResponse.json({ error: 'Signature name is required' }, { status: 400 })
    }

    const existing = await getContractById(id)
    if (!existing) {
      return NextResponse.json({ error: 'Contract not found' }, { status: 404 })
    }
    if (existing.signedByClient) {
      return NextResponse.json({ error: 'Contract already signed' }, { status: 409 })
    }

    const contract = await signContract(id, body.signatureName.trim())
    if (!contract) {
      return NextResponse.json({ error: 'Failed to sign contract' }, { status: 500 })
    }

    // Send confirmation emails and auto-advance client status
    const client = await getClient(contract.clientId)
    if (client) {
      await sendEmail('contract-signed', client.email, {
        clientName: `${client.firstName} ${client.lastName}`,
        signedAt: contract.signedAt,
        pdfUrl: contract.pdfUrl,
      })
      // Auto-advance status to 'contract_signed' if currently 'trial_done'
      if (client.status === 'trial_done') {
        await updateClientStatus(client.id, 'contract_signed')
      }
    }

    return NextResponse.json({ data: contract })
  } catch {
    return NextResponse.json({ error: 'Failed to sign contract' }, { status: 500 })
  }
}

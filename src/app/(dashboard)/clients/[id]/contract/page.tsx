'use client'

import { use, useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, FileText, Download, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { ContractEditor } from '@/components/contract/contract-editor'
import { ContractViewer } from '@/components/contract/contract-viewer'
import { cn } from '@/lib/utils'
import type { Client, Contract, Booking, Service, User } from '@/types'

export default function ContractPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id: clientId } = use(params)

  const [client, setClient] = useState<Client | null>(null)
  const [contract, setContract] = useState<Contract | null | undefined>(undefined)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([
      fetch(`/api/clients/${clientId}`).then(r => r.json()),
      fetch(`/api/contracts?clientId=${clientId}`).then(r => r.json()),
      fetch(`/api/bookings?clientId=${clientId}`).then(r => r.json()),
      fetch('/api/services').then(r => r.json()),
      fetch('/api/user').then(r => r.json()),
    ]).then(([cJson, ctJson, bJson, sJson, uJson]) => {
      if (cJson.error) throw new Error(cJson.error)
      setClient(cJson.data)
      setContract(ctJson.data ?? null)
      setBookings(bJson.data ?? [])
      setServices(sJson.data ?? [])
      setUser(uJson.data)
    }).catch(e => setError(e.message ?? 'Failed to load'))
      .finally(() => setLoading(false))
  }, [clientId])

  const primaryBooking = bookings.find(b => b.type === 'event') ?? bookings[0]
  const service = services.find(s => s.id === primaryBooking?.serviceId)

  const handleSave = async (content: string, bookingId: string): Promise<Contract> => {
    if (contract) {
      // Update existing (no route yet — just re-create)
      const res = await fetch('/api/contracts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId, bookingId, content }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setContract(json.data)
      return json.data
    } else {
      const res = await fetch('/api/contracts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId, bookingId, content }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setContract(json.data)
      return json.data
    }
  }

  const handleSend = (contractId: string) => {
    const link = `${window.location.origin}/contract/${contractId}`
    navigator.clipboard.writeText(link)
    toast.success(`Signing link copied! Share it with ${client?.firstName}.`)
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
    )
  }

  if (error || !client) {
    return (
      <div className="space-y-6">
        <BackLink clientId={clientId} />
        <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
          <p className="text-sm text-muted-foreground">{error ?? 'Client not found'}</p>
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-3xl"
    >
      <BackLink clientId={clientId} />

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileText className="h-5 w-5 text-muted-foreground" />
            <h1 className="font-heading text-2xl font-semibold text-foreground">
              Contract — {client.firstName} {client.lastName}
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Service agreement for {client.eventType === 'wedding' ? 'wedding' : 'event'} on{' '}
            {new Date(client.eventDate + 'T00:00:00').toLocaleDateString('en-US', {
              month: 'long', day: 'numeric', year: 'numeric'
            })}
          </p>
        </div>
        {contract && (
          <Badge
            variant="outline"
            className={cn(
              'text-sm border',
              contract.signedByClient
                ? 'bg-glaze-success/10 text-glaze-success border-glaze-success/30'
                : 'bg-glaze-warning/10 text-glaze-warning border-glaze-warning/30'
            )}
          >
            {contract.signedByClient ? 'Signed ✓' : 'Pending Signature'}
          </Badge>
        )}
      </div>

      {/* No primary booking warning */}
      {!primaryBooking && (
        <div className="rounded-xl border border-glaze-warning/20 bg-glaze-warning/5 p-4">
          <p className="text-sm text-glaze-warning">
            No booking found for this client. A booking is required to generate a contract.
            <Button variant="link" size="sm" className="ml-2 text-glaze-warning p-0 h-auto"
              render={<Link href={`/clients/${clientId}`} />}>
              Add a booking →
            </Button>
          </p>
        </div>
      )}

      {/* Contract content */}
      {contract?.signedByClient ? (
        <div className="space-y-4">
          <ContractViewer contract={contract} />
          {contract.pdfUrl && (
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          )}
        </div>
      ) : primaryBooking && service && user ? (
        <ContractEditor
          client={client}
          booking={primaryBooking}
          service={service}
          mua={{ businessName: user.businessName, settings: user.settings }}
          existingContract={contract}
          onSave={handleSave}
          onSend={handleSend}
        />
      ) : null}
    </motion.div>
  )
}

function BackLink({ clientId }: { clientId: string }) {
  return (
    <Link
      href={`/clients/${clientId}`}
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      Back to client
    </Link>
  )
}

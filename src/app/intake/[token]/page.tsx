'use client'

import { use, useState, useEffect } from 'react'
import { FileX2 } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { IntakeForm } from '@/components/intake/intake-form'
import type { Client, IntakeFormConfig } from '@/types'

interface IntakeData {
  config: IntakeFormConfig
  client: Client | null
}

export default function IntakePage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = use(params)
  const [data, setData] = useState<IntakeData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/intake/${token}`)
      .then(r => r.json())
      .then(json => {
        if (json.error) throw new Error(json.error)
        setData(json.data)
      })
      .catch(e => setError(e.message ?? 'Form not found'))
      .finally(() => setLoading(false))
  }, [token])

  const client = data?.client ?? null
  // MUA name from a generic fallback since we don't have user info in the intake API
  const muaName = 'Your Artist'

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: 'linear-gradient(180deg, #FDFAF7, #F0E4CE)' }}
    >
      <div className="mx-auto max-w-[600px]">
        {/* Glaze logo */}
        <div className="text-center mb-8">
          <span className="font-heading text-base font-semibold text-glaze-primary tracking-wide">Glaze</span>
        </div>

        {loading ? (
          <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
            <div className="space-y-2">
              <Skeleton className="h-8 w-64 mx-auto" />
              <Skeleton className="h-4 w-80 mx-auto" />
            </div>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-10 w-full rounded-lg" />
              </div>
            ))}
          </div>
        ) : error || !data ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center">
            <FileX2 className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
            <h2 className="font-heading text-xl font-semibold text-foreground mb-2">
              Form not available
            </h2>
            <p className="text-sm text-muted-foreground">
              This questionnaire is no longer available or the link may have expired.
              Please contact your artist directly.
            </p>
          </div>
        ) : (
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-border">
              <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                Hi {client?.firstName ?? 'there'}! 👋
              </h1>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                {muaName} needs a few details to prepare for your{' '}
                {client?.eventType === 'wedding' ? 'wedding day' : 'appointment'}.
                This takes about 3 minutes.
              </p>
            </div>

            <div className="p-6">
              <IntakeForm client={client} muaName={muaName} token={token} />
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-xs text-muted-foreground/60">
            Powered by <span className="font-heading text-glaze-primary">Glaze</span>
          </p>
        </div>
      </div>
    </div>
  )
}

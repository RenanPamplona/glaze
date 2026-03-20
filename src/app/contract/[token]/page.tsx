'use client'

import { use, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, FileX2 } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { ContractViewer } from '@/components/contract/contract-viewer'
import { SignaturePad } from '@/components/contract/signature-pad'
import type { Contract } from '@/types'

export default function PublicContractPage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = use(params)
  const [contract, setContract] = useState<Contract | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [signed, setSigned] = useState(false)

  useEffect(() => {
    fetch(`/api/contract-public/${token}`)
      .then(r => r.json())
      .then(json => {
        if (json.error) throw new Error(json.error)
        setContract(json.data)
      })
      .catch(e => setError(e.message ?? 'Contract not found'))
      .finally(() => setLoading(false))
  }, [token])

  const handleSign = async (signatureName: string) => {
    if (!contract) throw new Error('Contract not found')
    const res = await fetch(`/api/contracts/${contract.id}/sign`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ signatureName }),
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.error ?? 'Failed to sign')
    setContract(json.data)
    setSigned(true)
  }

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: 'linear-gradient(180deg, #FDFAF7, #F0E4CE)' }}
    >
      <div className="mx-auto max-w-[700px]">
        {/* Glaze logo */}
        <div className="text-center mb-8">
          <span className="font-heading text-base font-semibold text-glaze-primary tracking-wide">Glaze</span>
        </div>

        {loading ? (
          <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-80" />
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-32 w-full rounded-xl" />
          </div>
        ) : error || !contract ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center">
            <FileX2 className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
            <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
              Contract not found
            </h2>
            <p className="text-sm text-muted-foreground">
              This contract link is not valid or may have expired.
              Please contact your artist for a new link.
            </p>
          </div>
        ) : (
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-border">
              <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                Review & Sign Your Contract
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Please read the agreement below carefully before signing.
              </p>
            </div>

            {/* Contract body */}
            <div className="p-6">
              {(signed || contract.signedByClient) ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="inline-flex mb-5"
                  >
                    <CheckCircle2 className="h-16 w-16 text-glaze-success" />
                  </motion.div>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
                    Contract signed!
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
                    A copy has been sent to your email and to your artist.
                    {contract.signedByClient && contract.signedAt && (
                      <>
                        {' '}Signed on{' '}
                        {new Date(contract.signedAt).toLocaleDateString('en-US', {
                          month: 'long', day: 'numeric', year: 'numeric'
                        })}
                        .
                      </>
                    )}
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-8">
                  {/* Scrollable contract content */}
                  <div className="max-h-[480px] overflow-y-auto rounded-xl border border-border pr-2">
                    <ContractViewer contract={contract} />
                  </div>

                  <Separator />

                  {/* Signature section */}
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
                      Your signature
                    </p>
                    <SignaturePad onSign={handleSign} />
                  </div>
                </div>
              )}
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

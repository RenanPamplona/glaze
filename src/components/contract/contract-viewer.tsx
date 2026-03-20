'use client'

import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import type { Contract } from '@/types'

interface ContractViewerProps {
  contract: Contract
  className?: string
}

export function ContractViewer({ contract, className }: ContractViewerProps) {
  return (
    <div className={cn('', className)}>
      {/* Contract body */}
      <div className="bg-card rounded-xl border border-border p-6 sm:p-8 leading-relaxed">
        <pre className="text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed">
          {contract.content}
        </pre>
      </div>

      {/* Signature section */}
      {contract.signedByClient && contract.clientSignatureName && (
        <div className="mt-4">
          <Separator />
          <div className="mt-4 space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Signed by</p>
            <p
              className="font-heading text-2xl text-foreground"
              style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}
            >
              {contract.clientSignatureName}
            </p>
            {contract.signedAt && (
              <p className="text-xs text-muted-foreground font-mono">
                {new Date(contract.signedAt).toLocaleDateString('en-US', {
                  weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
                  hour: 'numeric', minute: '2-digit'
                })}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

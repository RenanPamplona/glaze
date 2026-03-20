'use client'

import { useState } from 'react'
import { RotateCcw, Save, Send, Loader2, Copy, Check } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import type { Contract, Client, Booking, Service, User } from '@/types'
import { generateContractContent } from './contract-template'

interface ContractEditorProps {
  client: Client
  booking: Booking
  service: Service
  mua: Pick<User, 'businessName' | 'settings'>
  existingContract?: Contract | null
  onSave: (content: string, bookingId: string) => Promise<Contract>
  onSend: (contractId: string) => void
}

export function ContractEditor({
  client,
  booking,
  service,
  mua,
  existingContract,
  onSave,
  onSend,
}: ContractEditorProps) {
  const defaultContent = existingContract?.content ?? generateContractContent({ client, booking, service, mua })
  const [content, setContent] = useState(defaultContent)
  const [saving, setSaving] = useState(false)
  const [savedContract, setSavedContract] = useState<Contract | null>(existingContract ?? null)
  const [linkCopied, setLinkCopied] = useState(false)

  const handleResetTemplate = () => {
    const freshContent = generateContractContent({ client, booking, service, mua })
    setContent(freshContent)
    toast.info('Reset to default template')
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const saved = await onSave(content, booking.id)
      setSavedContract(saved)
      toast.success('Contract saved')
    } catch {
      toast.error('Failed to save contract')
    } finally {
      setSaving(false)
    }
  }

  const handleCopyLink = async () => {
    if (!savedContract) return
    const link = `${window.location.origin}/contract/${savedContract.id}`
    await navigator.clipboard.writeText(link)
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2000)
    toast.success('Signing link copied to clipboard')
  }

  const handleSend = async () => {
    if (!savedContract) {
      // Save first
      await handleSave()
    }
    if (savedContract) {
      onSend(savedContract.id)
    }
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Edit the contract below before sending to {client.firstName}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleResetTemplate}
          className="text-xs text-muted-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
          Reset to template
        </Button>
      </div>

      {/* Editor */}
      <Textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        className="min-h-[420px] font-mono text-sm resize-none leading-relaxed"
        placeholder="Contract content..."
      />

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          variant="outline"
          onClick={handleSave}
          disabled={saving}
          className="flex-1"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save Draft
        </Button>

        {savedContract && (
          <Button
            variant="outline"
            onClick={handleCopyLink}
            className="flex-1"
          >
            {linkCopied ? (
              <Check className="h-4 w-4 mr-2 text-glaze-success" />
            ) : (
              <Copy className="h-4 w-4 mr-2" />
            )}
            {linkCopied ? 'Copied!' : 'Copy Signing Link'}
          </Button>
        )}

        <Button
          onClick={handleSend}
          disabled={saving}
          className="flex-1 bg-glaze-primary hover:bg-glaze-primary-dark text-white"
        >
          <Send className="h-4 w-4 mr-2" />
          Send to {client.firstName}
        </Button>
      </div>

      {savedContract && (
        <p className="text-xs text-center text-muted-foreground">
          Signing link:{' '}
          <span className="font-mono text-foreground">
            {typeof window !== 'undefined'
              ? `${window.location.origin}/contract/${savedContract.id}`
              : `/contract/${savedContract.id}`
            }
          </span>
        </p>
      )}
    </div>
  )
}

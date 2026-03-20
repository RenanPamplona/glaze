'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, PenLine } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'

interface SignaturePadProps {
  onSign: (signatureName: string) => Promise<void>
  disabled?: boolean
}

export function SignaturePad({ onSign, disabled }: SignaturePadProps) {
  const [name, setName] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const canSign = name.trim().length >= 2 && agreed && !loading && !disabled

  const handleSign = async () => {
    if (!canSign) return
    setLoading(true)
    setError(null)
    try {
      await onSign(name.trim())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to sign. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="signatureName" className="text-sm font-medium flex items-center gap-2">
          <PenLine className="h-4 w-4 text-muted-foreground" />
          Type your full name to sign
        </Label>
        {/* Signature-style input */}
        <div className="relative">
          <input
            id="signatureName"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your full legal name"
            disabled={disabled}
            className="w-full rounded-lg border border-border bg-glaze-primary/5 px-4 py-3 text-xl outline-none focus:ring-2 focus:ring-glaze-primary/30 focus:border-glaze-primary transition-all disabled:opacity-50"
            style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', color: '#1C1714' }}
          />
          {name && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <div className="h-2 w-16 border-b border-foreground/30" />
            </motion.div>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          By typing your name, you are creating a legally binding digital signature.
        </p>
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="agree"
          checked={agreed}
          onCheckedChange={v => setAgreed(!!v)}
          disabled={disabled}
          className="mt-0.5"
        />
        <label htmlFor="agree" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
          I have read and agree to all terms of this agreement. I understand that my digital signature
          is legally binding.
        </label>
      </div>

      {error && (
        <p className="text-sm text-destructive bg-destructive/5 px-3 py-2 rounded-lg">{error}</p>
      )}

      <Button
        type="button"
        disabled={!canSign}
        onClick={handleSign}
        className="w-full bg-glaze-primary hover:bg-glaze-primary-dark text-white h-11 text-base"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Signing...
          </>
        ) : (
          <>
            <PenLine className="h-4 w-4 mr-2" />
            Sign Contract
          </>
        )}
      </Button>
    </div>
  )
}

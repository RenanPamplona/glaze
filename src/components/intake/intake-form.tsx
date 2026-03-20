'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import type { Client } from '@/types'

type SkinType = 'dry' | 'oily' | 'combination' | 'normal' | 'sensitive'

const SKIN_TYPES: { value: SkinType; label: string; description: string }[] = [
  { value: 'dry', label: 'Dry', description: 'Feels tight, flaky patches' },
  { value: 'oily', label: 'Oily', description: 'Shiny, enlarged pores' },
  { value: 'combination', label: 'Combination', description: 'Oily T-zone, dry cheeks' },
  { value: 'normal', label: 'Normal', description: 'Balanced, minimal issues' },
  { value: 'sensitive', label: 'Sensitive', description: 'Easily irritated, reacts to products' },
]

const SKIN_CONCERNS = [
  'Acne', 'Rosacea', 'Hyperpigmentation', 'Fine lines', 'Large pores',
  'Dryness', 'Redness', 'Sensitivity', 'Dark circles', 'Texture',
]

interface IntakeFormProps {
  client: Client | null
  muaName: string
  token: string
}

export function IntakeForm({ client, muaName, token }: IntakeFormProps) {
  const [skinType, setSkinType] = useState<SkinType | null>(client?.skinType ?? null)
  const [skinConcerns, setSkinConcerns] = useState<string[]>(client?.skinConcerns ?? [])
  const [allergies, setAllergies] = useState(client?.allergies ?? '')
  const [lookInspirations, setLookInspirations] = useState('')
  const [currentProducts, setCurrentProducts] = useState('')
  const [howFound, setHowFound] = useState(client?.howFound ?? '')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const toggleConcern = (concern: string) => {
    setSkinConcerns(prev =>
      prev.includes(concern) ? prev.filter(c => c !== concern) : [...prev, concern]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!skinType) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/intake/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: client?.firstName ?? '',
          email: client?.email ?? '',
          skinType,
          skinConcerns,
          allergies,
          lookInspirations,
          currentProducts,
          howFound,
        }),
      })
      if (!res.ok) {
        const json = await res.json()
        setError(json.error ?? 'Failed to submit. Please try again.')
        return
      }
      setSubmitted(true)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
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
          Thank you, {client?.firstName}! ✨
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
          {muaName} will review your details before your appointment. You&apos;ll hear from them soon.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Section: About You */}
      <div className="space-y-4">
        <div className="border-b border-border pb-2">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">About You</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-sm">First name</Label>
            <Input value={client?.firstName ?? ''} readOnly className="bg-muted/30" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm">Last name</Label>
            <Input value={client?.lastName ?? ''} readOnly className="bg-muted/30" />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm">Email</Label>
          <Input value={client?.email ?? ''} readOnly className="bg-muted/30" />
        </div>
        {client?.eventDate && (
          <div className="space-y-1.5">
            <Label className="text-sm">Event date</Label>
            <Input
              value={new Date(client.eventDate + 'T00:00:00').toLocaleDateString('en-US', {
                weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
              })}
              readOnly
              className="bg-muted/30"
            />
          </div>
        )}
      </div>

      {/* Section: Your Skin */}
      <div className="space-y-5">
        <div className="border-b border-border pb-2">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Your Skin</h3>
        </div>

        {/* Skin type */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Skin type *</Label>
          <div className="grid grid-cols-1 gap-2">
            {SKIN_TYPES.map(st => (
              <button
                key={st.value}
                type="button"
                onClick={() => setSkinType(st.value)}
                className={cn(
                  'flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all duration-150',
                  skinType === st.value
                    ? 'border-glaze-primary bg-glaze-primary/5 shadow-sm'
                    : 'border-border hover:border-glaze-primary/40 hover:bg-muted/30'
                )}
              >
                <div>
                  <p className={cn(
                    'text-sm font-medium',
                    skinType === st.value ? 'text-glaze-primary' : 'text-foreground'
                  )}>
                    {st.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{st.description}</p>
                </div>
                <div className={cn(
                  'h-4 w-4 rounded-full border-2 transition-all',
                  skinType === st.value ? 'bg-glaze-primary border-glaze-primary' : 'border-border'
                )} />
              </button>
            ))}
          </div>
        </div>

        {/* Skin concerns */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Skin concerns (select all that apply)</Label>
          <div className="flex flex-wrap gap-2">
            {SKIN_CONCERNS.map(concern => (
              <button
                key={concern}
                type="button"
                onClick={() => toggleConcern(concern)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm border transition-all duration-150',
                  skinConcerns.includes(concern)
                    ? 'bg-glaze-primary text-white border-glaze-primary'
                    : 'border-border text-foreground hover:border-glaze-primary/40'
                )}
              >
                {concern}
              </button>
            ))}
          </div>
        </div>

        {/* Allergies */}
        <div className="space-y-1.5">
          <Label htmlFor="allergies" className="text-sm font-medium">Known allergies or sensitivities</Label>
          <Textarea
            id="allergies"
            value={allergies}
            onChange={e => setAllergies(e.target.value)}
            placeholder="List any product allergies or sensitivities. Leave blank if none."
            className="resize-none text-sm min-h-[80px]"
          />
        </div>
      </div>

      {/* Section: Your Look */}
      <div className="space-y-4">
        <div className="border-b border-border pb-2">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Your Look</h3>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="inspirations" className="text-sm font-medium">Look inspirations</Label>
          <Textarea
            id="inspirations"
            value={lookInspirations}
            onChange={e => setLookInspirations(e.target.value)}
            placeholder="Describe your dream look or paste Pinterest/Instagram links..."
            className="resize-none text-sm min-h-[80px]"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="currentProducts" className="text-sm font-medium">Products you currently use</Label>
          <Textarea
            id="currentProducts"
            value={currentProducts}
            onChange={e => setCurrentProducts(e.target.value)}
            placeholder="What skincare and makeup products do you use daily?"
            className="resize-none text-sm min-h-[80px]"
          />
        </div>
      </div>

      {/* How found */}
      <div className="space-y-1.5">
        <Label htmlFor="howFound" className="text-sm font-medium">
          How did you find {muaName.split(' ')[0]}?
        </Label>
        <Input
          id="howFound"
          value={howFound}
          onChange={e => setHowFound(e.target.value)}
          placeholder="Instagram, wedding planner, friend referral..."
        />
      </div>

      {error && (
        <p className="text-sm text-destructive bg-destructive/5 px-3 py-2 rounded-lg">{error}</p>
      )}

      <Button
        type="submit"
        disabled={!skinType || loading}
        className="w-full bg-glaze-primary hover:bg-glaze-primary-dark text-white h-11 text-base"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          'Submit'
        )}
      </Button>
    </form>
  )
}

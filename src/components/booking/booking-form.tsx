'use client'

import { useState } from 'react'
import { ChevronLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { formatCurrency } from '@/lib/utils'
import type { Service, TimeSlot } from '@/types'

interface BookingFormProps {
  service: Service
  date: string
  slot: TimeSlot
  muaName: string
  slug: string
  onBack: () => void
  onSuccess: (bookingId: string) => void
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}

function formatTime12h(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

export function BookingForm({ service, date, slot, muaName, slug, onBack, onSuccess }: BookingFormProps) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const canSubmit = firstName.trim() && lastName.trim() && email.trim() && agreed && !loading

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    setError(null)
    setLoading(true)
    try {
      const res = await fetch(`/api/book/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: service.id,
          date,
          startTime: slot.startTime,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          agreedToPolicy: true,
        }),
      })
      const json = await res.json()
      if (!res.ok) {
        setError(json.error ?? 'Something went wrong. Please try again.')
        return
      }
      // In mock mode, the checkout URL redirects back with ?step=success
      // In production, this would redirect to Stripe
      const { checkoutUrl, bookingId } = json.data
      if (checkoutUrl.includes('mock-checkout') || checkoutUrl.includes('localhost')) {
        // Mock: simulate successful payment
        onSuccess(bookingId)
      } else {
        window.location.href = checkoutUrl
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
        Change date or time
      </button>

      {/* Booking summary */}
      <div className="rounded-xl border border-glaze-primary/20 bg-glaze-primary/5 p-4 space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Your booking</p>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Service</span>
            <span className="font-medium text-foreground">{service.name}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Date</span>
            <span className="font-medium text-foreground">{formatDate(date)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Time</span>
            <span className="font-medium text-foreground">{formatTime12h(slot.startTime)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Deposit due today</span>
            <span className="font-semibold text-glaze-primary">{formatCurrency(service.depositAmount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Balance due later</span>
            <span className="text-foreground">{formatCurrency(service.price - service.depositAmount)}</span>
          </div>
        </div>
      </div>

      {/* Personal details */}
      <div className="space-y-4">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Your details</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="firstName" className="text-sm">First name *</Label>
            <Input
              id="firstName"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
              placeholder="Emma"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lastName" className="text-sm">Last name *</Label>
            <Input
              id="lastName"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
              placeholder="Rodriguez"
              required
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-sm">Email address *</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="emma@email.com"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone" className="text-sm">Phone number</Label>
          <Input
            id="phone"
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="(555) 000-0000"
          />
        </div>
      </div>

      {/* Policy agreement */}
      <div className="flex items-start gap-3">
        <Checkbox
          id="policy"
          checked={agreed}
          onCheckedChange={v => setAgreed(!!v)}
          className="mt-0.5"
        />
        <label htmlFor="policy" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
          I agree to the cancellation policy: deposits are non-refundable, and cancellations within 14 days
          of the event will be charged 50% of the remaining balance.
        </label>
      </div>

      {error && (
        <p className="text-sm text-destructive bg-destructive/5 px-3 py-2 rounded-lg">{error}</p>
      )}

      <Button
        type="submit"
        disabled={!canSubmit}
        className="w-full bg-glaze-primary hover:bg-glaze-primary-dark text-white h-11 text-base font-medium"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Processing...
          </>
        ) : (
          `Confirm & Pay ${formatCurrency(service.depositAmount)} Deposit`
        )}
      </Button>

      <p className="text-xs text-center text-muted-foreground">
        Your card information is handled securely by Stripe. {muaName} never sees your card details.
      </p>
    </form>
  )
}

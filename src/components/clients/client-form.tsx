'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Client, EventType, CreateClientInput } from '@/types'

interface ClientFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: (client: Client) => void
  createClient: (data: CreateClientInput) => Promise<Client | null>
}

const EVENT_TYPE_OPTIONS: { value: EventType; label: string }[] = [
  { value: 'wedding', label: 'Wedding' },
  { value: 'prom', label: 'Prom' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'event', label: 'Special Event' },
  { value: 'other', label: 'Other' },
]

interface FormState {
  firstName: string
  lastName: string
  email: string
  phone: string
  eventType: EventType | ''
  eventDate: string
  venue: string
  eventTime: string
  howFound: string
  notes: string
}

const INITIAL_STATE: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  eventType: '',
  eventDate: '',
  venue: '',
  eventTime: '',
  howFound: '',
  notes: '',
}

export function ClientForm({ open, onOpenChange, onSuccess, createClient }: ClientFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE)
  const [saving, setSaving] = useState(false)

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.firstName || !form.lastName || !form.email || !form.eventDate || !form.eventType) {
      toast.error('Please fill in all required fields')
      return
    }
    setSaving(true)
    try {
      const client = await createClient({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        eventType: form.eventType as EventType,
        eventDate: form.eventDate,
        venue: form.venue.trim() || undefined,
        eventTime: form.eventTime.trim() || undefined,
        howFound: form.howFound.trim() || undefined,
        notes: form.notes.trim() || undefined,
      })
      toast.success(`${form.firstName} ${form.lastName} added!`)
      setForm(INITIAL_STATE)
      onOpenChange(false)
      if (client) onSuccess?.(client)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create client')
    } finally {
      setSaving(false)
    }
  }

  const handleOpenChange = (next: boolean) => {
    if (!saving) {
      if (!next) setForm(INITIAL_STATE)
      onOpenChange(next)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">New Client</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          {/* Name row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                First Name <span className="text-destructive">*</span>
              </Label>
              <Input
                value={form.firstName}
                onChange={set('firstName')}
                placeholder="Emma"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Last Name <span className="text-destructive">*</span>
              </Label>
              <Input
                value={form.lastName}
                onChange={set('lastName')}
                placeholder="Thompson"
                required
              />
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="emma@example.com"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Phone
            </Label>
            <Input
              type="tel"
              value={form.phone}
              onChange={set('phone')}
              placeholder="+1 (555) 000-0000"
            />
          </div>

          {/* Event details */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Event Type <span className="text-destructive">*</span>
              </Label>
              <Select
                value={form.eventType}
                onValueChange={v => { if (v) setForm(prev => ({ ...prev, eventType: v as EventType })); }}
              >
                <SelectTrigger className="w-full h-9">
                  <SelectValue placeholder="Select type..." />
                </SelectTrigger>
                <SelectContent>
                  {EVENT_TYPE_OPTIONS.map(opt => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Event Date <span className="text-destructive">*</span>
              </Label>
              <Input
                type="date"
                value={form.eventDate}
                onChange={set('eventDate')}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Venue
              </Label>
              <Input
                value={form.venue}
                onChange={set('venue')}
                placeholder="The Grand Ballroom"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Event Time
              </Label>
              <Input
                type="time"
                value={form.eventTime}
                onChange={set('eventTime')}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              How did they find you?
            </Label>
            <Input
              value={form.howFound}
              onChange={set('howFound')}
              placeholder="Instagram, referral, wedding fair..."
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Notes
            </Label>
            <Textarea
              value={form.notes}
              onChange={set('notes')}
              placeholder="Any initial notes about this client..."
              className="resize-none"
              rows={3}
            />
          </div>
        </form>

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={saving} className="bg-glaze-primary hover:bg-glaze-primary-dark text-white">
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Creating...
              </>
            ) : (
              'Create Client'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

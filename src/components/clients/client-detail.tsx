'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  MoreHorizontal, Pencil, Trash2, Mail, Phone, Copy, Check,
  MapPin, Clock, Heart, ExternalLink, Camera, ArrowRight, Loader2, ChevronDown, ChevronUp,
  CalendarDays, Plus, FileText, DollarSign, Bell, CheckCircle2, AlertCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle,
  AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel
} from '@/components/ui/alert-dialog'
import { SkinFields } from './skin-fields'
import { StatusPipeline } from './status-pipeline'
import { ProductList } from './product-list'
import { TrialEventLink } from './trial-event-link'
import { cn, formatDate, getInitials } from '@/lib/utils'
import { EVENT_TYPES } from '@/lib/constants'
import type { Client, SkinType, LookPhoto, UpdateClientInput, ClientStatus, Booking, Service, Contract, Reminder } from '@/types'

interface ClientDetailProps {
  client: Client
  photos?: LookPhoto[]
  photosLoading?: boolean
  onUpdate: (data: UpdateClientInput) => Promise<Client | null>
  onDelete: () => Promise<void>
}

function getStatusStyle(status: string): string {
  const map: Record<string, string> = {
    contacted: 'bg-glaze-info/10 text-glaze-info border-glaze-info/30',
    trial_scheduled: 'bg-glaze-warning/10 text-glaze-warning border-glaze-warning/30',
    trial_done: 'bg-glaze-accent/10 text-glaze-accent border-glaze-accent/30',
    contract_signed: 'bg-glaze-primary/10 text-glaze-primary border-glaze-primary/30',
    confirmed: 'bg-glaze-success/10 text-glaze-success border-glaze-success/30',
    completed: 'bg-muted text-muted-foreground border-border',
  }
  return map[status] ?? 'bg-muted text-muted-foreground border-border'
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    contacted: 'Contacted', trial_scheduled: 'Trial Scheduled', trial_done: 'Trial Done',
    contract_signed: 'Contract Signed', confirmed: 'Confirmed', completed: 'Completed',
  }
  return labels[status] ?? status
}

function getNextAction(status: string): string | null {
  const actions: Record<string, string> = {
    contacted: 'Send intake form',
    trial_scheduled: 'Trial upcoming — confirm details',
    trial_done: 'Send contract',
    contract_signed: 'Collect deposit',
    confirmed: 'Ready for the day!',
    completed: 'Event complete',
  }
  return actions[status] ?? null
}

function getDaysUntil(dateStr: string): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const event = new Date(dateStr)
  event.setHours(0, 0, 0, 0)
  return Math.round((event.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <button onClick={copy} className="text-muted-foreground hover:text-foreground transition-colors ml-1">
      {copied ? <Check className="h-3.5 w-3.5 text-glaze-success" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
      {children}
    </p>
  )
}

function CollapsibleSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 w-full text-left mb-3 group"
      >
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider group-hover:text-foreground transition-colors">
          {title}
        </span>
        {open ? (
          <ChevronUp className="h-3 w-3 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-3 w-3 text-muted-foreground" />
        )}
      </button>
      {open && children}
    </div>
  )
}

function formatTime12h(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

function BookingsSection({ clientId, clientFirstName }: { clientId: string; clientFirstName: string }) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [showSchedule, setShowSchedule] = useState(false)
  const [scheduleDate, setScheduleDate] = useState('')
  const [scheduleTime, setScheduleTime] = useState('10:00')
  const [scheduleServiceId, setScheduleServiceId] = useState('')
  const [scheduleType, setScheduleType] = useState<'trial' | 'event'>('trial')
  const [scheduling, setScheduling] = useState(false)

  useEffect(() => {
    Promise.all([
      fetch(`/api/bookings?clientId=${clientId}`).then(r => r.json()),
      fetch('/api/services').then(r => r.json()),
    ]).then(([bJson, sJson]) => {
      setBookings(bJson.data ?? [])
      setServices(sJson.data ?? [])
      if (sJson.data?.length > 0) setScheduleServiceId(sJson.data[0].id)
    }).finally(() => setLoading(false))
  }, [clientId])

  const handleSchedule = async () => {
    if (!scheduleDate || !scheduleServiceId) return
    setScheduling(true)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientId,
          serviceId: scheduleServiceId,
          date: scheduleDate,
          startTime: scheduleTime,
          type: scheduleType,
        }),
      })
      if (res.ok) {
        const json = await res.json()
        setBookings(prev => [...prev, json.data])
        setShowSchedule(false)
        setScheduleDate('')
      }
    } finally {
      setScheduling(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-14 w-full rounded-lg" />
        <Skeleton className="h-14 w-full rounded-lg" />
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {bookings.length === 0 && !showSchedule && (
        <div className="flex flex-col items-center justify-center py-6 text-center rounded-lg border border-dashed border-border">
          <CalendarDays className="h-8 w-8 text-muted-foreground/40 mb-2" />
          <p className="text-sm text-muted-foreground">No bookings yet for {clientFirstName}</p>
        </div>
      )}

      {bookings.map(b => {
        const svc = services.find(s => s.id === b.serviceId)
        return (
          <div key={b.id} className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-foreground capitalize">{b.type} — {svc?.name ?? 'Service'}</p>
              <p className="text-xs text-muted-foreground">
                {formatDate(b.date)} at {formatTime12h(b.startTime)}
              </p>
            </div>
            <span className={cn(
              'text-xs px-2 py-0.5 rounded-full border capitalize',
              b.status === 'confirmed' ? 'bg-glaze-success/10 text-glaze-success border-glaze-success/30' :
              b.status === 'completed' ? 'bg-muted text-muted-foreground border-border' :
              b.status === 'cancelled' ? 'bg-destructive/10 text-destructive border-destructive/30' :
              'bg-glaze-warning/10 text-glaze-warning border-glaze-warning/30'
            )}>
              {b.status}
            </span>
          </div>
        )
      })}

      {showSchedule ? (
        <div className="rounded-lg border border-border p-4 space-y-3">
          <p className="text-sm font-medium text-foreground">Schedule a booking</p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Type</label>
              <select
                value={scheduleType}
                onChange={e => setScheduleType(e.target.value as 'trial' | 'event')}
                className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm"
              >
                <option value="trial">Trial</option>
                <option value="event">Event</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Service</label>
              <select
                value={scheduleServiceId}
                onChange={e => setScheduleServiceId(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm"
              >
                {services.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Date</label>
              <input
                type="date"
                value={scheduleDate}
                onChange={e => setScheduleDate(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Time</label>
              <input
                type="time"
                value={scheduleTime}
                onChange={e => setScheduleTime(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowSchedule(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              disabled={!scheduleDate || scheduling}
              onClick={handleSchedule}
              className="flex-1 bg-glaze-primary hover:bg-glaze-primary-dark text-white"
            >
              {scheduling ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Schedule'}
            </Button>
          </div>
        </div>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowSchedule(true)}
          className="w-full"
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Schedule {bookings.some(b => b.type === 'trial') ? 'Event' : 'Trial'}
        </Button>
      )}
    </div>
  )
}

function ContractTabContent({ clientId, clientName }: { clientId: string; clientName: string }) {
  const [contract, setContract] = useState<Contract | null | undefined>(undefined) // undefined = loading
  const [bookings, setBookings] = useState<Booking[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [sendingPrepCard, setSendingPrepCard] = useState(false)

  useEffect(() => {
    Promise.all([
      fetch(`/api/contracts?clientId=${clientId}`).then(r => r.ok ? r.json() : { data: null }),
      fetch(`/api/bookings?clientId=${clientId}`).then(r => r.json()),
    ]).then(([cJson, bJson]) => {
      setContract(cJson.data ?? null)
      const bkgs: Booking[] = bJson.data ?? []
      setBookings(bkgs)
    }).catch(() => {
      setContract(null)
      setBookings([])
    })
  }, [clientId])

  // Load reminders
  useEffect(() => {
    // We approximate: load all pending reminders to see if any relate to this client's bookings
    // For the dashboard display, we check if bookings have reminders
    setReminders([]) // Will be populated via a future cron display
  }, [])

  const primaryBooking = bookings.find(b => b.type === 'event' && b.status === 'confirmed') ?? bookings[0]

  const handleSendPrepCard = async () => {
    setSendingPrepCard(true)
    try {
      const res = await fetch('/api/prep-card', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId }),
      })
      if (res.ok) {
        toast.success('Prep card sent successfully!')
      } else {
        toast.error('Failed to send prep card')
      }
    } catch {
      toast.error('Failed to send prep card')
    } finally {
      setSendingPrepCard(false)
    }
  }

  if (contract === undefined) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-32 w-full rounded-xl" />
        <Skeleton className="h-20 w-full rounded-xl" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Contract status */}
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="px-4 py-3 bg-muted/30 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Service Agreement</span>
          </div>
          {contract ? (
            <span className={cn(
              'text-xs px-2 py-0.5 rounded-full border',
              contract.signedByClient
                ? 'bg-glaze-success/10 text-glaze-success border-glaze-success/30'
                : 'bg-glaze-warning/10 text-glaze-warning border-glaze-warning/30'
            )}>
              {contract.signedByClient ? 'Signed ✓' : 'Pending Signature'}
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">Not created</span>
          )}
        </div>
        <div className="p-4">
          {contract ? (
            <div className="space-y-3">
              {contract.signedByClient && contract.signedAt && (
                <p className="text-xs text-muted-foreground font-mono">
                  Signed on {new Date(contract.signedAt).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric'
                  })}
                  {contract.clientSignatureName && ` by ${contract.clientSignatureName}`}
                </p>
              )}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  render={<Link href={`/clients/${clientId}/contract`} />}
                  className="flex-1"
                >
                  <FileText className="h-3.5 w-3.5 mr-1.5" />
                  {contract.signedByClient ? 'View Contract' : 'Manage Contract'}
                </Button>
                {!contract.signedByClient && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      navigator.clipboard.writeText(`${window.location.origin}/contract/${contract.id}`)
                      toast.success('Link copied!')
                    }}
                  >
                    <Copy className="h-3.5 w-3.5 mr-1.5" />
                    Copy Link
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-sm text-muted-foreground mb-3">
                No contract created yet for {clientName.split(' ')[0]}
              </p>
              <Button
                size="sm"
                render={<Link href={`/clients/${clientId}/contract`} />}
                className="bg-glaze-primary hover:bg-glaze-primary-dark text-white"
              >
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Create Contract
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Payment status */}
      {primaryBooking && (
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="px-4 py-3 bg-muted/30 border-b border-border flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Payments</span>
          </div>
          <div className="p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Deposit</span>
              <div className="flex items-center gap-1.5">
                {primaryBooking.depositPaid ? (
                  <CheckCircle2 className="h-4 w-4 text-glaze-success" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-glaze-warning" />
                )}
                <span className={cn(
                  'text-sm font-medium',
                  primaryBooking.depositPaid ? 'text-glaze-success' : 'text-glaze-warning'
                )}>
                  {primaryBooking.depositPaid ? 'Paid' : 'Pending'} — ${primaryBooking.depositAmount}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Balance</span>
              <div className="flex items-center gap-1.5">
                {primaryBooking.balancePaid ? (
                  <CheckCircle2 className="h-4 w-4 text-glaze-success" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-glaze-warning" />
                )}
                <span className={cn(
                  'text-sm font-medium',
                  primaryBooking.balancePaid ? 'text-glaze-success' : 'text-glaze-warning'
                )}>
                  {primaryBooking.balancePaid ? 'Paid' : 'Due'} — ${primaryBooking.totalAmount - primaryBooking.depositAmount}
                </span>
              </div>
            </div>
            {!primaryBooking.balancePaid && (
              <div className="flex gap-2 pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-xs"
                  onClick={async () => {
                    try {
                      const res = await fetch('/api/payments/balance-link', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ bookingId: primaryBooking.id }),
                      })
                      const json = await res.json()
                      if (res.ok && json.data?.url) {
                        await navigator.clipboard.writeText(json.data.url)
                        toast.success('Payment link copied!')
                      }
                    } catch {
                      toast.error('Failed to generate payment link')
                    }
                  }}
                >
                  <DollarSign className="h-3 w-3 mr-1" />
                  Copy Payment Link
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-xs"
                  onClick={async () => {
                    await fetch(`/api/bookings/${primaryBooking.id}`, {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ balancePaid: true }),
                    })
                    setBookings(prev => prev.map(b =>
                      b.id === primaryBooking.id ? { ...b, balancePaid: true } : b
                    ))
                    toast.success('Marked as paid')
                  }}
                >
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Mark as Paid
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reminders */}
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="px-4 py-3 bg-muted/30 border-b border-border flex items-center gap-2">
          <Bell className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Reminders</span>
        </div>
        <div className="p-4">
          {primaryBooking ? (
            <div className="space-y-2">
              {[
                { label: 'D-7 reminder (client)', description: '7 days before the event' },
                { label: 'D-1 reminder (client)', description: '1 day before the event' },
                { label: 'D-1 reminder (you)', description: 'Your day-before summary' },
              ].map((r, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{r.label}</span>
                  <span className="text-xs text-muted-foreground">{r.description}</span>
                </div>
              ))}
              <p className="text-xs text-muted-foreground pt-1">
                Reminders are sent automatically when the event date approaches.
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Reminders are created automatically when a booking is confirmed.
            </p>
          )}
        </div>
      </div>

      {/* Prep card */}
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="px-4 py-3 bg-muted/30 border-b border-border flex items-center gap-2">
          <Heart className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Skin Prep Card</span>
        </div>
        <div className="p-4">
          <p className="text-sm text-muted-foreground mb-3">
            Send a personalized skin prep guide to {clientName.split(' ')[0]} based on her skin profile.
          </p>
          <Button
            variant="outline"
            size="sm"
            disabled={sendingPrepCard}
            onClick={handleSendPrepCard}
          >
            {sendingPrepCard ? (
              <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
            ) : (
              <Mail className="h-3.5 w-3.5 mr-1.5" />
            )}
            Send Prep Card
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ClientDetail({ client: initialClient, photos = [], photosLoading, onUpdate, onDelete }: ClientDetailProps) {
  const router = useRouter()
  const [client, setClient] = useState(initialClient)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [notes, setNotes] = useState(client.notes ?? '')
  const [savingNotes, setSavingNotes] = useState(false)
  const notesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleNotesChange = (value: string) => {
    setNotes(value)
    if (notesTimeoutRef.current) clearTimeout(notesTimeoutRef.current)
    notesTimeoutRef.current = setTimeout(async () => {
      setSavingNotes(true)
      try {
        await onUpdate({ notes: value })
        toast.success('Notes saved')
      } catch {
        toast.error('Failed to save notes')
      } finally {
        setSavingNotes(false)
      }
    }, 800)
  }

  const handleUpdate = useCallback(async (data: UpdateClientInput): Promise<Client | null> => {
    const updated = await onUpdate(data)
    if (updated) setClient(updated)
    return updated
  }, [onUpdate])

  const handleSkinUpdate = useCallback(async (field: string, value: unknown) => {
    try {
      await handleUpdate({ [field]: value } as UpdateClientInput)
      toast.success('Changes saved')
    } catch {
      toast.error('Failed to save changes')
    }
  }, [handleUpdate])

  const handleStatusChange = useCallback(async (newStatus: ClientStatus) => {
    const res = await fetch(`/api/clients/${client.id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
    if (!res.ok) throw new Error('Failed to update status')
    const json = await res.json()
    setClient(json.data)
  }, [client.id])

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await onDelete()
      toast.success('Client deleted')
      router.push('/clients')
    } catch {
      toast.error('Failed to delete client')
      setDeleting(false)
    }
  }

  const daysUntil = client.eventDate ? getDaysUntil(client.eventDate) : null
  const recentPhotos = photos.slice(0, 4)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col lg:flex-row gap-6"
    >
      {/* Main column (2/3) */}
      <div className="flex-1 min-w-0 space-y-6">
        {/* Header with Status Pipeline */}
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16 shrink-0">
              <AvatarFallback className="bg-glaze-primary/10 text-glaze-primary text-xl font-semibold font-heading">
                {getInitials(client.firstName, client.lastName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h1 className="font-heading text-2xl font-semibold text-foreground">
                {client.firstName} {client.lastName}
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                <Badge variant="secondary" className="text-xs">
                  {EVENT_TYPES[client.eventType] ?? client.eventType}
                </Badge>
                {client.eventDate && (
                  <span className="text-sm text-muted-foreground">
                    {formatDate(client.eventDate)}
                  </span>
                )}
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="icon-sm" className="shrink-0" />
                }
              >
                <MoreHorizontal className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Pencil className="h-4 w-4 mr-2" />
                  Edit details
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => setDeleteOpen(true)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete client
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Status Pipeline */}
          <StatusPipeline
            currentStatus={client.status}
            onStatusChange={handleStatusChange}
            variant="full"
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="details">
          <TabsList variant="line" className="w-full border-b border-border rounded-none pb-0 h-auto">
            <TabsTrigger value="details" className="text-sm">Details</TabsTrigger>
            <TabsTrigger value="look-board" className="text-sm">Look Board</TabsTrigger>
            <TabsTrigger value="contract" className="text-sm">Contract</TabsTrigger>
            <TabsTrigger value="timeline" className="text-sm">Timeline</TabsTrigger>
          </TabsList>

          {/* Details Tab */}
          <TabsContent value="details" className="pt-6 space-y-8">
            {/* Contact section */}
            <div>
              <SectionLabel>Contact</SectionLabel>
              <div className="space-y-2.5">
                {client.email && (
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="text-foreground">{client.email}</span>
                    <CopyButton value={client.email} />
                  </div>
                )}
                {client.phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="text-foreground">{client.phone}</span>
                    <CopyButton value={client.phone} />
                  </div>
                )}
                {client.howFound && (
                  <div className="flex items-center gap-2 text-sm">
                    <Heart className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="text-muted-foreground">Found via</span>
                    <span className="text-foreground">{client.howFound}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Event + Trial→Event Linkage */}
            <div>
              <SectionLabel>Event Details</SectionLabel>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Heart className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="text-foreground capitalize">
                      {EVENT_TYPES[client.eventType] ?? client.eventType}
                    </span>
                  </div>
                  {client.eventDate && (
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-foreground">{formatDate(client.eventDate)}</span>
                      {daysUntil !== null && daysUntil > 0 && (
                        <Badge variant="secondary" className="text-xs bg-glaze-secondary/50">
                          in {daysUntil} day{daysUntil !== 1 ? 's' : ''}
                        </Badge>
                      )}
                      {daysUntil === 0 && (
                        <Badge className="text-xs bg-glaze-primary text-white animate-pulse">TODAY</Badge>
                      )}
                    </div>
                  )}
                  {client.eventTime && (
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-foreground">{client.eventTime}</span>
                    </div>
                  )}
                  {client.venue && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-foreground">{client.venue}</span>
                    </div>
                  )}
                </div>

                {/* Trial → Event Linkage */}
                <TrialEventLink clientId={client.id} eventDate={client.eventDate} />
              </div>
            </div>

            {/* Skin Profile */}
            <div>
              <SectionLabel>Skin Profile</SectionLabel>
              <SkinFields
                skinType={client.skinType}
                skinConcerns={client.skinConcerns ?? []}
                allergies={client.allergies ?? ''}
                onSkinTypeChange={v => handleSkinUpdate('skinType', v)}
                onSkinConcernsChange={v => handleSkinUpdate('skinConcerns', v)}
                onAllergiesChange={v => handleSkinUpdate('allergies', v)}
              />
            </div>

            {/* Products Used */}
            <CollapsibleSection title="Products Used">
              <ProductList clientId={client.id} />
            </CollapsibleSection>

            {/* Bookings */}
            <CollapsibleSection title="Bookings" defaultOpen={true}>
              <BookingsSection clientId={client.id} clientFirstName={client.firstName} />
            </CollapsibleSection>

            {/* Notes */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <SectionLabel>Notes</SectionLabel>
                {savingNotes && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Saving...
                  </div>
                )}
              </div>
              <Textarea
                value={notes}
                onChange={e => handleNotesChange(e.target.value)}
                placeholder="Add notes about this client..."
                className="resize-none text-sm min-h-[100px]"
              />
            </div>
          </TabsContent>

          {/* Look Board Tab */}
          <TabsContent value="look-board" className="pt-6">
            <div className="flex flex-col items-center justify-center py-8 text-center gap-4">
              <Camera className="h-10 w-10 text-muted-foreground/50" />
              <div>
                <p className="text-sm font-medium text-foreground">Look Board</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Photos and inspiration for {client.firstName}&apos;s look
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                render={<Link href={`/clients/${client.id}/look-board`} />}
              >
                Open Look Board
                <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
              </Button>
            </div>
          </TabsContent>

          {/* Contract Tab */}
          <TabsContent value="contract" className="pt-6">
            <ContractTabContent
              clientId={client.id}
              clientName={`${client.firstName} ${client.lastName}`}
            />
          </TabsContent>

          {/* Timeline Tab */}
          <TabsContent value="timeline" className="pt-6">
            <div className="space-y-0">
              {[
                { label: 'Client added', date: client.createdAt, done: true },
                { label: 'Intake form completed', date: null, done: client.intakeFormCompleted },
                { label: 'Trial scheduled', date: null, done: ['trial_scheduled', 'trial_done', 'contract_signed', 'confirmed', 'completed'].includes(client.status) },
                { label: 'Trial completed', date: null, done: ['trial_done', 'contract_signed', 'confirmed', 'completed'].includes(client.status) },
                { label: 'Contract signed', date: null, done: ['contract_signed', 'confirmed', 'completed'].includes(client.status) },
                { label: 'Deposit received', date: null, done: ['confirmed', 'completed'].includes(client.status) },
                { label: 'Event day', date: client.eventDate, done: client.status === 'completed' },
              ].map((item, i, arr) => (
                <div key={i} className="flex items-start gap-3 pb-4 relative">
                  {i < arr.length - 1 && (
                    <div className={cn(
                      'absolute left-[7px] top-5 w-px h-full',
                      item.done ? 'bg-glaze-primary/30' : 'bg-border'
                    )} />
                  )}
                  <div className={cn(
                    'mt-0.5 h-3.5 w-3.5 rounded-full shrink-0 border-2',
                    item.done
                      ? 'bg-glaze-primary border-glaze-primary'
                      : 'bg-background border-border'
                  )} />
                  <div>
                    <p className={cn(
                      'text-sm',
                      item.done ? 'text-foreground font-medium' : 'text-muted-foreground'
                    )}>
                      {item.label}
                    </p>
                    {item.date && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {formatDate(item.date)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Sidebar (1/3) */}
      <div className="w-full lg:w-[280px] xl:w-[300px] shrink-0 space-y-4">
        {/* Quick Info */}
        <Card className="border-border">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </span>
              <Badge
                className={cn('text-xs border', getStatusStyle(client.status))}
                variant="outline"
              >
                {getStatusLabel(client.status)}
              </Badge>
            </div>

            {daysUntil !== null && daysUntil >= 0 && (
              <div className="py-3 px-3 rounded-lg bg-muted/50 text-center">
                <p className="text-2xl font-heading font-semibold text-glaze-primary">
                  {daysUntil === 0 ? 'TODAY' : `${daysUntil}`}
                </p>
                {daysUntil > 0 && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    day{daysUntil !== 1 ? 's' : ''} until event
                  </p>
                )}
              </div>
            )}

            {getNextAction(client.status) && (
              <div className="text-sm">
                <span className="text-muted-foreground">Next: </span>
                <span className="text-foreground font-medium">
                  {getNextAction(client.status)}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Look Board Preview */}
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Look Board
              </span>
              <Link
                href={`/clients/${client.id}/look-board`}
                className="text-xs text-glaze-primary hover:underline"
              >
                View all →
              </Link>
            </div>
            {photosLoading ? (
              <div className="grid grid-cols-2 gap-1.5">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="aspect-square rounded-md" />
                ))}
              </div>
            ) : recentPhotos.length > 0 ? (
              <div className="grid grid-cols-2 gap-1.5">
                {recentPhotos.map(photo => (
                  <Link key={photo.id} href={`/clients/${client.id}/look-board`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.thumbnailUrl || photo.url}
                      alt={photo.caption || ''}
                      className="aspect-square w-full object-cover rounded-md hover:opacity-80 transition-opacity"
                    />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-4 text-center">
                <Camera className="h-6 w-6 text-muted-foreground/40 mb-1.5" />
                <p className="text-xs text-muted-foreground">No photos yet</p>
                <Link
                  href={`/clients/${client.id}/look-board`}
                  className="text-xs text-glaze-primary hover:underline mt-1"
                >
                  Add photos
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Delete confirmation */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {client.firstName} {client.lastName}?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this client and all their data. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="bg-destructive hover:bg-destructive/90 text-white"
            >
              {deleting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete Client'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  )
}

export function ClientDetailSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="flex-1 space-y-6">
        <div className="flex items-start gap-4">
          <Skeleton className="h-16 w-16 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-10 w-full" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-4 w-36" />
        </div>
      </div>
      <div className="w-full lg:w-[280px] xl:w-[300px] space-y-4">
        <Skeleton className="h-32 w-full rounded-xl" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    </div>
  )
}

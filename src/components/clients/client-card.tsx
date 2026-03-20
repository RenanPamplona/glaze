'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, Heart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn, formatDate, getInitials } from '@/lib/utils'
import type { Client, ClientStatus } from '@/types'
import { EVENT_TYPES } from '@/lib/constants'

interface ClientCardProps {
  client: Client
}

function getStatusStyle(status: ClientStatus): string {
  switch (status) {
    case 'contacted':
      return 'bg-glaze-info/10 text-glaze-info border-glaze-info/30'
    case 'trial_scheduled':
      return 'bg-glaze-warning/10 text-glaze-warning border-glaze-warning/30'
    case 'trial_done':
      return 'bg-glaze-accent/10 text-glaze-accent border-glaze-accent/30'
    case 'contract_signed':
      return 'bg-glaze-primary/10 text-glaze-primary border-glaze-primary/30'
    case 'confirmed':
      return 'bg-glaze-success/10 text-glaze-success border-glaze-success/30'
    case 'completed':
      return 'bg-muted text-muted-foreground border-border'
    default:
      return 'bg-muted text-muted-foreground border-border'
  }
}

function getStatusLabel(status: ClientStatus): string {
  const labels: Record<ClientStatus, string> = {
    contacted: 'Contacted',
    trial_scheduled: 'Trial Scheduled',
    trial_done: 'Trial Done',
    contract_signed: 'Contract Signed',
    confirmed: 'Confirmed',
    completed: 'Completed',
  }
  return labels[status] ?? status
}

const STATUS_ORDER: ClientStatus[] = [
  'contacted', 'trial_scheduled', 'trial_done', 'contract_signed', 'confirmed', 'completed'
]

function MiniPipeline({ status }: { status: ClientStatus }) {
  const currentIdx = STATUS_ORDER.indexOf(status)
  return (
    <div className="flex items-center gap-1">
      {STATUS_ORDER.map((s, i) => (
        <div
          key={s}
          className={cn(
            'h-1.5 w-1.5 rounded-full transition-colors',
            i <= currentIdx
              ? 'bg-glaze-primary'
              : 'bg-border'
          )}
          title={getStatusLabel(s)}
        />
      ))}
    </div>
  )
}

export function ClientCard({ client }: ClientCardProps) {
  const initials = getInitials(client.firstName, client.lastName)
  const eventTypeLabel = EVENT_TYPES[client.eventType] ?? client.eventType

  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -2 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <Link href={`/clients/${client.id}`} className="block">
        <Card className="h-full border-border bg-card hover:shadow-md transition-shadow duration-200 cursor-pointer">
          <CardContent className="p-5 space-y-4">
            {/* Avatar + Name Row */}
            <div className="flex items-start gap-3">
              <Avatar className="h-11 w-11 shrink-0">
                <AvatarFallback className="bg-glaze-primary/10 text-glaze-primary text-sm font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">
                  {client.firstName} {client.lastName}
                </p>
                <div className="flex items-center gap-1.5 mt-1">
                  <Badge variant="secondary" className="text-xs px-1.5 py-0 h-5">
                    {eventTypeLabel}
                  </Badge>
                  {client.skinType && (
                    <span className="text-xs text-muted-foreground capitalize">
                      {client.skinType} skin
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Event Date */}
            {client.eventDate && (
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                <span>{formatDate(client.eventDate)}</span>
              </div>
            )}

            {/* Status + Pipeline */}
            <div className="flex items-center justify-between pt-1 border-t border-border">
              <Badge
                className={cn(
                  'text-xs border h-5',
                  getStatusStyle(client.status)
                )}
                variant="outline"
              >
                {getStatusLabel(client.status)}
              </Badge>
              <MiniPipeline status={client.status} />
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}

export function ClientCardSkeleton() {
  return (
    <Card className="h-full border-border">
      <CardContent className="p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="h-11 w-11 rounded-full bg-muted animate-pulse shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />
            <div className="h-3.5 w-1/2 bg-muted animate-pulse rounded" />
          </div>
        </div>
        <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
        <div className="pt-1 border-t border-border flex items-center justify-between">
          <div className="h-5 w-24 bg-muted animate-pulse rounded-full" />
          <div className="flex gap-1">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-1.5 w-1.5 rounded-full bg-muted animate-pulse" />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

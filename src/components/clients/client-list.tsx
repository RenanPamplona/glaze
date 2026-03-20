'use client'

import { useState, useEffect } from 'react'
import { Search, Plus, Users, RefreshCw } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ClientCard, ClientCardSkeleton } from './client-card'
import { ClientForm } from './client-form'
import { useClients } from '@/hooks/use-clients'
import { useDebounce } from '@/hooks/use-debounce'
import type { Client, ClientStatus, CreateClientInput } from '@/types'
import { cn } from '@/lib/utils'

type StatusFilter = ClientStatus | 'all'

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'trial_scheduled', label: 'Trial' },
  { value: 'trial_done', label: 'Trial Done' },
  { value: 'contract_signed', label: 'Contract' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
]

export function ClientList() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [searchInput, setSearchInput] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const router = useRouter()

  const debouncedSearch = useDebounce(searchInput, 300)

  const { clients, loading, error, createClient, refetch } = useClients({
    status: statusFilter === 'all' ? undefined : statusFilter,
    search: debouncedSearch || undefined,
  })

  const handleCreateClient = async (data: CreateClientInput): Promise<Client | null> => {
    return createClient(data)
  }

  const handleSuccess = (client: Client) => {
    router.push(`/clients/${client.id}`)
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="Search by name or email..."
            className="pl-9"
          />
        </div>
        <Button
          onClick={() => setFormOpen(true)}
          className="bg-glaze-primary hover:bg-glaze-primary-dark text-white shrink-0"
        >
          <Plus className="h-4 w-4 mr-1.5" />
          New Client
        </Button>
      </div>

      {/* Status filter chips */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {STATUS_FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => setStatusFilter(f.value)}
            className={cn(
              'text-xs px-3 py-1 rounded-full border transition-all duration-150',
              statusFilter === f.value
                ? 'bg-glaze-primary text-white border-glaze-primary'
                : 'border-border text-muted-foreground hover:border-glaze-primary/40 hover:text-foreground bg-transparent'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Error state */}
      {error && (
        <div className="flex flex-col items-center justify-center py-12 text-center gap-3">
          <p className="text-sm text-muted-foreground">
            Something went wrong loading your clients.
          </p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
            Try again
          </Button>
        </div>
      )}

      {/* Loading state */}
      {loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <ClientCardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && clients.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
            <Users className="h-8 w-8 text-muted-foreground/50" />
          </div>
          <div>
            <p className="text-base font-medium text-foreground">
              {searchInput || statusFilter !== 'all' ? 'No clients found' : 'No clients yet'}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {searchInput || statusFilter !== 'all'
                ? 'Try adjusting your search or filter'
                : 'Add your first bride to get started'}
            </p>
          </div>
          {!searchInput && statusFilter === 'all' && (
            <Button
              onClick={() => setFormOpen(true)}
              className="bg-glaze-primary hover:bg-glaze-primary-dark text-white"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Add Client
            </Button>
          )}
        </div>
      )}

      {/* Client grid */}
      {!loading && !error && clients.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map(client => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      )}

      {/* Create dialog */}
      <ClientForm
        open={formOpen}
        onOpenChange={setFormOpen}
        createClient={handleCreateClient}
        onSuccess={handleSuccess}
      />
    </div>
  )
}

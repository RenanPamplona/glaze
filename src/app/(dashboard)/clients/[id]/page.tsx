'use client'

import { use, useState, useEffect, useCallback } from 'react'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ClientDetail, ClientDetailSkeleton } from '@/components/clients/client-detail'
import { useClient } from '@/hooks/use-clients'
import type { LookPhoto } from '@/types'

export default function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { client, loading, error, refetch, updateClient } = useClient(id)
  const [photos, setPhotos] = useState<LookPhoto[]>([])
  const [photosLoading, setPhotosLoading] = useState(true)

  const fetchPhotos = useCallback(async () => {
    setPhotosLoading(true)
    try {
      const res = await fetch(`/api/clients/${id}/photos`)
      if (res.ok) {
        const json = await res.json()
        setPhotos(json.data ?? [])
      }
    } finally {
      setPhotosLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchPhotos()
  }, [fetchPhotos])

  const handleDelete = async () => {
    const res = await fetch(`/api/clients/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete client')
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <BackLink />
        <ClientDetailSkeleton />
      </div>
    )
  }

  if (error || !client) {
    return (
      <div className="space-y-6">
        <BackLink />
        <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
          <p className="text-sm text-muted-foreground">
            {error ?? 'Client not found'}
          </p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <BackLink />
      <ClientDetail
        client={client}
        photos={photos}
        photosLoading={photosLoading}
        onUpdate={updateClient}
        onDelete={handleDelete}
      />
    </div>
  )
}

function BackLink() {
  return (
    <Link
      href="/clients"
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      Back to Clients
    </Link>
  )
}

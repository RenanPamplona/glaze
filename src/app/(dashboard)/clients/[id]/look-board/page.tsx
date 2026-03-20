'use client'

import { use, useState, useEffect, useCallback } from 'react'
import { ArrowLeft, Upload, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { PhotoGrid } from '@/components/look-board/photo-grid'
import { PhotoUpload } from '@/components/look-board/photo-upload'
import { Skeleton } from '@/components/ui/skeleton'
import type { LookPhoto, PhotoType } from '@/types'

const PHOTO_SECTIONS: { type: PhotoType; label: string }[] = [
  { type: 'reference', label: 'Reference Photos' },
  { type: 'trial', label: 'Trial Photos' },
  { type: 'day_of', label: 'Day-of Photos' },
]

export default function LookBoardPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [photos, setPhotos] = useState<LookPhoto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [clientName, setClientName] = useState<string>('')

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [photosRes, clientRes] = await Promise.all([
        fetch(`/api/clients/${id}/photos`),
        fetch(`/api/clients/${id}`),
      ])
      if (!photosRes.ok) throw new Error('Failed to fetch photos')
      const photosJson = await photosRes.json()
      setPhotos(photosJson.data ?? [])

      if (clientRes.ok) {
        const clientJson = await clientRes.json()
        const c = clientJson.data
        if (c) setClientName(`${c.firstName} ${c.lastName}`)
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleDelete = async (photoId: string) => {
    const res = await fetch(`/api/clients/${id}/photos/${photoId}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete photo')
    setPhotos(prev => prev.filter(p => p.id !== photoId))
  }

  const handleCaptionUpdate = async (photoId: string, caption: string) => {
    const res = await fetch(`/api/clients/${id}/photos/${photoId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ caption }),
    })
    if (!res.ok) throw new Error('Failed to update caption')
    const json = await res.json()
    setPhotos(prev => prev.map(p => p.id === photoId ? json.data : p))
  }

  const handleUploadSuccess = () => {
    setUploadOpen(false)
    fetchData()
  }

  if (error) {
    return (
      <div className="space-y-6">
        <BackLink id={id} />
        <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
          <p className="text-sm text-muted-foreground">{error}</p>
          <Button variant="outline" size="sm" onClick={fetchData}>
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <BackLink id={id} />

      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-foreground">Look Board</h1>
          {clientName && (
            <p className="mt-1 text-sm text-muted-foreground">{clientName}</p>
          )}
        </div>
        <Button
          onClick={() => setUploadOpen(true)}
          className="bg-glaze-primary hover:bg-glaze-primary-dark text-white"
        >
          <Upload className="h-4 w-4 mr-1.5" />
          Upload Photos
        </Button>
      </div>

      {/* Photo sections */}
      {loading ? (
        <div className="space-y-8">
          {PHOTO_SECTIONS.map(section => (
            <div key={section.type} className="space-y-3">
              <Skeleton className="h-5 w-36" />
              <div className="grid grid-cols-3 gap-2">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="aspect-square rounded-lg" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {PHOTO_SECTIONS.map(section => {
            const sectionPhotos = photos.filter(p => p.type === section.type)
            return (
              <div key={section.type} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-foreground">
                    {section.label}
                    <span className="ml-2 text-muted-foreground font-normal text-xs">
                      ({sectionPhotos.length})
                    </span>
                  </h2>
                </div>
                <PhotoGrid
                  photos={sectionPhotos}
                  type={section.type}
                  onDelete={handleDelete}
                  onCaptionUpdate={handleCaptionUpdate}
                />
              </div>
            )
          })}
        </div>
      )}

      {/* Upload dialog */}
      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl">Upload Photos</DialogTitle>
          </DialogHeader>
          <PhotoUpload clientId={id} onSuccess={handleUploadSuccess} />
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}

function BackLink({ id }: { id: string }) {
  return (
    <Link
      href={`/clients/${id}`}
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      Back to Client
    </Link>
  )
}

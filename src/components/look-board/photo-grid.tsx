'use client'

import { useState } from 'react'
import { Camera, Expand, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { PhotoLightbox } from './photo-lightbox'
import { cn } from '@/lib/utils'
import type { LookPhoto, PhotoType } from '@/types'

interface PhotoGridProps {
  photos: LookPhoto[]
  type: PhotoType
  loading?: boolean
  onDelete?: (photoId: string) => Promise<void>
  onCaptionUpdate?: (photoId: string, caption: string) => Promise<void>
}

const TYPE_LABELS: Record<PhotoType, string> = {
  reference: 'Reference Photos',
  trial: 'Trial Photos',
  day_of: 'Day-of Photos',
}

export function PhotoGrid({ photos, type, loading, onDelete, onCaptionUpdate }: PhotoGridProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openPhoto = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  if (loading) {
    return (
      <div className="grid grid-cols-3 gap-2">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="aspect-square rounded-lg" />
        ))}
      </div>
    )
  }

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center rounded-xl border border-dashed border-border">
        <Camera className="h-8 w-8 text-muted-foreground/50 mb-2" />
        <p className="text-sm text-muted-foreground">
          No {TYPE_LABELS[type].toLowerCase()} yet
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            className="relative group aspect-square rounded-lg overflow-hidden bg-muted cursor-pointer"
            onClick={() => openPhoto(index)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.thumbnailUrl || photo.url}
              alt={photo.caption || 'Look photo'}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center gap-2">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                <button
                  onClick={e => { e.stopPropagation(); openPhoto(index) }}
                  className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
                >
                  <Expand className="h-4 w-4" />
                </button>
                {onDelete && (
                  <button
                    onClick={async e => {
                      e.stopPropagation()
                      try {
                        await onDelete(photo.id)
                        toast.success('Photo deleted')
                      } catch {
                        toast.error('Failed to delete photo')
                      }
                    }}
                    className="h-8 w-8 rounded-full bg-white/20 hover:bg-red-500/70 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <PhotoLightbox
        photos={photos}
        initialIndex={lightboxIndex}
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
        onDelete={onDelete}
        onCaptionUpdate={onCaptionUpdate}
      />
    </>
  )
}

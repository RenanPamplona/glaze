'use client'

import { useEffect, useState, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Trash2, X, Pencil, Check } from 'lucide-react'
import { toast } from 'sonner'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import type { LookPhoto } from '@/types'

interface PhotoLightboxProps {
  photos: LookPhoto[]
  initialIndex: number
  open: boolean
  onOpenChange: (open: boolean) => void
  onDelete?: (photoId: string) => Promise<void>
  onCaptionUpdate?: (photoId: string, caption: string) => Promise<void>
}

export function PhotoLightbox({
  photos,
  initialIndex,
  open,
  onOpenChange,
  onDelete,
  onCaptionUpdate,
}: PhotoLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [editingCaption, setEditingCaption] = useState(false)
  const [captionValue, setCaptionValue] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [savingCaption, setSavingCaption] = useState(false)

  const current = photos[currentIndex]

  useEffect(() => {
    setCurrentIndex(initialIndex)
  }, [initialIndex, open])

  useEffect(() => {
    if (current) {
      setCaptionValue(current.caption ?? '')
      setEditingCaption(false)
    }
  }, [current?.id])

  const goNext = useCallback(() => {
    setCurrentIndex(i => (i + 1) % photos.length)
  }, [photos.length])

  const goPrev = useCallback(() => {
    setCurrentIndex(i => (i - 1 + photos.length) % photos.length)
  }, [photos.length])

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext()
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'Escape') onOpenChange(false)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, goNext, goPrev, onOpenChange])

  const handleDelete = async () => {
    if (!current || !onDelete) return
    setDeleting(true)
    try {
      await onDelete(current.id)
      toast.success('Photo deleted')
      if (photos.length <= 1) {
        onOpenChange(false)
      } else {
        setCurrentIndex(i => Math.min(i, photos.length - 2))
      }
    } catch {
      toast.error('Failed to delete photo')
    } finally {
      setDeleting(false)
    }
  }

  const handleSaveCaption = async () => {
    if (!current || !onCaptionUpdate) return
    setSavingCaption(true)
    try {
      await onCaptionUpdate(current.id, captionValue)
      setEditingCaption(false)
      toast.success('Caption updated')
    } catch {
      toast.error('Failed to update caption')
    } finally {
      setSavingCaption(false)
    }
  }

  if (!current) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[92vw] max-h-[92vh] p-0 overflow-hidden bg-black/95 border-0"
        showCloseButton={false}
      >
        <div className="relative flex flex-col h-full max-h-[92vh]">
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/60 to-transparent">
            <span className="text-white/70 text-sm">
              {currentIndex + 1} / {photos.length}
            </span>
            <div className="flex items-center gap-2">
              {onDelete && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="text-white/70 hover:text-red-400 hover:bg-white/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onOpenChange(false)}
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 flex items-center justify-center min-h-0 relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.url}
              alt={current.caption || 'Look photo'}
              className="max-w-full max-h-[75vh] object-contain"
            />

            {/* Nav arrows */}
            {photos.length > 1 && (
              <>
                <button
                  onClick={goPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={goNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Caption bar */}
          <div className="px-4 py-3 bg-black/60 flex items-center gap-2 min-h-[52px]">
            {editingCaption ? (
              <div className="flex items-center gap-2 flex-1">
                <Input
                  value={captionValue}
                  onChange={e => setCaptionValue(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') handleSaveCaption()
                    if (e.key === 'Escape') setEditingCaption(false)
                  }}
                  className="flex-1 h-8 bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm"
                  placeholder="Add a caption..."
                  autoFocus
                />
                <Button
                  size="icon-sm"
                  onClick={handleSaveCaption}
                  disabled={savingCaption}
                  className="bg-glaze-primary hover:bg-glaze-primary-dark text-white h-8 w-8"
                >
                  <Check className="h-3.5 w-3.5" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className={cn(
                  'text-sm flex-1 min-w-0 truncate',
                  current.caption ? 'text-white/80' : 'text-white/30 italic'
                )}>
                  {current.caption || 'No caption'}
                </span>
                {onCaptionUpdate && (
                  <button
                    onClick={() => setEditingCaption(true)}
                    className="text-white/40 hover:text-white/70 transition-colors shrink-0"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

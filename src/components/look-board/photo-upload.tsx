'use client'

import { useState, useRef, DragEvent } from 'react'
import { Upload, X, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'
import type { PhotoType } from '@/types'

interface PhotoUploadProps {
  clientId: string
  onSuccess?: () => void
}

interface PreviewFile {
  file: File
  preview: string
}

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

export function PhotoUpload({ clientId, onSuccess }: PhotoUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [previews, setPreviews] = useState<PreviewFile[]>([])
  const [photoType, setPhotoType] = useState<PhotoType>('reference')
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const addFiles = (files: FileList | null) => {
    if (!files) return
    const valid: PreviewFile[] = []
    for (const file of Array.from(files)) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        toast.error(`${file.name}: Only JPEG, PNG, and WebP files are supported`)
        continue
      }
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name}: File size must be under 10MB`)
        continue
      }
      valid.push({ file, preview: URL.createObjectURL(file) })
    }
    setPreviews(prev => [...prev, ...valid])
  }

  const removePreview = (index: number) => {
    setPreviews(prev => {
      URL.revokeObjectURL(prev[index].preview)
      return prev.filter((_, i) => i !== index)
    })
  }

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => setIsDragging(false)

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    addFiles(e.dataTransfer.files)
  }

  const handleUpload = async () => {
    if (previews.length === 0) return
    setUploading(true)
    let successCount = 0
    try {
      for (const { file } of previews) {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('clientId', clientId)
        formData.append('type', photoType)

        // Upload file first
        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })
        if (!uploadRes.ok) throw new Error('Upload failed')
        const { url } = await uploadRes.json()

        // Create photo record
        const photoRes = await fetch(`/api/clients/${clientId}/photos`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url, type: photoType }),
        })
        if (!photoRes.ok) throw new Error('Failed to save photo')
        successCount++
      }

      // Cleanup previews
      previews.forEach(p => URL.revokeObjectURL(p.preview))
      setPreviews([])
      toast.success(`${successCount} photo${successCount > 1 ? 's' : ''} uploaded`)
      onSuccess?.()
    } catch {
      toast.error('Some photos failed to upload')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Type selector */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground shrink-0">Upload as:</span>
        <Select value={photoType} onValueChange={v => { if (v) setPhotoType(v as PhotoType); }}>
          <SelectTrigger className="w-[160px] h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="reference">Reference</SelectItem>
            <SelectItem value="trial">Trial Photo</SelectItem>
            <SelectItem value="day_of">Day-of Photo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 cursor-pointer transition-colors',
          isDragging
            ? 'border-glaze-primary bg-glaze-primary/5'
            : 'border-border hover:border-glaze-primary/50 hover:bg-muted/50'
        )}
      >
        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
          <Upload className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-foreground">
            {isDragging ? 'Drop photos here' : 'Drag photos here or click to browse'}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">JPEG, PNG, WebP · Max 10MB each</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="sr-only"
          onChange={e => addFiles(e.target.files)}
        />
      </div>

      {/* Previews */}
      {previews.length > 0 && (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-2">
            {previews.map((p, i) => (
              <div key={i} className="relative group aspect-square rounded-lg overflow-hidden bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.preview}
                  alt=""
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={e => { e.stopPropagation(); removePreview(i) }}
                  className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {previews.length} photo{previews.length > 1 ? 's' : ''} ready
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  previews.forEach(p => URL.revokeObjectURL(p.preview))
                  setPreviews([])
                }}
                disabled={uploading}
              >
                Clear all
              </Button>
              <Button
                size="sm"
                onClick={handleUpload}
                disabled={uploading}
                className="bg-glaze-primary hover:bg-glaze-primary-dark text-white"
              >
                {uploading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-3.5 w-3.5 mr-1.5" />
                    Upload {previews.length} photo{previews.length > 1 ? 's' : ''}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

'use client'

import { useState, useRef } from 'react'
import {
  Droplet, Palette, Heart, Eye, Paintbrush, Sparkles,
  Grid3x3, GripVertical, Pencil, Trash2, Plus, Copy, MessageSquare, Loader2, RefreshCw
} from 'lucide-react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip'
import {
  AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle,
  AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel
} from '@/components/ui/alert-dialog'
import { ProductForm } from './product-form'
import { useProducts } from '@/hooks/use-products'
import { cn } from '@/lib/utils'
import type { Product, ProductCategory } from '@/types'

interface ProductListProps {
  clientId: string
  hasEventBooking?: boolean
}

const CATEGORY_ICONS: Record<ProductCategory, React.ElementType> = {
  foundation: Droplet,
  primer: Paintbrush,
  blush: Palette,
  lip: Heart,
  eye: Eye,
  brow: Sparkles,
  setting: Grid3x3,
  other: Grid3x3,
}

const USAGE_STYLES: Record<string, string> = {
  trial: 'border-glaze-accent/40 text-glaze-accent',
  event: 'border-glaze-primary/40 text-glaze-primary',
  both: 'bg-glaze-primary/10 border-glaze-primary/40 text-glaze-primary',
}

function ProductRow({
  product,
  onEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
  dragging,
}: {
  product: Product
  onEdit: () => void
  onDelete: () => void
  onDragStart: (id: string) => void
  onDragOver: (id: string) => void
  onDrop: () => void
  dragging: boolean
}) {
  const Icon = CATEGORY_ICONS[product.category] ?? Grid3x3

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      draggable
      onDragStart={() => onDragStart(product.id)}
      onDragOver={e => { e.preventDefault(); onDragOver(product.id) }}
      onDrop={onDrop}
      className={cn(
        'group flex items-center gap-2.5 py-2 px-2.5 rounded-lg border border-transparent transition-all',
        dragging ? 'opacity-40' : 'hover:bg-glaze-primary/5 hover:border-border'
      )}
    >
      {/* Drag handle */}
      <GripVertical className="h-4 w-4 text-muted-foreground/30 group-hover:text-muted-foreground cursor-grab shrink-0" />

      {/* Category icon */}
      <Icon className="h-4 w-4 text-glaze-accent shrink-0" />

      {/* Product info */}
      <div className="flex-1 min-w-0 flex items-center gap-2 flex-wrap">
        <span className="text-sm font-medium text-muted-foreground shrink-0">
          {product.brand}
        </span>
        <span className="text-sm text-foreground truncate">
          {product.productName}
        </span>
        {product.shade && (
          <code className="text-xs bg-glaze-primary/10 text-glaze-primary-dark px-1.5 py-0.5 rounded font-mono shrink-0">
            {product.shade}
          </code>
        )}
        <Badge
          variant="outline"
          className={cn('text-xs h-5 shrink-0', USAGE_STYLES[product.usedIn])}
        >
          {product.usedIn === 'both' ? 'Trial + Event' : product.usedIn === 'trial' ? 'Trial' : 'Event'}
        </Badge>
        {product.notes && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger render={<span />}>
                <MessageSquare className="h-3.5 w-3.5 text-muted-foreground/50 hover:text-muted-foreground shrink-0 cursor-default" />
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">{product.notes}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        <button
          onClick={onEdit}
          className="h-6 w-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Pencil className="h-3 w-3" />
        </button>
        <button
          onClick={onDelete}
          className="h-6 w-6 rounded flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
    </motion.div>
  )
}

export function ProductList({ clientId, hasEventBooking }: ProductListProps) {
  const { products, loading, error, addProduct, updateProduct, deleteProduct, reorderProducts, copyToEvent, refetch } = useProducts(clientId)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [copying, setCopying] = useState(false)
  const dragIdRef = useRef<string | null>(null)
  const overIdRef = useRef<string | null>(null)

  const trialProducts = products.filter(p => p.usedIn === 'trial' || p.usedIn === 'both')
  const canCopyToEvent = hasEventBooking && trialProducts.length > 0

  const handleDragStart = (id: string) => { dragIdRef.current = id }
  const handleDragOver = (id: string) => { overIdRef.current = id }
  const handleDrop = async () => {
    const fromId = dragIdRef.current
    const toId = overIdRef.current
    if (!fromId || !toId || fromId === toId) return

    const fromIdx = products.findIndex(p => p.id === fromId)
    const toIdx = products.findIndex(p => p.id === toId)
    const reordered = [...products]
    const [moved] = reordered.splice(fromIdx, 1)
    reordered.splice(toIdx, 0, moved)
    try {
      await reorderProducts(reordered.map(p => p.id))
    } catch {
      toast.error('Failed to reorder products')
    }
    dragIdRef.current = null
    overIdRef.current = null
  }

  const handleCopyToEvent = async () => {
    setCopying(true)
    try {
      await copyToEvent()
      toast.success('Products copied for the event day')
    } catch {
      toast.error('Failed to copy products')
    } finally {
      setCopying(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(id)
      toast.success('Product removed')
    } catch {
      toast.error('Failed to delete product')
    } finally {
      setDeleteId(null)
    }
  }

  if (loading) {
    return (
      <div className="space-y-2">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-9 w-full rounded-lg" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 py-3 text-sm text-muted-foreground">
        <span>Failed to load products.</span>
        <Button variant="ghost" size="sm" onClick={refetch} className="h-7">
          <RefreshCw className="h-3 w-3 mr-1" />
          Retry
        </Button>
      </div>
    )
  }

  const productToDelete = products.find(p => p.id === deleteId)

  return (
    <div className="space-y-2">
      {/* Copy to event button */}
      {canCopyToEvent && (
        <div className="flex justify-end pb-1">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyToEvent}
            disabled={copying}
            className="text-xs h-7 border-glaze-primary/30 text-glaze-primary hover:bg-glaze-primary/5"
          >
            {copying ? (
              <Loader2 className="h-3 w-3 mr-1.5 animate-spin" />
            ) : (
              <Copy className="h-3 w-3 mr-1.5" />
            )}
            Copy trial products to event
          </Button>
        </div>
      )}

      {/* Product rows */}
      <AnimatePresence mode="popLayout">
        {products.map(product => (
          editingId === product.id ? (
            <motion.div key={product.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ProductForm
                initial={product}
                onSave={async data => {
                  await updateProduct(product.id, data)
                  setEditingId(null)
                  toast.success('Product updated')
                }}
                onCancel={() => setEditingId(null)}
              />
            </motion.div>
          ) : (
            <ProductRow
              key={product.id}
              product={product}
              onEdit={() => setEditingId(product.id)}
              onDelete={() => setDeleteId(product.id)}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              dragging={dragIdRef.current === product.id}
            />
          )
        ))}
      </AnimatePresence>

      {/* Empty state */}
      {products.length === 0 && !showForm && (
        <div className="flex flex-col items-center justify-center py-6 text-center gap-3 rounded-lg border border-dashed border-border">
          <Palette className="h-8 w-8 text-muted-foreground/40" />
          <div>
            <p className="text-sm font-medium text-muted-foreground">No products recorded yet</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Add the products you used during the trial.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowForm(true)}
            className="text-xs"
          >
            <Plus className="h-3.5 w-3.5 mr-1.5" />
            Add First Product
          </Button>
        </div>
      )}

      {/* Add form */}
      {showForm && (
        <ProductForm
          onSave={async data => {
            await addProduct(data)
            setShowForm(false)
            toast.success('Product added')
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Add button */}
      {products.length > 0 && !showForm && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowForm(true)}
          className="w-full text-xs h-8 border-dashed"
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Add Product
        </Button>
      )}

      {/* Delete confirm */}
      <AlertDialog open={!!deleteId} onOpenChange={open => { if (!open) setDeleteId(null) }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove product?</AlertDialogTitle>
            <AlertDialogDescription>
              Remove &quot;{productToDelete?.brand} {productToDelete?.productName}&quot; from this client&apos;s list?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && handleDelete(deleteId)}
              className="bg-destructive hover:bg-destructive/90 text-white"
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

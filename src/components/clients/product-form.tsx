'use client'

import { useState, useEffect, useRef } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'
import type { ProductCategory, ProductUsage, Product, CreateProductInput } from '@/types'

interface ProductFormProps {
  onSave: (data: CreateProductInput) => Promise<void>
  onCancel: () => void
  initial?: Product
  className?: string
}

const CATEGORY_OPTIONS: { value: ProductCategory; label: string }[] = [
  { value: 'foundation', label: 'Foundation' },
  { value: 'primer', label: 'Primer' },
  { value: 'blush', label: 'Blush' },
  { value: 'lip', label: 'Lip' },
  { value: 'eye', label: 'Eye' },
  { value: 'brow', label: 'Brow' },
  { value: 'setting', label: 'Setting Spray' },
  { value: 'other', label: 'Other' },
]

const USAGE_OPTIONS: { value: ProductUsage; label: string }[] = [
  { value: 'trial', label: 'Trial' },
  { value: 'event', label: 'Event' },
  { value: 'both', label: 'Both' },
]

interface FormState {
  category: ProductCategory
  brand: string
  productName: string
  shade: string
  usedIn: ProductUsage
  notes: string
}

export function ProductForm({ onSave, onCancel, initial, className }: ProductFormProps) {
  const firstRef = useRef<HTMLInputElement>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState<FormState>({
    category: initial?.category ?? 'foundation',
    brand: initial?.brand ?? '',
    productName: initial?.productName ?? '',
    shade: initial?.shade ?? '',
    usedIn: initial?.usedIn ?? 'trial',
    notes: initial?.notes ?? '',
  })

  useEffect(() => {
    // Focus first field
    setTimeout(() => firstRef.current?.focus(), 50)
  }, [])

  const set = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onCancel()
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSave()
    }
  }

  const handleSave = async () => {
    if (!form.brand.trim() || !form.productName.trim()) return
    setSaving(true)
    try {
      await onSave({
        category: form.category,
        brand: form.brand.trim(),
        productName: form.productName.trim(),
        shade: form.shade.trim() || undefined,
        usedIn: form.usedIn,
        notes: form.notes.trim() || undefined,
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className={cn(
        'rounded-lg border border-glaze-primary/30 bg-glaze-primary/5 p-3 space-y-3',
        className
      )}
      onKeyDown={handleKeyDown}
    >
      {/* Row 1: Category + Brand + Product */}
      <div className="grid grid-cols-[140px_1fr_1fr] gap-2">
        <Select
          value={form.category}
          onValueChange={v => { if (v) setForm(prev => ({ ...prev, category: v as ProductCategory })); }}
        >
          <SelectTrigger className="h-8 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CATEGORY_OPTIONS.map(o => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          ref={firstRef}
          value={form.brand}
          onChange={set('brand')}
          placeholder="Brand (e.g., Fenty Beauty)"
          className="h-8 text-sm"
        />
        <Input
          value={form.productName}
          onChange={set('productName')}
          placeholder="Product name"
          className="h-8 text-sm"
        />
      </div>

      {/* Row 2: Shade + Used In + Notes */}
      <div className="grid grid-cols-[140px_120px_1fr] gap-2">
        <Input
          value={form.shade}
          onChange={set('shade')}
          placeholder="Shade (e.g., 240)"
          className="h-8 text-sm font-mono"
        />
        <Select
          value={form.usedIn}
          onValueChange={v => { if (v) setForm(prev => ({ ...prev, usedIn: v as ProductUsage })); }}
        >
          <SelectTrigger className="h-8 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {USAGE_OPTIONS.map(o => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          value={form.notes}
          onChange={set('notes')}
          placeholder="Notes (optional)"
          className="h-8 text-sm"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button
          size="sm"
          onClick={handleSave}
          disabled={saving || !form.brand.trim() || !form.productName.trim()}
          className="bg-glaze-primary hover:bg-glaze-primary-dark text-white"
        >
          {saving ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            initial ? 'Update' : 'Add Product'
          )}
        </Button>
      </div>
    </div>
  )
}

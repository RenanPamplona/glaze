'use client'

import { useState, useRef, KeyboardEvent } from 'react'
import { X } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { SkinType } from '@/types'

interface SkinFieldsProps {
  skinType: SkinType | null
  skinConcerns: string[]
  allergies: string
  onSkinTypeChange: (value: SkinType | null) => void
  onSkinConcernsChange: (concerns: string[]) => void
  onAllergiesChange: (value: string) => void
  className?: string
}

const SKIN_TYPE_OPTIONS: { value: SkinType; label: string }[] = [
  { value: 'dry', label: 'Dry' },
  { value: 'oily', label: 'Oily' },
  { value: 'combination', label: 'Combination' },
  { value: 'normal', label: 'Normal' },
  { value: 'sensitive', label: 'Sensitive' },
]

const SUGGESTED_CONCERNS = [
  'Acne', 'Rosacea', 'Hyperpigmentation', 'Fine lines',
  'Dark circles', 'Eczema', 'Large pores', 'Dryness', 'Texture', 'Scarring',
]

export function SkinFields({
  skinType,
  skinConcerns,
  allergies,
  onSkinTypeChange,
  onSkinConcernsChange,
  onAllergiesChange,
  className,
}: SkinFieldsProps) {
  const [concernInput, setConcernInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const addConcern = (concern: string) => {
    const trimmed = concern.trim()
    if (!trimmed || skinConcerns.includes(trimmed)) return
    onSkinConcernsChange([...skinConcerns, trimmed])
    setConcernInput('')
  }

  const removeConcern = (concern: string) => {
    onSkinConcernsChange(skinConcerns.filter(c => c !== concern))
  }

  const handleConcernKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addConcern(concernInput)
    } else if (e.key === 'Backspace' && !concernInput && skinConcerns.length > 0) {
      removeConcern(skinConcerns[skinConcerns.length - 1])
    }
  }

  const suggestions = SUGGESTED_CONCERNS.filter(
    s => !skinConcerns.includes(s) && s.toLowerCase().includes(concernInput.toLowerCase())
  )

  return (
    <div className={cn('space-y-4', className)}>
      {/* Skin Type */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Skin Type
        </label>
        <Select
          value={skinType ?? ''}
          onValueChange={(v) => { if (v) onSkinTypeChange(v as SkinType || null); }}
        >
          <SelectTrigger className="w-full h-9">
            <SelectValue placeholder="Select skin type..." />
          </SelectTrigger>
          <SelectContent>
            {SKIN_TYPE_OPTIONS.map(opt => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Concerns */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Skin Concerns
        </label>
        <div
          className="min-h-9 w-full rounded-lg border border-input bg-transparent px-2.5 py-1.5 flex flex-wrap gap-1.5 cursor-text transition-colors focus-within:ring-2 focus-within:ring-ring/50 focus-within:border-ring"
          onClick={() => inputRef.current?.focus()}
        >
          {skinConcerns.map(concern => (
            <Badge key={concern} variant="secondary" className="gap-1 pl-2 pr-1 text-xs h-6 shrink-0">
              {concern}
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); removeConcern(concern) }}
                className="rounded-full hover:bg-muted-foreground/20 p-0.5 transition-colors"
              >
                <X className="h-3 w-3" />
                <span className="sr-only">Remove {concern}</span>
              </button>
            </Badge>
          ))}
          <input
            ref={inputRef}
            value={concernInput}
            onChange={e => setConcernInput(e.target.value)}
            onKeyDown={handleConcernKeyDown}
            placeholder={skinConcerns.length === 0 ? 'Add concerns (press Enter)...' : ''}
            className="flex-1 min-w-[140px] bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        {concernInput && suggestions.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {suggestions.slice(0, 5).map(s => (
              <button
                key={s}
                type="button"
                onClick={() => addConcern(s)}
                className="text-xs px-2 py-0.5 rounded-full border border-dashed border-border text-muted-foreground hover:border-glaze-primary hover:text-glaze-primary transition-colors"
              >
                + {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Allergies */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Allergies & Sensitivities
        </label>
        <Textarea
          value={allergies}
          onChange={e => onAllergiesChange(e.target.value)}
          placeholder="List any known allergies or product sensitivities..."
          className="resize-none text-sm"
          rows={2}
        />
      </div>
    </div>
  )
}

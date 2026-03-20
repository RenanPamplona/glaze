'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import { toast } from 'sonner'
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import type { ClientStatus } from '@/types'

const STATUSES: { value: ClientStatus; label: string; shortLabel: string }[] = [
  { value: 'contacted', label: 'Contacted', shortLabel: 'Contacted' },
  { value: 'trial_scheduled', label: 'Trial Scheduled', shortLabel: 'Trial' },
  { value: 'trial_done', label: 'Trial Done', shortLabel: 'Done' },
  { value: 'contract_signed', label: 'Contract Signed', shortLabel: 'Contract' },
  { value: 'confirmed', label: 'Confirmed', shortLabel: 'Confirmed' },
  { value: 'completed', label: 'Completed', shortLabel: 'Completed' },
]

const STATUS_ORDER = STATUSES.map(s => s.value)

function getNextStatus(current: ClientStatus): ClientStatus | null {
  const idx = STATUS_ORDER.indexOf(current)
  if (idx < 0 || idx >= STATUS_ORDER.length - 1) return null
  return STATUS_ORDER[idx + 1]
}

interface StatusPipelineProps {
  currentStatus: ClientStatus
  onStatusChange: (newStatus: ClientStatus) => Promise<void> | void
  variant?: 'full' | 'mini'
  className?: string
}

export function StatusPipeline({
  currentStatus,
  onStatusChange,
  variant = 'full',
  className,
}: StatusPipelineProps) {
  const currentIdx = STATUS_ORDER.indexOf(currentStatus)
  const nextStatus = getNextStatus(currentStatus)

  const handleClick = async (status: ClientStatus) => {
    const targetIdx = STATUS_ORDER.indexOf(status)
    if (targetIdx === currentIdx + 1) {
      // Allow advancing to next step
      try {
        await onStatusChange(status)
        toast.success(`Status updated to ${STATUSES[targetIdx].label}`)
      } catch {
        toast.error('Failed to update status')
      }
    }
    // Clicks on other statuses are ignored (handled by tooltips)
  }

  if (variant === 'mini') {
    return (
      <TooltipProvider>
        <div className={cn('flex items-center gap-1', className)}>
          {STATUSES.map((s, i) => (
            <Tooltip key={s.value}>
              <TooltipTrigger render={<span />}>
                <div
                  className={cn(
                    'h-2 w-2 rounded-full transition-all duration-200',
                    i <= currentIdx
                      ? 'bg-glaze-primary'
                      : 'bg-border'
                  )}
                />
              </TooltipTrigger>
              <TooltipContent>{s.label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    )
  }

  // Full variant
  return (
    <TooltipProvider>
      <div className={cn('w-full', className)}>
        {/* Desktop: horizontal */}
        <div className="hidden sm:flex items-center w-full">
          {STATUSES.map((s, i) => {
            const isDone = i < currentIdx
            const isCurrent = i === currentIdx
            const isNext = i === currentIdx + 1
            const isFuture = i > currentIdx

            return (
              <div key={s.value} className="flex items-center flex-1 last:flex-none">
                <Tooltip>
                  <TooltipTrigger render={<span />}>
                    <motion.button
                      type="button"
                      onClick={() => handleClick(s.value)}
                      disabled={!isNext}
                      className={cn(
                        'flex flex-col items-center gap-1.5 group',
                        isNext && 'cursor-pointer',
                        !isNext && 'cursor-default'
                      )}
                      whileHover={isNext ? { scale: 1.05 } : {}}
                    >
                      {/* Circle */}
                      <div className="relative">
                        <motion.div
                          className={cn(
                            'h-5 w-5 rounded-full flex items-center justify-center border-2 transition-all duration-300',
                            isDone && 'bg-glaze-primary border-glaze-primary',
                            isCurrent && 'bg-glaze-primary border-glaze-primary',
                            isFuture && 'bg-background border-border'
                          )}
                          animate={isCurrent ? {
                            boxShadow: ['0 0 0 0px rgba(201,169,110,0)', '0 0 0 4px rgba(201,169,110,0.25)', '0 0 0 0px rgba(201,169,110,0)'],
                          } : {}}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          {(isDone || isCurrent) && (
                            <Check className="h-3 w-3 text-white" strokeWidth={3} />
                          )}
                        </motion.div>
                        {isNext && (
                          <div className="absolute -inset-1 rounded-full ring-2 ring-glaze-primary/20 pointer-events-none" />
                        )}
                      </div>

                      {/* Label */}
                      <span className={cn(
                        'text-[10px] font-medium text-center leading-tight whitespace-nowrap',
                        isCurrent && 'text-glaze-primary font-semibold',
                        isDone && 'text-foreground',
                        isFuture && 'text-muted-foreground',
                        isNext && 'group-hover:text-glaze-primary transition-colors'
                      )}>
                        {s.shortLabel}
                      </span>
                    </motion.button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {isNext
                      ? `Click to advance to "${s.label}"`
                      : isDone || isCurrent
                        ? s.label
                        : 'Complete previous steps first'
                    }
                  </TooltipContent>
                </Tooltip>

                {/* Connector line (not after last) */}
                {i < STATUSES.length - 1 && (
                  <div className="flex-1 mx-1 h-px relative overflow-hidden">
                    <div className={cn(
                      'absolute inset-0 transition-colors duration-300',
                      i < currentIdx ? 'bg-glaze-primary' : 'bg-border border-dashed'
                    )} />
                    {i === currentIdx && (
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-glaze-primary"
                        initial={{ width: 0 }}
                        animate={{ width: '40%' }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                      />
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Mobile: compact dots + label */}
        <div className="flex sm:hidden items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {STATUSES.map((s, i) => (
              <div
                key={s.value}
                className={cn(
                  'h-2 w-2 rounded-full transition-all',
                  i <= currentIdx ? 'bg-glaze-primary' : 'bg-border'
                )}
              />
            ))}
          </div>
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">
              {STATUSES[currentIdx]?.label}
            </span>
            {nextStatus && (
              <span className="ml-1">→ {STATUSES[currentIdx + 1]?.label}</span>
            )}
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}

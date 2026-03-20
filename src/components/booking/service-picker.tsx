'use client'

import { motion } from 'framer-motion'
import { Clock, DollarSign, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { formatCurrency } from '@/lib/utils'
import type { Service } from '@/types'

interface ServicePickerProps {
  services: Service[]
  loading?: boolean
  onSelect: (service: Service) => void
}

export function ServicePicker({ services, loading, onSelect }: ServicePickerProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-24 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  if (services.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-muted-foreground text-sm">No services available at this time.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {services.map((service, i) => (
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.25 }}
        >
          <div className="group relative rounded-xl border border-border bg-card hover:border-glaze-primary/40 hover:shadow-sm transition-all duration-200 overflow-hidden">
            <div className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground text-base leading-tight">
                    {service.name}
                  </h3>
                  {service.description && (
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {service.description}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{service.duration} min</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <DollarSign className="h-3.5 w-3.5" />
                      <span>{formatCurrency(service.price)}</span>
                    </div>
                    <div className="text-xs text-muted-foreground/70">
                      Deposit: {formatCurrency(service.depositAmount)} to confirm
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onSelect(service)}
                  className="shrink-0 group-hover:bg-glaze-primary group-hover:text-white group-hover:border-glaze-primary transition-all duration-200"
                >
                  Book
                  <ChevronRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
            {/* Subtle left accent on hover */}
            <div className="absolute left-0 inset-y-0 w-0.5 bg-glaze-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-200 origin-center rounded-full" />
          </div>
        </motion.div>
      ))}
    </div>
  )
}

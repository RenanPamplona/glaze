'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Loader2, RefreshCw } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ServicePicker } from './service-picker'
import { TimeSlotPicker } from './time-slot-picker'
import { BookingForm } from './booking-form'
import { getInitials } from '@/lib/utils'
import type { Service, TimeSlot } from '@/types'

type Step = 'services' | 'datetime' | 'form' | 'success'

interface MuaProfile {
  id: string
  name: string
  businessName: string
  bio: string
  avatarUrl: string | null
  plan: string
  profileSlug: string
}

interface PublicBookingPageProps {
  slug: string
  initialStep?: 'success'
  successBookingId?: string
}

const pageVariants = {
  enter: { opacity: 0, x: 20 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

export function PublicBookingPage({ slug, initialStep, successBookingId }: PublicBookingPageProps) {
  const [step, setStep] = useState<Step>(initialStep === 'success' ? 'success' : 'services')
  const [profile, setProfile] = useState<MuaProfile | null>(null)
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Booking state
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(successBookingId ?? null)

  useEffect(() => {
    fetch(`/api/book/${slug}`)
      .then(r => r.json())
      .then(json => {
        if (json.error) throw new Error(json.error)
        setProfile(json.data.user)
        setServices(json.data.services)
      })
      .catch(e => setError(e.message ?? 'Artist not found'))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen" style={{ background: 'var(--gradient-subtle)' }}>
        <div className="mx-auto max-w-xl px-4 py-12">
          <div className="text-center mb-8">
            <Skeleton className="h-5 w-16 mx-auto mb-8" />
            <Skeleton className="h-20 w-20 rounded-full mx-auto mb-4" />
            <Skeleton className="h-7 w-48 mx-auto mb-2" />
            <Skeleton className="h-4 w-64 mx-auto" />
          </div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)}
          </div>
        </div>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--gradient-subtle)' }}>
        <div className="text-center space-y-4 px-4">
          <p className="text-muted-foreground">{error ?? 'This booking page is not available.'}</p>
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: 'linear-gradient(180deg, #FDFAF7, #F0E4CE)' }}
    >
      <div className="mx-auto max-w-xl">
        {/* Glaze logo */}
        <div className="text-center mb-8">
          <span className="font-heading text-base font-semibold text-glaze-primary tracking-wide">
            Glaze
          </span>
        </div>

        {/* MUA profile header */}
        <div className="text-center mb-8">
          <Avatar className="h-20 w-20 mx-auto mb-4">
            <AvatarFallback className="bg-glaze-primary/10 text-glaze-primary text-2xl font-heading font-semibold">
              {getInitials(profile.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex items-center justify-center gap-2 mb-1">
            <h1 className="font-heading text-3xl font-semibold text-foreground">
              {profile.businessName}
            </h1>
            {profile.plan === 'pro' && (
              <Badge className="bg-glaze-primary/10 text-glaze-primary border-0 text-xs">
                Verified MUA
              </Badge>
            )}
          </div>
          {profile.bio && (
            <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed line-clamp-2">
              {profile.bio}
            </p>
          )}
        </div>

        {/* Step content */}
        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 'services' && (
              <motion.div
                key="services"
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25 }}
                className="p-6"
              >
                <h2 className="text-base font-semibold text-foreground mb-1">Choose a service</h2>
                <p className="text-sm text-muted-foreground mb-5">
                  Select the service you&apos;d like to book with {profile.name.split(' ')[0]}
                </p>
                <ServicePicker
                  services={services}
                  onSelect={service => {
                    setSelectedService(service)
                    setStep('datetime')
                  }}
                />
              </motion.div>
            )}

            {step === 'datetime' && selectedService && (
              <motion.div
                key="datetime"
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25 }}
                className="p-6"
              >
                <TimeSlotPicker
                  service={selectedService}
                  onBack={() => setStep('services')}
                  onSelect={(date, slot) => {
                    setSelectedDate(date)
                    setSelectedSlot(slot)
                    setStep('form')
                  }}
                />
              </motion.div>
            )}

            {step === 'form' && selectedService && selectedDate && selectedSlot && (
              <motion.div
                key="form"
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25 }}
                className="p-6"
              >
                <BookingForm
                  service={selectedService}
                  date={selectedDate}
                  slot={selectedSlot}
                  muaName={profile.businessName}
                  slug={slug}
                  onBack={() => setStep('datetime')}
                  onSuccess={bookingId => {
                    setConfirmedBookingId(bookingId)
                    setStep('success')
                  }}
                />
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="p-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                  className="inline-flex"
                >
                  <CheckCircle2 className="h-16 w-16 text-glaze-success mx-auto mb-5" />
                </motion.div>
                <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
                  Booking Confirmed!
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto mb-6">
                  We&apos;ve sent a confirmation to your email.
                  You&apos;ll also receive a short questionnaire to help{' '}
                  {profile.name.split(' ')[0]} prepare for your session.
                </p>
                <div className="rounded-xl border border-glaze-primary/20 bg-glaze-primary/5 p-4 text-left space-y-1 mb-6">
                  {selectedService && (
                    <p className="text-sm"><span className="text-muted-foreground">Service:</span>{' '}
                      <span className="font-medium">{selectedService.name}</span>
                    </p>
                  )}
                  {selectedDate && (
                    <p className="text-sm"><span className="text-muted-foreground">Date:</span>{' '}
                      <span className="font-medium">
                        {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                          weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
                        })}
                      </span>
                    </p>
                  )}
                  {confirmedBookingId && (
                    <p className="text-xs text-muted-foreground font-mono mt-2">
                      Booking ID: {confirmedBookingId}
                    </p>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Questions? Reply to the confirmation email sent to you.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-xs text-muted-foreground/60">
            Powered by{' '}
            <span className="font-heading text-glaze-primary">Glaze</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export function PublicBookingPageSkeleton() {
  return (
    <div className="min-h-screen py-12 px-4" style={{ background: 'linear-gradient(180deg, #FDFAF7, #F0E4CE)' }}>
      <div className="mx-auto max-w-xl">
        <div className="text-center mb-8">
          <Skeleton className="h-5 w-16 mx-auto mb-8" />
          <Skeleton className="h-20 w-20 rounded-full mx-auto mb-4" />
          <Skeleton className="h-7 w-56 mx-auto mb-2" />
          <Skeleton className="h-4 w-72 mx-auto" />
        </div>
        <div className="bg-card rounded-2xl border border-border p-6 space-y-3">
          <Skeleton className="h-5 w-40 mb-5" />
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)}
        </div>
      </div>
    </div>
  )
}

export function LoadingBookingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(180deg, #FDFAF7, #F0E4CE)' }}>
      <Loader2 className="h-8 w-8 animate-spin text-glaze-primary" />
    </div>
  )
}

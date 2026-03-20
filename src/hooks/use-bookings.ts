'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Booking } from '@/types'

interface UseBookingsOptions {
  date?: string
  clientId?: string
}

export function useBookings(options: UseBookingsOptions = {}) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      if (options.date) params.set('date', options.date)
      if (options.clientId) params.set('clientId', options.clientId)
      const res = await fetch(`/api/bookings?${params.toString()}`)
      if (!res.ok) throw new Error('Failed to fetch bookings')
      const json = await res.json()
      setBookings(json.data ?? [])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [options.date, options.clientId])

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  return { bookings, loading, error, refetch: fetchBookings }
}

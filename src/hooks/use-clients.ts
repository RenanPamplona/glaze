'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import type { Client, CreateClientInput, UpdateClientInput } from '@/types'

interface UseClientsOptions {
  status?: string
  search?: string
}

export function useClients(options: UseClientsOptions = {}) {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // Store options in a ref so fetchClients can always read the latest
  const optionsRef = useRef(options)
  useEffect(() => { optionsRef.current = options }, [options])

  const fetchClients = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      if (optionsRef.current.status) params.set('status', optionsRef.current.status)
      if (optionsRef.current.search) params.set('search', optionsRef.current.search)
      const res = await fetch(`/api/clients?${params.toString()}`)
      if (!res.ok) throw new Error('Failed to fetch clients')
      const json = await res.json()
      setClients(json.data ?? [])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [])

  // Re-fetch when options change
  useEffect(() => {
    fetchClients()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.status, options.search, fetchClients])

  const createClient = useCallback(async (data: CreateClientInput): Promise<Client | null> => {
    const res = await fetch('/api/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.error ?? 'Failed to create client')
    }
    const json = await res.json()
    await fetchClients()
    return json.data
  }, [fetchClients])

  const updateClient = useCallback(async (id: string, data: UpdateClientInput): Promise<Client | null> => {
    const res = await fetch(`/api/clients/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Failed to update client')
    const json = await res.json()
    setClients(prev => prev.map(c => c.id === id ? json.data : c))
    return json.data
  }, [])

  const deleteClient = useCallback(async (id: string): Promise<void> => {
    const res = await fetch(`/api/clients/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete client')
    setClients(prev => prev.filter(c => c.id !== id))
  }, [])

  return {
    clients,
    loading,
    error,
    createClient,
    updateClient,
    deleteClient,
    refetch: fetchClients,
  }
}

export function useClient(id: string) {
  const [client, setClient] = useState<Client | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchClient = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/clients/${id}`)
      if (!res.ok) throw new Error('Client not found')
      const json = await res.json()
      setClient(json.data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchClient()
  }, [fetchClient])

  const updateClient = useCallback(async (data: UpdateClientInput): Promise<Client | null> => {
    const res = await fetch(`/api/clients/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Failed to update client')
    const json = await res.json()
    setClient(json.data)
    return json.data
  }, [id])

  return { client, loading, error, refetch: fetchClient, updateClient }
}

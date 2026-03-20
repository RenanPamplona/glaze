'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Product, CreateProductInput } from '@/types'

export function useProducts(clientId: string) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = useCallback(async () => {
    if (!clientId) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/clients/${clientId}/products`)
      if (!res.ok) throw new Error('Failed to fetch products')
      const json = await res.json()
      setProducts(json.data ?? [])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [clientId])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const addProduct = useCallback(async (data: CreateProductInput): Promise<Product> => {
    const res = await fetch(`/api/clients/${clientId}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Failed to add product')
    const json = await res.json()
    setProducts(prev => [...prev, json.data])
    return json.data
  }, [clientId])

  const updateProduct = useCallback(async (productId: string, data: Partial<CreateProductInput>): Promise<Product> => {
    const res = await fetch(`/api/clients/${clientId}/products/${productId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Failed to update product')
    const json = await res.json()
    setProducts(prev => prev.map(p => p.id === productId ? json.data : p))
    return json.data
  }, [clientId])

  const deleteProduct = useCallback(async (productId: string): Promise<void> => {
    const res = await fetch(`/api/clients/${clientId}/products/${productId}`, {
      method: 'DELETE',
    })
    if (!res.ok) throw new Error('Failed to delete product')
    setProducts(prev => prev.filter(p => p.id !== productId))
  }, [clientId])

  const reorderProducts = useCallback(async (orderedIds: string[]): Promise<void> => {
    // Optimistic update
    const reordered = orderedIds
      .map((id, i) => {
        const p = products.find(p => p.id === id)
        return p ? { ...p, order: i } : null
      })
      .filter(Boolean) as Product[]
    setProducts(reordered)

    try {
      const res = await fetch(`/api/clients/${clientId}/products/reorder`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds }),
      })
      if (!res.ok) throw new Error('Failed to reorder')
    } catch {
      // Revert on error
      fetchProducts()
      throw new Error('Failed to reorder products')
    }
  }, [clientId, products, fetchProducts])

  const copyToEvent = useCallback(async (): Promise<void> => {
    const res = await fetch(`/api/clients/${clientId}/products/copy-to-event`, {
      method: 'POST',
    })
    if (!res.ok) throw new Error('Failed to copy products')
    await fetchProducts()
  }, [clientId, fetchProducts])

  return {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    reorderProducts,
    copyToEvent,
    refetch: fetchProducts,
  }
}

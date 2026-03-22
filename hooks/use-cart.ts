import useSWR from 'swr'
import { useEffect, useState, useCallback } from 'react'

const STORAGE_KEY = 'cart_items'
const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function useCart() {
  const { data, error, isLoading, mutate } = useSWR<{ items: any[] }>('/api/cart/items', fetcher)
  const [savedItems, setSavedItems] = useState<any[] | null>(null)

  // Save to localStorage whenever server cart changes (signed-in users)
  useEffect(() => {
    if (data?.items) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data.items))
        setSavedItems(data.items)
      } catch (e) {
        console.error('Failed to save cart to localStorage', e)
      }
    }
  }, [data?.items])

  // Load from localStorage on mount and hydrate savedItems
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const items = JSON.parse(saved)
        setSavedItems(items)
        // Initialize SWR cache with local items without revalidation
        mutate({ items }, false)
      }
    } catch (e) {
      console.error('Failed to parse saved cart:', e)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Helper to update both local saved state and SWR cache
  const updateLocal = useCallback((items: any[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch (e) {
      console.error('Failed to write local cart', e)
    }
    setSavedItems(items)
    // update SWR cache without revalidation
    mutate({ items }, false)
  }, [mutate])

  // Determine effective items: prefer server items only when present and non-empty; otherwise use savedItems
  const effectiveItems = (data && Array.isArray(data.items) && data.items.length > 0) ? data.items : (savedItems || [])

  const totalItems = effectiveItems.reduce((sum: number, item: any) => sum + (item.qty || 0), 0)
  const totalAmount = effectiveItems.reduce((sum: number, item: any) => sum + ((item.food?.price || 0) * (item.qty || 0)), 0)

  return {
    items: effectiveItems,
    isLoading,
    error,
    totalItems,
    totalAmount,
    mutate: mutate, // keep original mutate for advanced use
    updateLocal, // helper to update local cart
  }
}
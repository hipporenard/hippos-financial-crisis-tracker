import { useState, useEffect } from 'react'
import type { Subscription } from '../types/subscription'
import { toMonthlyCost } from '../utils/calculations'

const STORAGE_KEY = 'hfct-subscriptions'

function load(): Subscription[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Subscription[]) : []
  } catch {
    return []
  }
}

export function useSubscriptions() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions))
    } catch {
      // quota exceeded — silently ignore
    }
  }, [subscriptions])

  const sorted = [...subscriptions].sort(
    (a, b) => toMonthlyCost(b.price, b.billingPeriod) - toMonthlyCost(a.price, a.billingPeriod),
  )

  function addSubscription(data: Omit<Subscription, 'id' | 'createdAt'>) {
    const newSub: Subscription = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setSubscriptions(prev => [...prev, newSub])
  }

  function deleteSubscription(id: string) {
    setSubscriptions(prev => prev.filter(s => s.id !== id))
  }

  return { subscriptions: sorted, addSubscription, deleteSubscription }
}

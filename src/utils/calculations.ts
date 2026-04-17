import { differenceInDays, parseISO } from 'date-fns'
import { BILLING_PERIOD_DAYS } from '../constants/billingPeriods'
import type { BillingPeriod, Subscription } from '../types/subscription'

export function toMonthlyCost(price: number, billingPeriod: BillingPeriod): number {
  return (price / BILLING_PERIOD_DAYS[billingPeriod]) * 30.4375
}

export function totalSpent(sub: Subscription): number {
  const days = Math.max(0, differenceInDays(new Date(), parseISO(sub.startDate)))
  return (days / BILLING_PERIOD_DAYS[sub.billingPeriod]) * sub.price
}

export function toPeriodicCost(sub: Subscription, daysPerBucket: number): number {
  const dailyRate = sub.price / BILLING_PERIOD_DAYS[sub.billingPeriod]
  return dailyRate * daysPerBucket
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(value)
}

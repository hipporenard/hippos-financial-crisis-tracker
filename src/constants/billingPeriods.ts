import type { BillingPeriod } from '../types/subscription'

export const BILLING_PERIODS: BillingPeriod[] = ['Weekly', 'Monthly', 'Quarterly', 'Yearly']

export const BILLING_PERIOD_DAYS: Record<BillingPeriod, number> = {
  Weekly:    7,
  Monthly:   30.4375,
  Quarterly: 91.3125,
  Yearly:    365.25,
}

export const BILLING_PERIOD_LABELS: Record<BillingPeriod, string> = {
  Weekly:    'wk',
  Monthly:   'mo',
  Quarterly: 'qtr',
  Yearly:    'yr',
}

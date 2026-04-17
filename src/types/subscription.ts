export type PredefinedCategory =
  | 'Entertainment'
  | 'Music'
  | 'AI Tools'
  | 'Productivity'
  | 'Cloud Storage'
  | 'Fitness'
  | 'News & Media'
  | 'Gaming'
  | 'Utilities'
  | 'Food & Groceries'
  | 'Finance'
  | 'Other'

// Category is any string — predefined or user-created custom category
export type Category = PredefinedCategory | string

export type BillingPeriod = 'Weekly' | 'Monthly' | 'Quarterly' | 'Yearly'

export interface Subscription {
  id: string
  name: string
  category: Category
  billingPeriod: BillingPeriod
  price: number
  startDate: string // "YYYY-MM-DD"
  createdAt: string
}

export type Tab = 'overview' | 'add' | 'chart'

export type TimeView = 'Weekly' | 'Monthly' | 'Yearly'

export interface ChartDataPoint {
  date: string
  [category: string]: number | string
}

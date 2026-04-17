import {
  addDays, addMonths, addYears,
  startOfWeek, startOfMonth, startOfYear,
  differenceInDays, parseISO, format, isBefore, isAfter,
} from 'date-fns'
import type { Subscription, TimeView, ChartDataPoint } from '../types/subscription'
import { CATEGORIES } from '../constants/categories'
import { BILLING_PERIOD_DAYS } from '../constants/billingPeriods'

// Returns predefined categories first (in order), then any custom ones alphabetically
function sortedActiveCategories(subscriptions: Subscription[]): string[] {
  const used = new Set(subscriptions.map(s => s.category))
  const predefined = CATEGORIES.filter(c => used.has(c))
  const custom = [...used].filter(c => !CATEGORIES.includes(c as never)).sort()
  return [...predefined, ...custom]
}

interface Bucket {
  label: string
  start: Date
  end: Date
}

function getBuckets(start: Date, end: Date, view: TimeView): Bucket[] {
  const buckets: Bucket[] = []
  let current = view === 'Weekly'
    ? startOfWeek(start, { weekStartsOn: 1 })
    : view === 'Monthly'
    ? startOfMonth(start)
    : startOfYear(start)

  while (isBefore(current, end)) {
    let next: Date
    let label: string
    if (view === 'Weekly') {
      next = addDays(current, 7)
      label = format(current, 'MMM d')
    } else if (view === 'Monthly') {
      next = addMonths(current, 1)
      label = format(current, 'MMM yy')
    } else {
      next = addYears(current, 1)
      label = format(current, 'yyyy')
    }
    buckets.push({ label, start: current, end: next })
    current = next
  }
  return buckets
}

// Average days per bucket period — used only for cross-period conversions (e.g. yearly sub in monthly view).
// Using averages here ensures the math cancels cleanly: a monthly sub at €26 always shows €26/mo.
const AVG_BUCKET_DAYS: Record<TimeView, number> = {
  Weekly:  7,
  Monthly: 30.4375,
  Yearly:  365.25,
}

function costForBucket(sub: Subscription, bucket: Bucket, view: TimeView): number {
  const subStart = parseISO(sub.startDate)

  // Subscription hasn't started yet for this bucket
  if (isAfter(subStart, bucket.end)) return 0

  const avgBucketDays = AVG_BUCKET_DAYS[view]

  // Full periodic cost per bucket (using average bucket length so same-period conversions are exact)
  const fullBucketCost = sub.price * (avgBucketDays / BILLING_PERIOD_DAYS[sub.billingPeriod])

  // If subscription was already active at the start of this bucket, charge the full amount
  if (!isAfter(subStart, bucket.start)) {
    return fullBucketCost
  }

  // Subscription started mid-bucket — prorate by actual calendar days
  const actualBucketDays = differenceInDays(bucket.end, bucket.start)
  const daysActive = differenceInDays(bucket.end, subStart)
  return fullBucketCost * (Math.max(0, daysActive) / actualBucketDays)
}

export function buildChartData(
  subscriptions: Subscription[],
  view: TimeView,
): { chartData: ChartDataPoint[]; activeCategories: string[] } {
  if (subscriptions.length === 0) return { chartData: [], activeCategories: [] }

  const today = new Date()
  const earliest = subscriptions.reduce<Date>((min, s) => {
    const d = parseISO(s.startDate)
    return isBefore(d, min) ? d : min
  }, today)

  // Extend into the future — subscriptions are treated as ongoing with no end date
  const endDate = view === 'Weekly'
    ? addDays(today, 28)
    : view === 'Monthly'
    ? addMonths(today, 6)
    : addYears(today, 3)

  const buckets = getBuckets(earliest, endDate, view)

  const activeCategories = sortedActiveCategories(subscriptions)

  const chartData: ChartDataPoint[] = buckets.map(bucket => {
    const point: ChartDataPoint = { date: bucket.label }
    for (const cat of activeCategories) {
      const total = subscriptions
        .filter(s => s.category === cat)
        .reduce((sum, sub) => sum + costForBucket(sub, bucket, view), 0)
      point[cat] = parseFloat(total.toFixed(2))
    }
    return point
  })

  return { chartData, activeCategories }
}

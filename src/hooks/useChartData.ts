import { useMemo } from 'react'
import type { Subscription, TimeView } from '../types/subscription'
import { buildChartData } from '../utils/chartTransformers'

export function useChartData(subscriptions: Subscription[], view: TimeView) {
  return useMemo(() => buildChartData(subscriptions, view), [subscriptions, view])
}

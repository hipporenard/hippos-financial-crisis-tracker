import { useState } from 'react'
import { TimeViewToggle } from './TimeViewToggle'
import { BurnChart } from './BurnChart'
import { ChartLegend } from './ChartLegend'
import { useChartData } from '../../hooks/useChartData'
import type { Subscription, TimeView } from '../../types/subscription'
import { toMonthlyCost, formatCurrency } from '../../utils/calculations'

interface Props {
  subscriptions: Subscription[]
  onGoToAdd: () => void
}

export function ChartTab({ subscriptions, onGoToAdd }: Props) {
  const [view, setView] = useState<TimeView>('Monthly')
  const { chartData, activeCategories } = useChartData(subscriptions, view)

  const totalMonthly = subscriptions.reduce(
    (sum, s) => sum + toMonthlyCost(s.price, s.billingPeriod),
    0,
  )

  if (subscriptions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-8 text-center">
        <div className="text-6xl mb-2">📊</div>
        <div className="text-4xl mb-4">💕</div>
        <h2 className="text-xl font-semibold text-[#1A0A10] mb-2">No data yet!</h2>
        <p className="text-[#B5788A] text-sm mb-8 leading-relaxed">
          Add subscriptions to see your spending chart 🌸
        </p>
        <button
          onClick={onGoToAdd}
          className="text-white font-semibold px-6 py-3 rounded-xl transition-opacity active:opacity-70"
          style={{ background: 'linear-gradient(135deg, #E63678 0%, #FF8FAB 100%)' }}
        >
          Add Subscription ✨
        </button>
      </div>
    )
  }

  const viewLabel = view === 'Weekly' ? '/ week' : view === 'Monthly' ? '/ month' : '/ year'
  const viewTotal = view === 'Weekly'
    ? totalMonthly * 12 / 52
    : view === 'Monthly'
    ? totalMonthly
    : totalMonthly * 12

  return (
    <div className="px-4 pt-6 pb-4">
      <h1 className="text-2xl font-bold text-[#1A0A10] mb-1">Burn Chart 📊</h1>
      <p className="text-[#B5788A] text-sm mb-6">Your subscription spending over time 💸</p>

      {/* Summary */}
      <div
        className="rounded-2xl p-4 mb-4"
        style={{ background: 'linear-gradient(135deg, #E63678 0%, #FF8FAB 100%)' }}
      >
        <div className="text-xs text-white/80 uppercase tracking-wider mb-1">
          💕 Total {viewLabel}
        </div>
        <div className="text-3xl font-bold text-white">{formatCurrency(viewTotal)}</div>
        <div className="text-sm text-white/70 mt-1">{subscriptions.length} active subscriptions ✨</div>
      </div>

      {/* Toggle */}
      <div className="mb-4">
        <TimeViewToggle value={view} onChange={setView} />
      </div>

      {/* Chart */}
      <div className="rounded-2xl p-4" style={{ backgroundColor: '#fff', border: '1px solid #FACCDA' }}>
        <BurnChart chartData={chartData} activeCategories={activeCategories} />
        <ChartLegend categories={activeCategories} />
      </div>
    </div>
  )
}

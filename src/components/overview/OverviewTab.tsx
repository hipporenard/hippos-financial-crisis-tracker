import { useState } from 'react'
import { EmptyState } from './EmptyState'
import { SubscriptionRow } from './SubscriptionRow'
import type { Subscription } from '../../types/subscription'
import { toMonthlyCost, formatCurrency } from '../../utils/calculations'

interface Props {
  subscriptions: Subscription[]
  onDelete: (id: string) => void
  onGoToAdd: () => void
}

export function OverviewTab({ subscriptions, onDelete, onGoToAdd }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const totalMonthly = subscriptions.reduce(
    (sum, s) => sum + toMonthlyCost(s.price, s.billingPeriod),
    0,
  )

  if (subscriptions.length === 0) {
    return <EmptyState onAdd={onGoToAdd} />
  }

  return (
    <div className="px-4 pt-6 pb-4">
      {/* Header */}
      <div className="mb-6">
        <div className="text-2xl font-bold text-[#1A0A10] leading-tight">
          Pit boubou's 👧🏻<br />subscription tracker 💕
        </div>
        <p className="text-[#B5788A] text-sm mt-1">
          {subscriptions.length} active · {formatCurrency(totalMonthly)} / mo
        </p>
      </div>

      {/* Monthly summary card */}
      <div
        className="rounded-2xl p-4 mb-6"
        style={{ background: 'linear-gradient(135deg, #E63678 0%, #FF8FAB 100%)' }}
      >
        <div className="text-xs text-white/80 uppercase tracking-wider mb-1">💸 Monthly spend</div>
        <div className="text-3xl font-bold text-white">{formatCurrency(totalMonthly)}</div>
        <div className="text-sm text-white/70 mt-1">{formatCurrency(totalMonthly * 12)} per year ✨</div>
      </div>

      {/* List */}
      <div className="text-xs text-[#B5788A] uppercase tracking-wider mb-3 px-1">
        💳 Ranked by monthly cost
      </div>
      <div className="space-y-2">
        {subscriptions.map((sub) => (
          <SubscriptionRow
            key={sub.id}
            subscription={sub}
            isExpanded={expandedId === sub.id}
            onToggle={() => setExpandedId(expandedId === sub.id ? null : sub.id)}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}

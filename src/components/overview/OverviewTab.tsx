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
        <h1 className="text-2xl font-bold text-white">Subscriptions</h1>
        <p className="text-[#8E8E93] text-sm mt-1">
          {subscriptions.length} active · {formatCurrency(totalMonthly)} / mo
        </p>
      </div>

      {/* Monthly summary card */}
      <div className="bg-[#1C1C1E] rounded-2xl p-4 mb-6">
        <div className="text-xs text-[#8E8E93] uppercase tracking-wider mb-1">Monthly spend</div>
        <div className="text-3xl font-bold text-white">{formatCurrency(totalMonthly)}</div>
        <div className="text-sm text-[#8E8E93] mt-1">{formatCurrency(totalMonthly * 12)} per year</div>
      </div>

      {/* List */}
      <div className="text-xs text-[#8E8E93] uppercase tracking-wider mb-3 px-1">
        Ranked by monthly cost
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

import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { getCategoryColor, getCategoryIcon } from '../../constants/categories'
import { BILLING_PERIOD_LABELS } from '../../constants/billingPeriods'
import { totalSpent, toMonthlyCost, formatCurrency } from '../../utils/calculations'
import type { Subscription } from '../../types/subscription'

interface Props {
  subscription: Subscription
  isExpanded: boolean
  onToggle: () => void
  onDelete: (id: string) => void
}

export function SubscriptionRow({ subscription: sub, isExpanded, onToggle, onDelete }: Props) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const color = getCategoryColor(sub.category)
  const icon = getCategoryIcon(sub.category)
  const monthlyEquiv = toMonthlyCost(sub.price, sub.billingPeriod)
  const spent = totalSpent(sub)

  const priceFormatted = new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(sub.price)

  function handleDelete() {
    if (!confirmDelete) { setConfirmDelete(true); return }
    onDelete(sub.id)
  }

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: `${color}12`, borderColor: `${color}30` }}
    >
      {/* Collapsed row */}
      <button
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-opacity active:opacity-70"
        onClick={onToggle}
      >
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ backgroundColor: `${color}25` }}
        >
          {icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="font-semibold text-[#1A0A10] text-base truncate">{sub.name}</div>
          <div className="text-xs mt-0.5 font-medium" style={{ color }}>
            {sub.category} · {sub.billingPeriod}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="text-right">
            <div className="font-semibold text-[#1A0A10] text-sm">
              {priceFormatted}
              <span className="text-[#B5788A] font-normal text-xs"> / {BILLING_PERIOD_LABELS[sub.billingPeriod]}</span>
            </div>
            <div className="text-xs text-[#B5788A]">
              {formatCurrency(monthlyEquiv)} / mo
            </div>
          </div>
          <svg
            width="16" height="16" viewBox="0 0 16 16" fill="none"
            className="transition-transform duration-200"
            style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
          >
            <path d="M4 6l4 4 4-4" stroke="#C9A0B0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>

      {/* Expanded detail */}
      {isExpanded && (
        <div className="px-4 pb-4" style={{ borderTop: `1px solid ${color}20` }}>
          {/* Total spent highlight */}
          <div
            className="mt-3 mb-4 rounded-xl px-4 py-3 flex items-center justify-between"
            style={{ backgroundColor: `${color}18`, border: `1px solid ${color}25` }}
          >
            <div>
              <div className="text-xs text-[#B5788A] mb-0.5">💸 Total spent since start</div>
              <div className="text-2xl font-bold" style={{ color }}>{formatCurrency(spent)}</div>
            </div>
            <div className="text-3xl">{icon}</div>
          </div>

          {/* Detail rows */}
          <div className="rounded-xl overflow-hidden" style={{ backgroundColor: '#fff', border: '1px solid #FACCDA' }}>
            <DetailRow label="Started" value={format(parseISO(sub.startDate), 'MMM d, yyyy')} />
            <DetailRow label="Billing" value={sub.billingPeriod} />
            <DetailRow label="Price" value={`${priceFormatted} / ${BILLING_PERIOD_LABELS[sub.billingPeriod]}`} />
            <DetailRow label="Monthly equiv." value={formatCurrency(monthlyEquiv) + ' / mo'} />
            <DetailRow label="Annual equiv." value={formatCurrency(monthlyEquiv * 12) + ' / yr'} />
          </div>

          {/* Delete */}
          <button
            onClick={handleDelete}
            className="mt-4 w-full py-3 rounded-xl font-semibold text-sm transition-all active:opacity-70"
            style={{
              backgroundColor: confirmDelete ? '#FF3B30' : '#FF3B3015',
              color: confirmDelete ? '#fff' : '#FF3B30',
            }}
          >
            {confirmDelete ? 'Tap again to confirm 💔' : '🗑 Remove subscription'}
          </button>

          {confirmDelete && (
            <button
              onClick={() => setConfirmDelete(false)}
              className="mt-2 w-full py-2.5 rounded-xl text-sm text-[#B5788A] transition-opacity active:opacity-70"
              style={{ backgroundColor: '#FEE8F0' }}
            >
              Cancel
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#FACCDA] last:border-0">
      <span className="text-sm text-[#B5788A]">{label}</span>
      <span className="text-sm text-[#1A0A10] font-medium">{value}</span>
    </div>
  )
}

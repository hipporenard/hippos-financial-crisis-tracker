import { BILLING_PERIODS } from '../../constants/billingPeriods'
import type { BillingPeriod } from '../../types/subscription'

interface Props {
  value: BillingPeriod
  onChange: (v: BillingPeriod) => void
}

export function BillingPeriodPicker({ value, onChange }: Props) {
  return (
    <div className="flex gap-1 bg-[#2C2C2E] rounded-xl p-1">
      {BILLING_PERIODS.map(period => (
        <button
          key={period}
          type="button"
          onClick={() => onChange(period)}
          className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
          style={{
            backgroundColor: value === period ? '#0A84FF' : 'transparent',
            color: value === period ? '#fff' : '#8E8E93',
          }}
        >
          {period}
        </button>
      ))}
    </div>
  )
}

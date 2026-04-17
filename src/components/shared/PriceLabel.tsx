import { BILLING_PERIOD_LABELS } from '../../constants/billingPeriods'
import type { BillingPeriod } from '../../types/subscription'

interface Props {
  price: number
  billingPeriod: BillingPeriod
  className?: string
}

export function PriceLabel({ price, billingPeriod, className = '' }: Props) {
  const formatted = new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(price)

  return (
    <span className={className}>
      {formatted}
      <span className="text-[#8E8E93]"> / {BILLING_PERIOD_LABELS[billingPeriod]}</span>
    </span>
  )
}

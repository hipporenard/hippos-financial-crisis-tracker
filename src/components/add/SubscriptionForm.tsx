import { useState } from 'react'
import { format } from 'date-fns'
import { getCategoryColor, getCategoryIcon } from '../../constants/categories'
import { BILLING_PERIOD_LABELS } from '../../constants/billingPeriods'
import { BillingPeriodPicker } from './BillingPeriodPicker'
import { CategorySelect } from './CategorySelect'
import type { BillingPeriod, Category, Subscription } from '../../types/subscription'

interface Props {
  onSubmit: (data: Omit<Subscription, 'id' | 'createdAt'>) => void
  onSuccess: () => void
}

const today = format(new Date(), 'yyyy-MM-dd')

export function SubscriptionForm({ onSubmit, onSuccess }: Props) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState<Category>('Entertainment')
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('Monthly')
  const [price, setPrice] = useState('')
  const [startDate, setStartDate] = useState(today)
  const [error, setError] = useState('')

  const color = getCategoryColor(category)
  const icon = getCategoryIcon(category)
  const priceNum = parseFloat(price)
  const previewPrice = !isNaN(priceNum) && priceNum > 0
    ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(priceNum)
    : '—'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) { setError('Please enter a subscription name. 🌸'); return }
    if (!category.trim()) { setError('Please enter a custom category name. 💕'); return }
    if (!price || isNaN(priceNum) || priceNum <= 0) { setError('Please enter a valid price. 💸'); return }
    if (!startDate) { setError('Please select a start date. 📅'); return }
    setError('')
    onSubmit({ name: name.trim(), category, billingPeriod, price: priceNum, startDate })
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="px-4 pt-6 pb-4">
      <h1 className="text-2xl font-bold text-[#1A0A10] mb-1">Add Subscription ✨</h1>
      <p className="text-[#B5788A] text-sm mb-6">Track a new subscription 💕</p>

      {/* Live preview card */}
      <div
        className="rounded-2xl p-4 mb-6 flex items-center gap-3 transition-all duration-200"
        style={{ backgroundColor: `${color}18`, border: `1.5px solid ${color}35` }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ backgroundColor: `${color}28` }}
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-[#1A0A10] text-base truncate">
            {name || 'Subscription name'}
          </div>
          <div className="text-sm mt-0.5 font-medium" style={{ color }}>
            {category || 'Category'} · {previewPrice} / {BILLING_PERIOD_LABELS[billingPeriod]}
          </div>
        </div>
      </div>

      {/* Name */}
      <div className="mb-4">
        <label className="text-xs text-[#B5788A] uppercase tracking-wider block mb-2 px-1">Name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="e.g. Netflix, Spotify..."
          className="w-full text-[#1A0A10] placeholder-[#C9A0B0] rounded-xl px-4 py-3 text-base outline-none transition-all"
          style={{ backgroundColor: '#fff', border: '1px solid #FACCDA' }}
        />
      </div>

      {/* Category */}
      <div className="mb-4">
        <label className="text-xs text-[#B5788A] uppercase tracking-wider block mb-2 px-1">Category</label>
        <CategorySelect value={category} onChange={setCategory} />
      </div>

      {/* Billing period */}
      <div className="mb-4">
        <label className="text-xs text-[#B5788A] uppercase tracking-wider block mb-2 px-1">Billing Period</label>
        <BillingPeriodPicker value={billingPeriod} onChange={setBillingPeriod} />
      </div>

      {/* Price + Start date */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="text-xs text-[#B5788A] uppercase tracking-wider block mb-2 px-1">Price (€)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B5788A] text-base">€</span>
            <input
              type="number"
              value={price}
              onChange={e => setPrice(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              className="w-full text-[#1A0A10] placeholder-[#C9A0B0] rounded-xl pl-8 pr-4 py-3 text-base outline-none transition-all"
              style={{ backgroundColor: '#fff', border: '1px solid #FACCDA' }}
            />
          </div>
        </div>
        <div>
          <label className="text-xs text-[#B5788A] uppercase tracking-wider block mb-2 px-1">Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="w-full text-[#1A0A10] rounded-xl px-4 py-3 text-base outline-none transition-all"
            style={{ backgroundColor: '#fff', border: '1px solid #FACCDA' }}
          />
        </div>
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl text-sm" style={{ backgroundColor: '#FF3B3015', color: '#FF3B30' }}>
          {error}
        </div>
      )}

      <button
        type="submit"
        className="w-full text-white font-semibold py-3.5 rounded-xl text-base transition-opacity active:opacity-70"
        style={{ background: 'linear-gradient(135deg, #E63678 0%, #FF8FAB 100%)' }}
      >
        Add Subscription 💕
      </button>
    </form>
  )
}

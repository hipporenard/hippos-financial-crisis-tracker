interface Props {
  onAdd: () => void
}

export function EmptyState({ onAdd }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-8 text-center">
      <div className="text-6xl mb-4">💸</div>
      <h2 className="text-xl font-semibold text-white mb-2">No subscriptions yet</h2>
      <p className="text-[#8E8E93] text-sm mb-8 leading-relaxed">
        Add your first subscription to start tracking your spending.
      </p>
      <button
        onClick={onAdd}
        className="bg-[#0A84FF] text-white font-semibold px-6 py-3 rounded-xl transition-opacity active:opacity-70"
      >
        Add Subscription
      </button>
    </div>
  )
}

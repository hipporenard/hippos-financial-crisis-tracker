interface Props {
  onAdd: () => void
}

export function EmptyState({ onAdd }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-8 text-center">
      <div className="text-6xl mb-2">👧🏻</div>
      <div className="text-4xl mb-4">💕</div>
      <h2 className="text-xl font-semibold text-[#1A0A10] mb-2">
        No subscriptions yet!
      </h2>
      <p className="text-[#B5788A] text-sm mb-8 leading-relaxed">
        Add your first subscription to start tracking your spending, boubou 🌸
      </p>
      <button
        onClick={onAdd}
        className="text-white font-semibold px-6 py-3 rounded-xl transition-opacity active:opacity-70"
        style={{ background: 'linear-gradient(135deg, #E63678 0%, #FF8FAB 100%)' }}
      >
        Add Subscription ✨
      </button>
    </div>
  )
}

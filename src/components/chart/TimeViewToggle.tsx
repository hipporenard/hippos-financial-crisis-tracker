import type { TimeView } from '../../types/subscription'

const views: TimeView[] = ['Weekly', 'Monthly', 'Yearly']

interface Props {
  value: TimeView
  onChange: (v: TimeView) => void
}

export function TimeViewToggle({ value, onChange }: Props) {
  return (
    <div className="flex gap-1 bg-[#2C2C2E] rounded-xl p-1">
      {views.map(v => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          className="flex-1 py-1.5 rounded-lg text-sm font-medium transition-all"
          style={{
            backgroundColor: value === v ? '#1C1C1E' : 'transparent',
            color: value === v ? '#fff' : '#8E8E93',
            boxShadow: value === v ? '0 1px 3px rgba(0,0,0,0.4)' : 'none',
          }}
        >
          {v}
        </button>
      ))}
    </div>
  )
}

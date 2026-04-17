import type { TimeView } from '../../types/subscription'

const views: TimeView[] = ['Weekly', 'Monthly', 'Yearly']

interface Props {
  value: TimeView
  onChange: (v: TimeView) => void
}

export function TimeViewToggle({ value, onChange }: Props) {
  return (
    <div className="flex gap-1 rounded-xl p-1" style={{ backgroundColor: '#FEE8F0' }}>
      {views.map(v => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          className="flex-1 py-1.5 rounded-lg text-sm font-medium transition-all"
          style={{
            backgroundColor: value === v ? '#fff' : 'transparent',
            color: value === v ? '#E63678' : '#B5788A',
            boxShadow: value === v ? '0 1px 3px rgba(230,54,120,0.15)' : 'none',
          }}
        >
          {v}
        </button>
      ))}
    </div>
  )
}

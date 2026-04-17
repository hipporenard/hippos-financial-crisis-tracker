import { useRef, useEffect } from 'react'
import { CATEGORIES, getCategoryColor, getCategoryIcon } from '../../constants/categories'
import type { Category } from '../../types/subscription'

interface Props {
  value: Category
  onChange: (v: Category) => void
}

const isPredefined = (cat: string) => CATEGORIES.includes(cat as never)

export function CategorySelect({ value, onChange }: Props) {
  const isCustom = !isPredefined(value)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isCustom) inputRef.current?.focus()
  }, [isCustom])

  function handleCustomClick() {
    onChange(isPredefined(value) ? '' : value)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {CATEGORIES.map(cat => {
          const selected = value === cat
          const color = getCategoryColor(cat)
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onChange(cat)}
              className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl text-center transition-all active:scale-95"
              style={{
                backgroundColor: selected ? `${color}25` : '#FEE8F0',
                border: `1.5px solid ${selected ? color : 'transparent'}`,
              }}
            >
              <span className="text-xl">{getCategoryIcon(cat)}</span>
              <span className="text-xs font-medium leading-tight" style={{ color: selected ? color : '#B5788A' }}>
                {cat}
              </span>
            </button>
          )
        })}

        {/* Custom tile */}
        <button
          type="button"
          onClick={handleCustomClick}
          className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl text-center transition-all active:scale-95"
          style={{
            backgroundColor: isCustom ? '#E6367825' : '#FEE8F0',
            border: `1.5px solid ${isCustom ? '#E63678' : 'transparent'}`,
          }}
        >
          <span className="text-xl">✏️</span>
          <span className="text-xs font-medium leading-tight" style={{ color: isCustom ? '#E63678' : '#B5788A' }}>
            Custom
          </span>
        </button>
      </div>

      {isCustom && (
        <div className="mt-3 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">
            {value ? getCategoryIcon(value) : '✨'}
          </span>
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder="e.g. Travel, Health, Pets..."
            maxLength={32}
            className="w-full text-[#1A0A10] placeholder-[#C9A0B0] rounded-xl pl-10 pr-4 py-3 text-base outline-none transition-all"
            style={{
              backgroundColor: '#FEF5F8',
              border: `1px solid ${value ? `${getCategoryColor(value)}66` : '#FACCDA'}`,
            }}
          />
        </div>
      )}
    </div>
  )
}

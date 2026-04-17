import React from 'react'
import type { Tab } from '../../types/subscription'

interface Props {
  activeTab: Tab
  onChange: (tab: Tab) => void
}

const tabs: { id: Tab; label: string; icon: (active: boolean) => React.ReactElement }[] = [
  {
    id: 'overview',
    label: 'Subscriptions',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="3" rx="1.5" fill={active ? '#0A84FF' : '#8E8E93'} />
        <rect x="3" y="10.5" width="18" height="3" rx="1.5" fill={active ? '#0A84FF' : '#8E8E93'} />
        <rect x="3" y="16" width="12" height="3" rx="1.5" fill={active ? '#0A84FF' : '#8E8E93'} />
      </svg>
    ),
  },
  {
    id: 'add',
    label: 'Add',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" fill={active ? '#0A84FF' : '#8E8E93'} />
        <path d="M12 8v8M8 12h8" stroke="#000" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'chart',
    label: 'Burn Chart',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 17 L7 11 L11 13 L15 7 L19 9"
          stroke={active ? '#0A84FF' : '#8E8E93'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 17 L7 11 L11 13 L15 7 L19 9 L19 17 Z"
          fill={active ? '#0A84FF' : '#8E8E93'}
          fillOpacity="0.2"
        />
      </svg>
    ),
  },
]

export function BottomTabBar({ activeTab, onChange }: Props) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#1C1C1E]/90 backdrop-blur-xl border-t border-[#38383A]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="flex">
        {tabs.map(tab => {
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className="flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-opacity active:opacity-60"
            >
              {tab.icon(active)}
              <span
                className="text-[10px] font-medium tracking-tight"
                style={{ color: active ? '#0A84FF' : '#8E8E93' }}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

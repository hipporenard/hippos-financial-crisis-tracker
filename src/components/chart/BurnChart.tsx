import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts'
import { getCategoryColor } from '../../constants/categories'
import type { ChartDataPoint } from '../../types/subscription'

interface Props {
  chartData: ChartDataPoint[]
  activeCategories: string[]
}

interface TooltipPayloadItem {
  name: string
  value: number
  color: string
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: TooltipPayloadItem[]
  label?: string
}) {
  if (!active || !payload?.length) return null
  const total = payload.reduce((sum, p) => sum + (p.value || 0), 0)

  return (
    <div className="bg-[#2C2C2E] rounded-xl p-3 shadow-xl min-w-[160px]">
      <div className="text-xs text-[#8E8E93] mb-2">{label}</div>
      {[...payload].reverse().map(p => p.value > 0 && (
        <div key={p.name} className="flex items-center justify-between gap-3 text-xs mb-1">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-[#8E8E93]">{p.name}</span>
          </div>
          <span className="text-white font-medium">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(p.value)}
          </span>
        </div>
      ))}
      <div className="border-t border-[#38383A] mt-2 pt-2 flex justify-between text-xs">
        <span className="text-[#8E8E93]">Total</span>
        <span className="text-white font-semibold">
          {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(total)}
        </span>
      </div>
    </div>
  )
}

export function BurnChart({ chartData, activeCategories }: Props) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
        <defs>
          {activeCategories.map(cat => {
            const color = getCategoryColor(cat)
            return (
              <linearGradient key={cat} id={`grad-${cat}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.5} />
                <stop offset="95%" stopColor={color} stopOpacity={0.05} />
              </linearGradient>
            )
          })}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#2C2C2E" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fill: '#8E8E93', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fill: '#8E8E93', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `€${v}`}
          width={48}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#38383A', strokeWidth: 1 }} />
        {activeCategories.map(cat => {
          const color = getCategoryColor(cat)
          return (
            <Area
              key={cat}
              type="monotone"
              dataKey={cat}
              stackId="a"
              stroke={color}
              strokeWidth={1.5}
              fill={`url(#grad-${cat})`}
            />
          )
        })}
      </AreaChart>
    </ResponsiveContainer>
  )
}

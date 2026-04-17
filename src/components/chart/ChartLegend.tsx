import { getCategoryColor, getCategoryIcon } from '../../constants/categories'

interface Props {
  categories: string[]
}

export function ChartLegend({ categories }: Props) {
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {categories.map(cat => {
        const color = getCategoryColor(cat)
        const icon = getCategoryIcon(cat)
        return (
          <div
            key={cat}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{ backgroundColor: `${color}22`, color }}
          >
            <span>{icon}</span>
            <span>{cat}</span>
          </div>
        )
      })}
    </div>
  )
}

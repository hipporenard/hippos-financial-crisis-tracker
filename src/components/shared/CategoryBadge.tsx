import { getCategoryColor, getCategoryIcon } from '../../constants/categories'
import type { Category } from '../../types/subscription'

interface Props {
  category: Category
  size?: 'sm' | 'md'
}

export function CategoryBadge({ category, size = 'md' }: Props) {
  const color = getCategoryColor(category)
  const icon = getCategoryIcon(category)
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm'
  const padding = size === 'sm' ? 'px-2 py-0.5' : 'px-2.5 py-1'

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${textSize} ${padding}`}
      style={{ backgroundColor: `${color}22`, color }}
    >
      <span>{icon}</span>
      <span>{category}</span>
    </span>
  )
}

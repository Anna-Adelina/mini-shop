import type { ProductSortField, SortOrder } from '@/entities/product'
import type { SelectOption } from '@/shared/ui'

export const SORT_OPTIONS: SelectOption[] = [
  { value: 'price-asc', label: 'Ціна: від дешевих' },
  { value: 'price-desc', label: 'Ціна: від дорогих' },
  { value: 'rating-desc', label: 'Рейтинг' },
  { value: 'title-asc', label: 'Назва: А-Я' },
]

export function parseSort(value: string): {
  sortBy?: ProductSortField
  order?: SortOrder
} {
  switch (value) {
    case 'price-asc':
      return { sortBy: 'price', order: 'asc' }
    case 'price-desc':
      return { sortBy: 'price', order: 'desc' }
    case 'rating-desc':
      return { sortBy: 'rating', order: 'desc' }
    case 'title-asc':
      return { sortBy: 'title', order: 'asc' }
    default:
      return {}
  }
}
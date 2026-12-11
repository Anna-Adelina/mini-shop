import type { Category } from '../model/types'
import type { CategoryDto } from './categoryDto'

export function mapCategory(dto: CategoryDto): Category {
  return { slug: dto.slug, name: dto.name }
}
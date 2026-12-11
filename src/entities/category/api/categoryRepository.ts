import { http } from '@/shared/api'
import type { Category } from '../model/types'
import type { CategoryDto } from './categoryDto'
import { mapCategory } from './categoryMapper'

export const categoryRepository = {
  async getAll(signal?: AbortSignal): Promise<Category[]> {
    const dtos = await http.get<CategoryDto[]>('/products/categories', undefined, signal)
    return dtos.map(mapCategory)
  },
}
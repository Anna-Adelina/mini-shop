import { http } from '@/shared/api'
import { PRODUCTS_PER_PAGE } from '../model/constants'
import type {
  CreateProductInput,
  Product,
  ProductList,
  ProductListParams,
} from '../model/types'
import type { ProductDto, ProductListDto } from './productDto'
import { mapProduct, mapProductList } from './productMapper'

export const productRepository = {
  async getList(
    params: ProductListParams = {},
    signal?: AbortSignal,
  ): Promise<ProductList> {
    const { q, category, sortBy, order, page = 1, limit = PRODUCTS_PER_PAGE } = params

    const path = q
      ? '/products/search'
      : category
        ? `/products/category/${encodeURIComponent(category)}`
        : '/products'

    const dto = await http.get<ProductListDto>(
      path,
      { q, sortBy, order: sortBy ? order : undefined, limit, skip: (page - 1) * limit },
      signal,
    )
    return mapProductList(dto)
  },

  async getById(id: number, signal?: AbortSignal): Promise<Product> {
    const dto = await http.get<ProductDto>(`/products/${id}`, undefined, signal)
    return mapProduct(dto)
  },

  async create(input: CreateProductInput): Promise<Product> {
    const created = await http.post<{ id: number }>('/products/add', input)
    return {
      ...input,
      id: created.id,
      discountPercentage: 0,
      rating: 0,
      stock: 0,
      thumbnail: '',
      images: [],
      reviews: [],
    }
  },
}
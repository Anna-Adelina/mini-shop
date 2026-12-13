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
import {
  getCreatedProducts,
  mapCreatedProduct,
  nextCreatedProductId,
  saveCreatedProduct,
} from './productStorage'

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
    const result = mapProductList(dto)
    const normalizedQuery = q?.trim().toLocaleLowerCase()
    const createdProducts = getCreatedProducts().filter((product) => {
      if (category && product.category !== category) return false
      if (
        normalizedQuery &&
        !`${product.title} ${product.description} ${product.category}`
          .toLocaleLowerCase()
          .includes(normalizedQuery)
      ) {
        return false
      }
      return true
    })

    // Keep newly created demo products visible on the first catalog page.
    if (page !== 1 || createdProducts.length === 0) return result
    const existingIds = new Set(result.items.map(({ id }) => id))
    const newItems = createdProducts.filter(({ id }) => !existingIds.has(id))
    const items = [...newItems, ...result.items].slice(0, limit)
    if (sortBy) {
      const direction = order === 'desc' ? -1 : 1
      items.sort((left, right) => {
        const a = left[sortBy]
        const b = right[sortBy]
        return (typeof a === 'string' ? a.localeCompare(String(b)) : a - Number(b)) * direction
      })
    }
    return {
      items,
      total: result.total + newItems.length,
    }
  },

  async getById(id: number, signal?: AbortSignal): Promise<Product> {
    const created = getCreatedProducts().find((product) => product.id === id)
    if (created) return created
    const dto = await http.get<ProductDto>(`/products/${id}`, undefined, signal)
    return mapProduct(dto)
  },

  async create(input: CreateProductInput): Promise<Product> {
    // DummyJSON acknowledges this endpoint but does not persist the new item.
    // Keep a local copy with a unique ID so it remains available in this app.
    await http.post<{ id: number }>('/products/add', input)
    const product = mapCreatedProduct(nextCreatedProductId(), input)
    saveCreatedProduct(product)
    return product
  },
}

import type { CreateProductInput, Product } from '../model/types'

const STORAGE_KEY = 'mini-shop:created-products'

export function getCreatedProducts(): Product[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(value)) return []
    return value.filter(
      (product): product is Product =>
        typeof product === 'object' &&
        product !== null &&
        typeof product.id === 'number' &&
        typeof product.title === 'string' &&
        typeof product.price === 'number',
    )
  } catch {
    return []
  }
}

export function saveCreatedProduct(product: Product): void {
  const products = getCreatedProducts().filter(({ id }) => id !== product.id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify([product, ...products]))
}

export function mapCreatedProduct(id: number, input: CreateProductInput): Product {
  return {
    ...input,
    id,
    discountPercentage: 0,
    rating: 0,
    stock: 0,
    thumbnail: '',
    images: [],
    reviews: [],
  }
}

export function nextCreatedProductId(): number {
  const usedIds = new Set(getCreatedProducts().map(({ id }) => id))
  let id = Date.now()
  while (usedIds.has(id)) id += 1
  return id
}

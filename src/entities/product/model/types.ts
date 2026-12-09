export interface Review {
  rating: number
  comment: string
  date: string
  reviewerName: string
}

export interface Product {
  id: number
  title: string
  description: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand?: string
  category: string
  thumbnail: string
  images: string[]
  reviews: Review[]
}

export interface ProductList {
  items: Product[]
  total: number
}

export type ProductSortField = 'title' | 'price' | 'rating'
export type SortOrder = 'asc' | 'desc'

export interface ProductListParams {
  q?: string
  category?: string
  sortBy?: ProductSortField
  order?: SortOrder
  page?: number
  limit?: number
}

export interface CreateProductInput {
  title: string
  price: number
  description: string
  category: string
}
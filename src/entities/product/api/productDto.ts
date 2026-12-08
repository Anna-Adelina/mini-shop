export interface ReviewDto {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

export interface ProductDto {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand?: string
  thumbnail: string
  images: string[]
  reviews?: ReviewDto[]
}

export interface ProductListDto {
  products: ProductDto[]
  total: number
  skip: number
  limit: number
}
import type { Product, ProductList, Review } from '../model/types'
import type { ProductDto, ProductListDto, ReviewDto } from './productDto'

function mapReview(dto: ReviewDto): Review {
  return {
    rating: dto.rating,
    comment: dto.comment,
    date: dto.date,
    reviewerName: dto.reviewerName,
  }
}

export function mapProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    price: dto.price,
    discountPercentage: dto.discountPercentage,
    rating: dto.rating,
    stock: dto.stock,
    brand: dto.brand,
    category: dto.category,
    thumbnail: dto.thumbnail,
    images: dto.images,
    reviews: (dto.reviews ?? []).map(mapReview),
  }
}

export function mapProductList(dto: ProductListDto): ProductList {
  return {
    items: dto.products.map(mapProduct),
    total: dto.total,
  }
}
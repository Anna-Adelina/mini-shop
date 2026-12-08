import { http } from '@/shared/api'

export interface OrderProduct {
  id: number
  quantity: number
}

export interface CreateOrderPayload {
  userId: number
  products: OrderProduct[]
}

export interface OrderResponse extends CreateOrderPayload {
  id: number
  total: number
  discountedTotal: number
  totalProducts: number
  totalQuantity: number
}

export const cartRepository = {
  createOrder: (payload: CreateOrderPayload) =>
    http.post<OrderResponse>('/carts/add', payload),
}

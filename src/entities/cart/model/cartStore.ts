import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { CartItem } from './types'

export const useCartStore = defineStore(
  'cart',
  () => {
    const items = ref<CartItem[]>([])
    const totalCount = computed(() =>
      items.value.reduce((count, item) => count + item.quantity, 0),
    )
    const totalPrice = computed(() =>
      items.value.reduce((total, item) => total + item.price * item.quantity, 0),
    )

    function add(item: CartItem) {
      const quantity = Math.max(1, Math.floor(item.quantity) || 1)
      const existingItem = items.value.find(
        (cartItem) => cartItem.productId === item.productId,
      )
      if (existingItem) {
        existingItem.quantity += quantity
        return
      }
      items.value.push({ ...item, quantity })
    }

    function remove(id: number) {
      items.value = items.value.filter((item) => item.productId !== id)
    }

    function setQuantity(id: number, quantity: number) {
      const item = items.value.find((cartItem) => cartItem.productId === id)
      if (item) item.quantity = Math.max(1, Math.floor(quantity) || 1)
    }

    function clear() {
      items.value = []
    }

    return { items, totalCount, totalPrice, add, remove, setQuantity, clear }
  },
  { persist: { key: 'mini-shop:cart' } },
)

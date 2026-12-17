import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Product } from './types'

export const useCreatedProductsStore = defineStore(
  'created-products',
  () => {
    const products = ref<Product[]>([])

    function add(product: Product) {
      products.value = products.value.filter(
        ({ id }) => id !== product.id,
      )
      products.value.unshift(product)
    }

    function findById(id: number) {
      return products.value.find((product) => product.id === id)
    }

    return {
      products,
      add,
      findById,
    }
  },
  {
    persist: {
      key: 'mini-shop:created-products',
    },
  },
)
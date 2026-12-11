import {
  computed,
  onScopeDispose,
  ref,
  toValue,
  watch,
  type MaybeRefOrGetter,
} from 'vue'
import { productRepository } from '../api/productRepository'
import { PRODUCTS_PER_PAGE } from './constants'
import type { Product, ProductListParams } from './types'

export function useProducts(params: MaybeRefOrGetter<ProductListParams>) {
  const products = ref<Product[]>([])
  const total = ref(0)
  const loading = ref(false)
  const error = ref<string | null>(null)
  let controller: AbortController | null = null

  async function load() {
    controller?.abort()
    controller = new AbortController()
    const { signal } = controller

    loading.value = true
    error.value = null
    try {
      const result = await productRepository.getList(toValue(params), signal)
      if (signal.aborted) return
      products.value = result.items
      total.value = result.total
    } catch (e) {
      if (signal.aborted) return
      products.value = []
      total.value = 0
      error.value = e instanceof Error ? e.message : 'Не вдалося завантажити товари'
    } finally {
      if (!signal.aborted) loading.value = false
    }
  }

  const state = computed<'loading' | 'error' | 'empty' | 'success'>(() => {
    if (loading.value) return 'loading'
    if (error.value) return 'error'
    return products.value.length ? 'success' : 'empty'
  })

  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / PRODUCTS_PER_PAGE)))

  watch(() => toValue(params), load, { immediate: true })
  onScopeDispose(() => controller?.abort())

  return { products, total, totalPages, state, error, reload: load }
}
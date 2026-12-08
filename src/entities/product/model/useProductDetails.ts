import {
  computed,
  onScopeDispose,
  ref,
  toValue,
  watch,
  type MaybeRefOrGetter,
} from 'vue'
import { HttpError } from '@/shared/api'
import { productRepository } from '../api/productRepository'
import type { Product } from './types'

export function useProductDetails(id: MaybeRefOrGetter<number>) {
  const product = ref<Product | null>(null)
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
      const result = await productRepository.getById(toValue(id), signal)
      if (!signal.aborted) product.value = result
    } catch (e) {
      if (signal.aborted) return
      product.value = null
      if (!(e instanceof HttpError && e.status === 404)) {
        error.value = e instanceof Error ? e.message : 'Не вдалося завантажити товар'
      }
    } finally {
      if (!signal.aborted) loading.value = false
    }
  }

  const state = computed<'loading' | 'error' | 'empty' | 'success'>(() => {
    if (loading.value) return 'loading'
    if (error.value) return 'error'
    return product.value ? 'success' : 'empty'
  })

  watch(() => toValue(id), load, { immediate: true })
  onScopeDispose(() => controller?.abort())

  return { product, loading, error, state, reload: load }
}
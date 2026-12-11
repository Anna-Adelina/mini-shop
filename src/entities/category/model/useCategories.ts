import { computed, ref } from 'vue'
import { categoryRepository } from '../api/categoryRepository'
import type { Category } from './types'

const categories = ref<Category[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
let loaded = false

async function load(force = false) {
  if (loading.value || (loaded && !force)) return
  loading.value = true
  error.value = null
  try {
    categories.value = await categoryRepository.getAll()
    loaded = true
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Не вдалося завантажити категорії'
  } finally {
    loading.value = false
  }
}

export function useCategories() {
  void load()

  const state = computed<'loading' | 'error' | 'empty' | 'success'>(() => {
    if (loading.value) return 'loading'
    if (error.value) return 'error'
    return categories.value.length ? 'success' : 'empty'
  })

  return { categories, state, error, reload: () => load(true) }
}
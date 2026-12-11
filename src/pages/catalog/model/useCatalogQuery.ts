import { computed } from 'vue'
import { useRoute, useRouter, type LocationQueryValue } from 'vue-router'
import type { ProductListParams } from '@/entities/product'
import { parseSort } from '@/features/sort-products'

type QueryPatch = Partial<Record<'q' | 'category' | 'sort' | 'page', string | number>>

function first(value: LocationQueryValue | LocationQueryValue[] | undefined): string {
  const single = Array.isArray(value) ? value[0] : value
  return single ?? ''
}

export function useCatalogQuery() {
  const route = useRoute()
  const router = useRouter()

  const currentQ = computed(() => first(route.query.q))
  const currentCategory = computed(() => first(route.query.category))
  const currentSort = computed(() => first(route.query.sort))
  const currentPage = computed(() => {
    const n = Number(first(route.query.page))
    return Number.isInteger(n) && n > 0 ? n : 1
  })

  function update(patch: QueryPatch, mode: 'push' | 'replace' = 'push') {
    const next = {
      q: currentQ.value,
      category: currentCategory.value,
      sort: currentSort.value,
      page: currentPage.value,
      ...patch,
    }
    const query: Record<string, string> = {}
    if (next.q) query.q = String(next.q)
    if (next.category) query.category = String(next.category)
    if (next.sort) query.sort = String(next.sort)
    if (Number(next.page) > 1) query.page = String(next.page)
    return router[mode]({ query })
  }

  const q = computed({
    get: () => currentQ.value,
    set: (value: string) => {
      void update({ q: value, category: value ? '' : currentCategory.value, page: 1 }, 'replace')
    },
  })

  const category = computed({
    get: () => currentCategory.value,
    set: (value: string) => {
      void update({ category: value, q: value ? '' : currentQ.value, page: 1 })
    },
  })

  const sort = computed({
    get: () => currentSort.value,
    set: (value: string) => {
      void update({ sort: value, page: 1 })
    },
  })

  const page = computed({
    get: () => currentPage.value,
    set: (value: number) => {
      void update({ page: value })
    },
  })

  const listParams = computed<ProductListParams>(() => ({
    q: currentQ.value || undefined,
    category: currentCategory.value || undefined,
    ...parseSort(currentSort.value),
    page: currentPage.value,
  }))

  return { q, category, sort, page, listParams }
}
<script setup lang="ts">
import { useProducts } from '@/entities/product'
import { SearchInput } from '@/features/search-products'
import { SortSelect } from '@/features/sort-products'
import { BasePagination } from '@/shared/ui'
import { ProductList } from '@/widgets/product-list'
import { useCatalogQuery } from '../model/useCatalogQuery'
import { CategoryFilter } from '@/features/filter-by-category'
const { q, category, sort, page, listParams } = useCatalogQuery()
const { products, state, error, totalPages, reload } = useProducts(listParams)
</script>

<template>
  <div class="container py-4">
    <h1 class="h3 mb-3">Каталог</h1>

    <div class="row">
      <div class="col-md-4">
        <SearchInput v-model="q" />
      </div>
      <div class="col-md-4">
        <CategoryFilter v-model="category" />
      </div>
      <div class="col-md-4">
        <SortSelect v-model="sort" />
      </div>
    </div>

    <ProductList
      :products="products"
      :state="state"
      :error-message="error ?? undefined"
      @retry="reload"
    />

    <div class="mt-4">
      <BasePagination v-model="page" :total-pages="totalPages" />
    </div>
  </div>
</template>
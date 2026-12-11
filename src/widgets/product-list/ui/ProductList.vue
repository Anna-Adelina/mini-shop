<script setup lang="ts">
import { ProductCard, type Product } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { ToggleFavoriteButton } from '@/features/toggle-favorite'
import { StateView } from '@/shared/ui'

defineProps<{
  products: Product[]
  state: 'loading' | 'error' | 'empty' | 'success'
  errorMessage?: string
}>()

defineEmits<{
  retry: []
}>()
</script>

<template>
  <StateView
    class="product-list"
    :state="state"
    :error-message="errorMessage ?? undefined"
    empty-message="За вашим запитом нічого не знайдено"
    @retry="$emit('retry')"
  >
    <div class="row g-3">
      <div
        v-for="product in products"
        :key="product.id"
        class="product-list__item col-6 col-md-4 col-lg-3"
      >
        <ProductCard :product="product">
          <template #actions>
            <div class="d-flex justify-content-between align-items-center gap-2">
              <AddToCartButton :product="product" />
              <ToggleFavoriteButton :product-id="product.id" />
            </div>
          </template>
        </ProductCard>
      </div>
    </div>
  </StateView>
</template>
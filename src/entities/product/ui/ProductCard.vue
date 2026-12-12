<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '../model/types'

const props = defineProps<{
  product: Product
}>()

const finalPrice = computed(
  () => props.product.price * (1 - props.product.discountPercentage / 100),
)
const hasDiscount = computed(() => props.product.discountPercentage > 0)

function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`
}
</script>

<template>
  <article class="product-card card h-100">
    <RouterLink :to="{ name: 'product-details', params: { id: product.id } }">
      <img
        class="product-card__image card-img-top"
        :src="product.thumbnail || '/product-placeholder.svg'"
        :alt="product.title"
        loading="lazy"
      >
    </RouterLink>

    <div class="card-body d-flex flex-column">
      <small class="product-card__category text-muted text-capitalize">
        {{ product.category }}
      </small>
      <h3 class="product-card__title h6">
        <RouterLink
          class="text-reset text-decoration-none"
          :to="{ name: 'product-details', params: { id: product.id } }"
        >
          {{ product.title }}
        </RouterLink>
      </h3>
      <div class="product-card__rating small">
        <i class="bi bi-star-fill text-warning"></i>
        {{ product.rating.toFixed(1) }}
      </div>
      <div class="product-card__price mt-auto pt-2">
        <span class="fw-bold">{{ formatPrice(finalPrice) }}</span>
        <s v-if="hasDiscount" class="text-muted ms-2">
          {{ formatPrice(product.price) }}
        </s>
      </div>
    </div>

    <div v-if="$slots.actions" class="product-card__actions card-footer">
      <slot name="actions" />
    </div>
  </article>
</template>

<style scoped lang="scss">
.product-card {
  &__image {
    aspect-ratio: 1;
    object-fit: contain;
  }
}
</style>

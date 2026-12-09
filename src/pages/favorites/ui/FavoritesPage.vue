<script setup lang="ts">
import { ProductCard } from "@/entities/product";
import { ToggleFavoriteButton } from "@/features/toggle-favorite";
import { StateView } from "@/shared/ui";
import { useFavoriteProducts } from "../model/useFavoriteProducts";

const { products, error, state, reload } = useFavoriteProducts();
</script>

<template>
  <main class="favorites-page container py-4">
    <div class="favorites-page__header mb-4">
      <h1 class="h2 mb-1">Обране</h1>
      <p class="text-muted mb-0">Товари, які ви додали до обраного.</p>
    </div>

    <StateView
      :state="state"
      :error-message="error ?? undefined"
      empty-message="У вас поки немає обраних товарів"
      @retry="reload"
    >
      <TransitionGroup name="favorite-list" tag="div" class="row g-4">
        <div
          v-for="product in products"
          :key="product.id"
          class="col-12 col-sm-6 col-lg-4 col-xl-3"
        >
          <ProductCard :product="product">
            <template #actions>
              <ToggleFavoriteButton :product-id="product.id" />
            </template>
          </ProductCard>
        </div>
      </TransitionGroup>
    </StateView>
  </main>
</template>

<style scoped lang="scss">
.favorite-list {
  &-enter-active,
  &-leave-active {
    transition:
      opacity 0.2s ease,
      transform 0.2s ease;
  }

  &-enter-from,
  &-leave-to {
    opacity: 0;
    transform: scale(0.95);
  }

  &-move {
    transition: transform 0.2s ease;
  }
}
</style>

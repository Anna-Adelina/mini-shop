<script setup lang="ts">
import { useCartStore } from '@/entities/cart'
import { useFavoritesStore } from '@/features/toggle-favorite'
import { ThemeToggle } from '@/features/toggle-theme'

const cart = useCartStore()
const favorites = useFavoritesStore()
</script>

<template>
  <header class="app-header border-bottom mb-3">
    <nav
      class="app-header__nav container d-flex flex-wrap align-items-center gap-3 py-2"
      aria-label="Головна навігація"
    >
      <RouterLink class="app-header__brand fw-bold fs-5 text-reset text-decoration-none" to="/">
        Mini Shop
      </RouterLink>

      <RouterLink class="app-header__link text-reset" to="/">Каталог</RouterLink>
      <RouterLink class="app-header__link text-reset" to="/products/new">
        Додати товар
      </RouterLink>

      <div class="ms-auto d-flex align-items-center gap-3">
        <RouterLink
          class="app-header__link text-reset position-relative"
          to="/favorites"
          aria-label="Обране"
        >
          <i class="bi bi-heart fs-5"></i>
          <span
            v-if="favorites.count"
            class="app-header__badge badge rounded-pill text-bg-primary"
          >
            {{ favorites.count }}
          </span>
        </RouterLink>

        <RouterLink
          class="app-header__link text-reset position-relative"
          to="/cart"
          aria-label="Кошик"
        >
          <i class="bi bi-cart fs-5"></i>
          <span
            v-if="cart.totalCount"
            class="app-header__badge badge rounded-pill text-bg-primary"
          >
            {{ cart.totalCount }}
          </span>
        </RouterLink>

        <ThemeToggle />
      </div>
    </nav>
  </header>
</template>

<style scoped lang="scss">
.app-header {
  &__badge {
    position: absolute;
    top: -0.5rem;
    right: -0.75rem;
    font-size: 0.65rem;
  }
}
</style>

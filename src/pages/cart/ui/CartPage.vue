<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { CartItemRow, useCartStore } from '@/entities/cart'
import { BaseButton, StateView } from '@/shared/ui'

const cart = useCartStore()
const { items, totalCount, totalPrice } = storeToRefs(cart)
</script>

<template>
  <main class="container py-4">
    <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
      <h1 class="mb-0">Кошик</h1>
      <BaseButton
        v-if="items.length"
        variant="danger"
        type="button"
        @click="cart.clear"
      >
        Очистити кошик
      </BaseButton>
    </div>

    <StateView
      :state="items.length ? 'success' : 'empty'"
      empty-message="Ваш кошик порожній."
    >
      <template #empty>
        <p class="lead">Ваш кошик порожній.</p>
        <RouterLink class="btn btn-primary" to="/">Перейти до каталогу</RouterLink>
      </template>

      <CartItemRow
        v-for="item in items"
        :key="item.productId"
        :item="item"
        @update:quantity="cart.setQuantity(item.productId, $event)"
        @remove="cart.remove(item.productId)"
      />
    </StateView>

    <section class="card mt-4" aria-label="Підсумок замовлення">
      <div class="card-body d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p class="mb-1">Товарів: {{ totalCount }}</p>
          <p class="h5 mb-0">Разом: {{ totalPrice.toFixed(2) }} $</p>
        </div>

        <RouterLink
          v-if="items.length"
          class="btn btn-primary"
          to="/checkout"
        >
          Оформити замовлення
        </RouterLink>
        <BaseButton v-else type="button" disabled>
          Оформити замовлення
        </BaseButton>
      </div>
    </section>
  </main>
</template>

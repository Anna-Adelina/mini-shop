<script setup lang="ts">
import type { CartItem } from '../model/types'

defineProps<{ item: CartItem }>()
const emit = defineEmits<{
  'update:quantity': [quantity: number]
  remove: []
}>()
</script>

<template>
  <article class="card mb-3">
    <div class="card-body d-flex flex-wrap align-items-center gap-3">
      <img
        :src="item.thumbnail || '/product-placeholder.svg'"
        :alt="item.title"
        width="80"
        height="80"
        class="rounded object-fit-contain"
      />
      <div class="flex-grow-1">
        <h2 class="h6 mb-1">
          {{ item.title }}
        </h2>
        <p class="mb-0">
          {{ item.price.toFixed(2) }} $ за одиницю
        </p>
      </div>
      <label class="d-flex align-items-center gap-2">
        <span>Кількість</span>
        <input
          class="form-control"
          type="number"
          min="1"
          :value="item.quantity"
          aria-label="Кількість товару"
          style="width: 90px"
          @change="emit('update:quantity', Math.max(1, Number(($event.target as HTMLInputElement).value) || 1))"
        />
      </label>
      <strong>{{ (item.price * item.quantity).toFixed(2) }} $</strong>
      <slot />
      <button
        class="btn btn-outline-danger"
        type="button"
        aria-label="Видалити товар"
        @click="emit('remove')"
      >
        Видалити
      </button>
    </div>
  </article>
</template>

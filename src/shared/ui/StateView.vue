<script setup lang="ts">
import BaseButton from './BaseButton.vue'

withDefaults(
  defineProps<{
    state: 'loading' | 'error' | 'empty' | 'success'
    errorMessage?: string
    emptyMessage?: string
  }>(),
  {
    errorMessage: 'Щось пішло не так',
    emptyMessage: 'Нічого не знайдено',
  },
)

defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="state-view">
    <div
      v-if="state === 'loading'"
      class="state-view__loading text-center py-5"
      role="status"
    >
      <div class="spinner-border" aria-hidden="true"></div>
      <p class="mt-2 mb-0">Завантаження...</p>
    </div>

    <div v-else-if="state === 'error'" class="state-view__error alert alert-danger" role="alert">
      <p class="mb-2">{{ errorMessage }}</p>
      <BaseButton variant="outline-primary" @click="$emit('retry')">
        Спробувати ще раз
      </BaseButton>
    </div>

    <div v-else-if="state === 'empty'" class="state-view__empty text-center text-muted py-5">
      <slot name="empty">
        {{ emptyMessage }}
      </slot>
    </div>

    <slot v-else />
  </div>
</template>
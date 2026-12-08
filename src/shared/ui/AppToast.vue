<script setup lang="ts">
import { useToast } from './useToast'

const { toasts, remove } = useToast()
</script>

<template>
  <div
    class="app-toast toast-container position-fixed bottom-0 end-0 p-3"
    aria-live="polite"
  >
    <TransitionGroup name="app-toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="app-toast__item toast show align-items-center border-0"
        :class="`text-bg-${toast.variant}`"
        role="status"
      >
        <div class="d-flex">
          <div class="toast-body">{{ toast.text }}</div>
          <button
            type="button"
            class="btn-close btn-close-white me-2 m-auto"
            aria-label="Закрити"
            @click="remove(toast.id)"
          ></button>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped lang="scss">
.app-toast-enter-active,
.app-toast-leave-active {
  transition: all 0.3s ease;
}

.app-toast-enter-from,
.app-toast-leave-to {
  opacity: 0;
  transform: translateX(2rem);
}
</style>
<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'danger' | 'outline-primary'
    type?: 'button' | 'submit'
    loading?: boolean
    disabled?: boolean
  }>(),
  { variant: 'primary', type: 'button', loading: false, disabled: false },
)
</script>

<template>
  <button
    class="base-button btn"
    :class="`btn-${variant}`"
    :type="type"
    :disabled="disabled || loading"
  >
    <span
      v-if="loading"
      class="base-button__spinner spinner-border spinner-border-sm"
      aria-hidden="true"
    ></span>
    <slot />
  </button>
</template>

<style scoped lang="scss">
.base-button {
  &__spinner {
    margin-right: 0.5rem;
  }
}
</style>
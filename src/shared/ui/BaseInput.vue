<script setup lang="ts">
import { useId } from 'vue'

defineProps<{
  label: string
  type?: 'text' | 'email' | 'tel' | 'number' | 'password'
  placeholder?: string
  error?: string
}>()

const model = defineModel<string>({ required: true })
const id = useId()
</script>

<template>
  <div class="base-input mb-3">
    <label class="form-label base-input__label" :for="id">{{ label }}</label>
    <input
      :id="id"
      v-model="model"
      class="form-control base-input__field"
      :class="{ 'is-invalid': error }"
      :type="type ?? 'text'"
      :placeholder="placeholder"
      :aria-invalid="!!error"
      :aria-describedby="error ? `${id}-error` : undefined"
    >
    <div v-if="error" :id="`${id}-error`" class="invalid-feedback base-input__error">
      {{ error }}
    </div>
  </div>
</template>
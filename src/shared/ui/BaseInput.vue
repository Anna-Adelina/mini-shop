<script setup lang="ts">
import { useId } from 'vue'

defineProps<{
  label: string
  type?: 'text' | 'email' | 'tel' | 'number' | 'password'
  placeholder?: string
  error?: string
  min?: string | number
  step?: string | number
}>()

const model = defineModel<string>({ required: true })
const id = useId()

function updateModel(event: Event) {
  model.value = (event.target as HTMLInputElement).value
}
</script>

<template>
  <div class="base-input mb-3">
    <label class="form-label base-input__label" :for="id">{{ label }}</label>
    <input
      :id="id"
      :value="model"
      class="form-control base-input__field"
      :class="{ 'is-invalid': error }"
      :type="type ?? 'text'"
      :placeholder="placeholder"
      :min="min"
      :step="step"
      :aria-invalid="!!error"
      :aria-describedby="error ? `${id}-error` : undefined"
      @input="updateModel"
    >
    <div v-if="error" :id="`${id}-error`" class="invalid-feedback base-input__error">
      {{ error }}
    </div>
  </div>
</template>

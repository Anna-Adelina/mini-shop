<script setup lang="ts">
import { useId } from 'vue'

export interface SelectOption {
  value: string
  label: string
}

defineProps<{
  label: string
  options: SelectOption[]
  placeholder?: string
  error?: string
}>()

const model = defineModel<string>({ required: true })
const id = useId()
</script>

<template>
  <div class="base-select mb-3">
    <label class="form-label base-select__label" :for="id">{{ label }}</label>
    <select
      :id="id"
      v-model="model"
      class="form-select base-select__field"
      :class="{ 'is-invalid': error }"
      :aria-invalid="!!error"
      :aria-describedby="error ? `${id}-error` : undefined"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <div v-if="error" :id="`${id}-error`" class="invalid-feedback base-select__error">
      {{ error }}
    </div>
  </div>
</template>
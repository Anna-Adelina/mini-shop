<script setup lang="ts">
import { ref, watch } from 'vue'
import { useDebouncedRef } from '@/shared/lib'
import { BaseInput } from '@/shared/ui'

const model = defineModel<string>({ required: true })

const text = ref(model.value)
const debounced = useDebouncedRef(text, 400)

watch(debounced, (value) => {
  const trimmed = value.trim()
  if (trimmed !== model.value) model.value = trimmed
})

watch(model, (value) => {
  if (value !== text.value.trim()) text.value = value
})
</script>

<template>
  <BaseInput
    v-model="text"
    class="search-input"
    label="Пошук"
    placeholder="Назва товару"
  />
</template>
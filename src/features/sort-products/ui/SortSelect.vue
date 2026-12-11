<script setup lang="ts">
import { BaseSelect } from '@/shared/ui'
import { SORT_OPTIONS } from '../model/sortOptions'

const model = defineModel<string>({ required: true })
</script>

<template>
  <BaseSelect
    v-model="model"
    label="Сортування"
    placeholder="За замовчуванням"
    :options="SORT_OPTIONS"
  />
</template>
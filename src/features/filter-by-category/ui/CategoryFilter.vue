<script setup lang="ts">
import { computed } from 'vue'
import { useCategories } from '@/entities/category'
import { BaseSelect, type SelectOption } from '@/shared/ui'

const model = defineModel<string>({ required: true })
const { categories, state, reload } = useCategories()

const options = computed<SelectOption[]>(() =>
  categories.value.map((c) => ({ value: c.slug, label: c.name })),
)
</script>

<template>
  <div class="category-filter">
    <BaseSelect
      v-model="model"
      label="Категорія"
      placeholder="Усі категорії"
      :options="options"
    />
    <button
      v-if="state === 'error'"
      class="category-filter__retry btn btn-link btn-sm p-0"
      type="button"
      @click="reload()"
    >
      Не вдалося завантажити категорії. Спробувати ще раз
    </button>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  totalPages: number
}>()

const page = defineModel<number>({ required: true })

const pages = computed(() => {
  const total = props.totalPages
  const start = Math.max(1, Math.min(page.value - 2, total - 4))
  const end = Math.min(total, start + 4)
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})

function go(target: number) {
  if (target >= 1 && target <= props.totalPages && target !== page.value) {
    page.value = target
  }
}
</script>

<template>
  <nav v-if="totalPages > 1" class="base-pagination" aria-label="Сторінки">
    <ul class="pagination justify-content-center mb-0">
      <li class="page-item" :class="{ disabled: page === 1 }">
        <button class="page-link" type="button" aria-label="Попередня" @click="go(page - 1)">
          &laquo;
        </button>
      </li>
      <li
        v-for="p in pages"
        :key="p"
        class="page-item"
        :class="{ active: p === page }"
      >
        <button
          class="page-link"
          type="button"
          :aria-current="p === page ? 'page' : undefined"
          @click="go(p)"
        >
          {{ p }}
        </button>
      </li>
      <li class="page-item" :class="{ disabled: page === totalPages }">
        <button class="page-link" type="button" aria-label="Наступна" @click="go(page + 1)">
          &raquo;
        </button>
      </li>
    </ul>
  </nav>
</template>
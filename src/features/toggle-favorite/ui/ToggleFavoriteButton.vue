<script setup lang="ts">
import { computed } from "vue";
import { useFavoritesStore } from "@/features/toggle-favorite";

interface Props {
  productId: number;
}

const props = defineProps<Props>();

const favoritesStore = useFavoritesStore();

const isFavorite = computed(() => favoritesStore.isFavorite(props.productId));

function handleToggle() {
  favoritesStore.toggle(props.productId);
}
</script>

<template>
  <button
    type="button"
    class="btn btn-outline-danger d-inline-flex align-items-center justify-content-center"
    :aria-label="isFavorite ? 'Remove from favorites' : 'Add to favorites'"
    :title="isFavorite ? 'Remove from favorites' : 'Add to favorites'"
    @click="handleToggle"
  >
    <i
      class="bi"
      :class="isFavorite ? 'bi-heart-fill' : 'bi-heart'"
      aria-hidden="true"
    />
  </button>
</template>

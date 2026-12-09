<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    rating: number;
    max?: number;
  }>(),
  {
    max: 5,
  },
);

const roundedRating = computed(() => Math.round(props.rating));
</script>

<template>
  <div
    class="rating-stars d-inline-flex gap-1"
    :aria-label="`${rating} out of ${max} stars`"
  >
    <i
      v-for="star in max"
      :key="star"
      class="bi"
      :class="
        star <= roundedRating
          ? 'bi-star-fill text-warning'
          : 'bi-star text-muted'
      "
      aria-hidden="true"
    />
  </div>
</template>

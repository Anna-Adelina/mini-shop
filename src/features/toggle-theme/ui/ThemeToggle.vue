<script setup lang="ts">
import { computed } from "vue";
import { useThemeStore } from "@/features/toggle-theme";

const themeStore = useThemeStore();

const label = computed(() =>
  themeStore.isDark ? "Switch to light theme" : "Switch to dark theme",
);
</script>

<template>
  <button
    type="button"
    class="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center"
    :aria-label="label"
    :title="label"
    @click="themeStore.toggle"
  >
    <i
      class="bi"
      :class="themeStore.isDark ? 'bi-sun-fill' : 'bi-moon-fill'"
      aria-hidden="true"
    />
  </button>
</template>

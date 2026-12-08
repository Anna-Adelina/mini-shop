import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";

export type Theme = "light" | "dark";

export const useThemeStore = defineStore(
  "theme",
  () => {
    const theme = ref<Theme>("light");

    const isDark = computed(() => theme.value === "dark");

    function toggle() {
      theme.value = isDark.value ? "light" : "dark";
    }

    watch(
      theme,
      (value) => {
        document.documentElement.setAttribute("data-bs-theme", value);
      },
      { immediate: true },
    );

    return {
      theme,
      isDark,
      toggle,
    };
  },
  {
    persist: {
      key: "mini-shop:theme",
    },
  },
);

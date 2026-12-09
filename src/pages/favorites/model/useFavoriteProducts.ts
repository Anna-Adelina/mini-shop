import { computed, onScopeDispose, ref, watch } from "vue";
import { productRepository, type Product } from "@/entities/product";
import { useFavoritesStore } from "@/features/toggle-favorite";

export function useFavoriteProducts() {
  const favoritesStore = useFavoritesStore();

  const products = ref<Product[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  let controller: AbortController | null = null;

  async function load() {
    controller?.abort();
    controller = new AbortController();

    const { signal } = controller;
    const ids = [...favoritesStore.ids];

    if (ids.length === 0) {
      products.value = [];
      error.value = null;
      loading.value = false;
      return;
    }

    const showLoading = products.value.length === 0;

    if (showLoading) {
      loading.value = true;
    }

    error.value = null;

    try {
      const result = await Promise.all(
        ids.map((id) => productRepository.getById(id, signal)),
      );

      if (!signal.aborted) {
        products.value = result;
      }
    } catch (e) {
      if (signal.aborted) return;

      error.value =
        e instanceof Error ? e.message : "Не вдалося завантажити обрані товари";
    } finally {
      if (!signal.aborted && showLoading) {
        loading.value = false;
      }
    }
  }

  const visibleProducts = computed(() =>
    products.value.filter((product) => favoritesStore.ids.includes(product.id)),
  );

  const state = computed<"loading" | "error" | "empty" | "success">(() => {
    if (loading.value) return "loading";
    if (error.value) return "error";
    if (favoritesStore.ids.length === 0) return "empty";
    return visibleProducts.value.length > 0 ? "success" : "empty";
  });

  watch(
    () => [...favoritesStore.ids],
    () => {
      void load();
    },
    { immediate: true },
  );

  onScopeDispose(() => controller?.abort());

  return {
    products: visibleProducts,
    loading,
    error,
    state,
    reload: load,
  };
}

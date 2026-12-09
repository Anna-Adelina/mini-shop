<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { BaseButton } from "@/shared/ui";
import { ProductDetailsWidget } from "@/widgets/product-details";

const props = defineProps<{
  id: string;
}>();

const router = useRouter();

const productId = computed(() => Number(props.id));

function goBack() {
  if (window.history.state.back) {
    router.back();
    return;
  }

  void router.push({ name: "catalog" });
}
</script>

<template>
  <main class="product-details-page container py-4">
    <BaseButton variant="secondary" class="mb-4" @click="goBack">
      <i class="bi bi-arrow-left me-2" aria-hidden="true" />
      Back
    </BaseButton>

    <ProductDetailsWidget :product-id="productId" />
  </main>
</template>

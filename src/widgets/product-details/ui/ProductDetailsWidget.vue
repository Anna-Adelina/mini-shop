<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useProductDetails } from "@/entities/product";
import { ToggleFavoriteButton } from "@/features/toggle-favorite";
import { StateView } from "@/shared/ui";
import RatingStars from "./RatingStars.vue";
import { AddToCartButton } from "@/features/add-to-cart";

const props = defineProps<{
  productId: number;
}>();

const { product, error, state, reload } = useProductDetails(
  () => props.productId,
);

const selectedImage = ref("");

watch(
  product,
  (value) => {
    selectedImage.value = value?.images[0] ?? value?.thumbnail ?? (value ? "/product-placeholder.svg" : "");
  },
  { immediate: true },
);

const discountedPrice = computed(() => {
  if (!product.value) return 0;

  return product.value.price * (1 - product.value.discountPercentage / 100);
});

const sortedReviews = computed(() => {
  if (!product.value) return [];

  return [...product.value.reviews].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
});
</script>

<template>
  <StateView
    :state="state"
    :error-message="error ?? undefined"
    empty-message="Товар не знайдено"
    @retry="reload"
  >
    <article v-if="product" class="product-details">
      <div class="row g-4">
        <div class="col-12 col-lg-6">
          <div class="product-details__gallery">
            <img
              v-if="selectedImage"
              :src="selectedImage"
              :alt="product.title"
              class="product-details__main-image img-fluid rounded border mb-3"
            />

            <div
              v-if="product.images.length > 1"
              class="product-details__thumbnails d-flex flex-wrap gap-2"
            >
              <button
                v-for="image in product.images"
                :key="image"
                type="button"
                class="product-details__thumbnail btn p-1 border"
                :class="{ 'border-primary': selectedImage === image }"
                :aria-label="`Show image of ${product.title}`"
                @click="selectedImage = image"
              >
                <img
                  :src="image"
                  :alt="product.title"
                  width="72"
                  height="72"
                  class="object-fit-contain"
                />
              </button>
            </div>
          </div>
        </div>

        <div class="col-12 col-lg-6">
          <div class="product-details__content">
            <p class="text-muted mb-1">{{ product.category }}</p>

            <h1 class="h2 mb-3">{{ product.title }}</h1>

            <p v-if="product.brand" class="mb-2">
              <strong>Brand:</strong> {{ product.brand }}
            </p>

            <div class="d-flex align-items-center gap-2 mb-3">
              <RatingStars :rating="product.rating" />
              <span>{{ product.rating.toFixed(1) }}</span>
            </div>

            <p class="mb-3">{{ product.description }}</p>

            <div class="product-details__price mb-3">
              <template v-if="product.discountPercentage > 0">
                <span class="fs-3 fw-bold text-danger me-2">
                  ${{ discountedPrice.toFixed(2) }}
                </span>

                <span class="text-muted text-decoration-line-through">
                  ${{ product.price.toFixed(2) }}
                </span>

                <span class="badge text-bg-success ms-2">
                  -{{ product.discountPercentage.toFixed(0) }}%
                </span>
              </template>

              <span v-else class="fs-3 fw-bold">
                ${{ product.price.toFixed(2) }}
              </span>
            </div>

            <p
              class="mb-3"
              :class="product.stock > 0 ? 'text-success' : 'text-danger'"
            >
              {{
                product.stock > 0
                  ? `In stock: ${product.stock}`
                  : "Out of stock"
              }}
            </p>

            <div class="product-details__actions d-flex flex-wrap gap-2">
              <ToggleFavoriteButton :product-id="product.id" />
              <AddToCartButton :product="product" />
            </div>
          </div>
        </div>
      </div>

      <section class="product-details__reviews mt-5">
        <h2 class="h4 mb-3">Reviews</h2>

        <p v-if="sortedReviews.length === 0" class="text-muted">
          No reviews yet.
        </p>

        <div v-else class="d-grid gap-3">
          <article
            v-for="review in sortedReviews"
            :key="`${review.reviewerName}-${review.date}`"
            class="card"
          >
            <div class="card-body">
              <div class="d-flex justify-content-between gap-3 mb-2">
                <strong>{{ review.reviewerName }}</strong>

                <time :datetime="review.date" class="text-muted">
                  {{ new Date(review.date).toLocaleDateString() }}
                </time>
              </div>

              <RatingStars :rating="review.rating" />

              <p class="mb-0 mt-2">
                {{ review.comment }}
              </p>
            </div>
          </article>
        </div>
      </section>
    </article>
  </StateView>
</template>

<style scoped lang="scss">
.product-details {
  &__main-image {
    width: 100%;
    max-height: 520px;
    object-fit: contain;
  }

  &__thumbnail {
    width: 82px;
    height: 82px;

    img {
      width: 100%;
      height: 100%;
    }
  }
}
</style>

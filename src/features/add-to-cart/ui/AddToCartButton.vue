<script setup lang="ts">
import { useCartStore, type CartItem } from '@/entities/cart'
import type { Product } from '@/entities/product'
import { BaseButton, useToast } from '@/shared/ui'

const props = defineProps<{
  product: Product
}>()

const cart = useCartStore()
const toast = useToast()

function addToCart() {
  const item: CartItem = {
    productId: props.product.id,
    title: props.product.title,
    price: props.product.price,
    thumbnail: props.product.thumbnail,
    quantity: 1,
  }

  cart.add(item)
  toast.success(props.product.title + ' додано до кошика')
}
</script>

<template>
  <BaseButton type="button" @click="addToCart">
    <i class="bi bi-cart-plus me-2" aria-hidden="true"></i>
    Додати в кошик
  </BaseButton>
</template>

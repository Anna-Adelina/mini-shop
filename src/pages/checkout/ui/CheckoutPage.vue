<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { cartRepository, useCartStore } from '@/entities/cart'
import { checkoutSchema, type CheckoutFormValues } from '@/features/checkout'
import { useAsyncAction } from '@/shared/lib'
import { BaseButton, BaseInput, StateView, useToast } from '@/shared/ui'

const DEMO_USER_ID = 1

const cart = useCartStore()
const { items } = storeToRefs(cart)
const router = useRouter()
const toast = useToast()

const { defineField, errors, meta, handleSubmit } = useForm<CheckoutFormValues>({
  validationSchema: toTypedSchema(checkoutSchema),
  initialValues: {
    name: '',
    email: '',
    phone: '',
    address: '',
  },
})

const [name] = defineField('name')
const [email] = defineField('email')
const [phone] = defineField('phone')
const [address] = defineField('address')

const { pending, error, run } = useAsyncAction(() =>
  cartRepository.createOrder({
    userId: DEMO_USER_ID,
    products: items.value.map((item) => ({
      id: item.productId,
      quantity: item.quantity,
    })),
  }),
)

const submitOrder = handleSubmit(async () => {
  const result = await run()
  if (!result) return

  toast.success('Замовлення оформлено!')
  cart.clear()
  await router.push('/')
})
</script>

<template>
  <main class="container py-4">
    <h1 class="mb-4">Оформлення замовлення</h1>

    <StateView :state="items.length ? 'success' : 'empty'">
      <template #empty>
        <p class="lead">Кошик порожній — спершу додайте товари.</p>
        <RouterLink class="btn btn-primary" to="/">Перейти до каталогу</RouterLink>
      </template>

      <form class="mx-auto" style="max-width: 36rem" @submit.prevent="submitOrder">
        <BaseInput v-model="name" label="Ім’я" :error="errors.name ?? ''" />
        <BaseInput
          v-model="email"
          label="Email"
          type="email"
          :error="errors.email ?? ''"
        />
        <BaseInput
          v-model="phone"
          label="Телефон"
          type="tel"
          placeholder="+380XXXXXXXXX"
          :error="errors.phone ?? ''"
        />
        <BaseInput
          v-model="address"
          label="Адреса доставки"
          :error="errors.address ?? ''"
        />

        <div v-if="error" class="alert alert-danger" role="alert">
          <p class="mb-2">Не вдалося оформити замовлення: {{ error }}</p>
          <BaseButton
            variant="outline-primary"
            :disabled="pending"
            @click="submitOrder"
          >
            Спробувати ще раз
          </BaseButton>
        </div>

        <BaseButton
          type="submit"
          :disabled="!meta.valid || pending || !items.length"
          :loading="pending"
        >
          Оформити замовлення
        </BaseButton>
      </form>
    </StateView>
  </main>
</template>

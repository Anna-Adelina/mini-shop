<script setup lang="ts">
import { computed, ref } from 'vue'
import { onBeforeRouteLeave, useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { useCategories } from '@/entities/category'
import { productRepository, type CreateProductInput } from '@/entities/product'
import { addProductSchema, type AddProductFormValues } from '@/features/add-product'
import { useAsyncAction } from '@/shared/lib'
import { BaseButton, BaseInput, BaseSelect, StateView, useToast } from '@/shared/ui'

const router = useRouter()
const toast = useToast()
const {
  categories,
  state: categoriesState,
  error: categoriesError,
  reload: reloadCategories,
} = useCategories()
const categoryOptions = computed(() =>
  categories.value.map((category) => ({
    value: category.slug,
    label: category.name,
  })),
)

const { defineField, errors, meta, handleSubmit } = useForm<AddProductFormValues>({
  validationSchema: toTypedSchema(addProductSchema),
  initialValues: {
    title: '',
    price: '',
    description: '',
    category: '',
  },
})

const [title] = defineField('title')
const [price] = defineField('price')
const [description] = defineField('description')
const [category] = defineField('category')

const requestInput = ref<CreateProductInput | null>(null)
const submitted = ref(false)
const { pending, error, run } = useAsyncAction(() => {
  if (!requestInput.value) {
    return Promise.reject(new Error('Заповніть форму товару'))
  }
  return productRepository.create(requestInput.value)
})

const submitForm = handleSubmit(async (values) => {
  requestInput.value = {
    title: values.title,
    price: Number(values.price),
    description: values.description,
    category: values.category,
  }

  const createdProduct = await run()
  if (!createdProduct) return

  submitted.value = true
  toast.success('Товар створено (демо). ID: ' + createdProduct.id)
  await router.push('/')
})

onBeforeRouteLeave(() => {
  if (!meta.value.dirty || submitted.value) return true
  return window.confirm('У формі є незбережені зміни. Вийти без збереження?')
})
</script>

<template>
  <main class="container py-4">
    <h1 class="mb-4">Додати товар</h1>

    <StateView
      :state="categoriesState"
      :error-message="categoriesError ?? undefined"
      empty-message="Категорії не знайдено"
      @retry="reloadCategories"
    >
      <template #empty>
        <p class="lead">Немає категорій для вибору.</p>
        <RouterLink class="btn btn-outline-primary" to="/">Повернутися до каталогу</RouterLink>
      </template>

      <form class="mx-auto" style="max-width: 36rem" @submit.prevent="submitForm">
        <BaseInput v-model="title" label="Назва товару" :error="errors.title ?? ''" />
        <BaseInput
          v-model="price"
          label="Ціна ($)"
          type="number"
          placeholder="0.00"
          min="0.01"
          step="any"
          :error="errors.price ?? ''"
        />
        <div class="mb-3">
          <label class="form-label" for="product-description">Опис</label>
          <textarea
            id="product-description"
            v-model="description"
            class="form-control"
            :class="{ 'is-invalid': errors.description }"
            rows="4"
            :aria-invalid="!!errors.description"
            :aria-describedby="errors.description ? 'product-description-error' : undefined"
          ></textarea>
          <div
            v-if="errors.description"
            id="product-description-error"
            class="invalid-feedback"
          >
            {{ errors.description }}
          </div>
        </div>
        <BaseSelect
          v-model="category"
          label="Категорія"
          placeholder="Оберіть категорію"
          :options="categoryOptions"
          :error="errors.category ?? ''"
        />

        <div v-if="error" class="alert alert-danger" role="alert">
          <p class="mb-2">Не вдалося створити товар: {{ error }}</p>
          <BaseButton
            variant="outline-primary"
            :disabled="pending"
            @click="submitForm"
          >
            Спробувати ще раз
          </BaseButton>
        </div>

        <BaseButton
          type="submit"
          :disabled="!meta.valid || pending || !categoryOptions.length"
          :loading="pending"
        >
          Створити товар
        </BaseButton>
      </form>
    </StateView>
  </main>
</template>

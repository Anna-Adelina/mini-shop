import { z } from 'zod'

export const addProductSchema = z.object({
  title: z.string().trim().min(2, 'Назва має містити щонайменше 2 символи'),
  price: z
    .string()
    .trim()
    .min(1, 'Вкажіть ціну')
    .refine(
      (value) => Number.isFinite(Number(value)) && Number(value) > 0,
      'Ціна має бути більшою за 0',
    ),
  description: z.string().trim().min(10, 'Опис має містити щонайменше 10 символів'),
  category: z.string().min(1, 'Оберіть категорію'),
})

export type AddProductFormValues = z.infer<typeof addProductSchema>

import { z } from 'zod'

export const checkoutSchema = z.object({
  name: z.string().min(2, 'Мінімум 2 символи'),
  email: z.string().email('Некоректний email'),
  phone: z.string().regex(/^[+]?[0-9]{10,13}$/, 'Формат: +380XXXXXXXXX'),
  address: z.string().min(5, 'Вкажіть адресу'),
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>

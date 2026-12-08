import { readonly, ref } from 'vue'

export type ToastVariant = 'success' | 'danger' | 'info'

export interface ToastMessage {
  id: number
  text: string
  variant: ToastVariant
}

const toasts = ref<ToastMessage[]>([])
let nextId = 1

function remove(id: number) {
  toasts.value = toasts.value.filter((t) => t.id !== id)
}

function show(text: string, variant: ToastVariant, duration: number) {
  const id = nextId++
  toasts.value.push({ id, text, variant })
  setTimeout(() => remove(id), duration)
}

export function useToast() {
  return {
    toasts: readonly(toasts),
    remove,
    success: (text: string) => show(text, 'success', 3000),
    error: (text: string) => show(text, 'danger', 5000),
    info: (text: string) => show(text, 'info', 3000),
  }
}
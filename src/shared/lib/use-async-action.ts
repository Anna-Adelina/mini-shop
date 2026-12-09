import { ref } from 'vue'

export function useAsyncAction<T>(action: () => Promise<T>) {
  const pending = ref(false)
  const error = ref<string | null>(null)

  async function run(): Promise<T | undefined> {
    pending.value = true
    error.value = null
    try {
      return await action()
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Помилка'
      return undefined
    } finally {
      pending.value = false
    }
  }

  return { pending, error, run }
}

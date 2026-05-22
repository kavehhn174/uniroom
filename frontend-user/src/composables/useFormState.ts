import { reactive, ref } from 'vue'
import { validateFields, type FieldRule } from '@/utils/validation'

/**
 * PrimeVue Forms–compatible form state helper.
 * Pair with PrimeVue <Form> / FormField when implementing pages;
 * until then, bind PrimeVue inputs via v-model on `values`.
 */
export function useFormState<T extends Record<string, unknown>>(
  initial: T,
  rules: Partial<Record<keyof T, FieldRule<unknown>[]>>,
) {
  const values = reactive({ ...initial }) as T
  const errors = ref<Record<string, string>>({})
  const touched = ref<Record<string, boolean>>({})
  const submitting = ref(false)

  function validate(): boolean {
    errors.value = validateFields(values, rules)
    return Object.keys(errors.value).length === 0
  }

  function touch(field: keyof T) {
    touched.value[String(field)] = true
  }

  function fieldError(field: keyof T): string | undefined {
    if (!touched.value[String(field)]) return undefined
    return errors.value[String(field)]
  }

  function reset(next?: T) {
    Object.assign(values, next ?? initial)
    errors.value = {}
    touched.value = {}
  }

  return {
    values,
    errors,
    touched,
    submitting,
    validate,
    touch,
    fieldError,
    reset,
  }
}

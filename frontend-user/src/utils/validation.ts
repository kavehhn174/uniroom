export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function minLength(value: string, min: number): boolean {
  return value.trim().length >= min
}

export function required(value: unknown): boolean {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim().length > 0
  if (Array.isArray(value)) return value.length > 0
  return true
}

export type FieldRule<T> = (value: T) => string | null

export function validateFields<T extends Record<string, unknown>>(
  values: T,
  rules: Partial<Record<keyof T, FieldRule<unknown>[]>>,
): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const key of Object.keys(rules) as (keyof T)[]) {
    const fieldRules = rules[key]
    if (!fieldRules) continue
    for (const rule of fieldRules) {
      const message = rule(values[key])
      if (message) {
        errors[String(key)] = message
        break
      }
    }
  }
  return errors
}

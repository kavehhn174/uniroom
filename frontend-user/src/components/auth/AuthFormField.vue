<script setup lang="ts">
import { computed } from 'vue'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Checkbox from 'primevue/checkbox'
import InputOtp from 'primevue/inputotp'

const props = withDefaults(
  defineProps<{
    label: string
    name: string
    type?: 'text' | 'email' | 'password' | 'checkbox' | 'otp'
    error?: string
    hint?: string
    otpLength?: number
    autocomplete?: string
    /** Distinguishes login vs registration password autofill behavior */
    passwordContext?: 'current' | 'new'
  }>(),
  { type: 'text', otpLength: 6, passwordContext: 'current' },
)

const model = defineModel<string | boolean | null>({ required: true })

const inputAutocomplete = computed(() => {
  if (props.autocomplete) return props.autocomplete
  if (props.type === 'email') return 'email'
  if (props.type === 'password') {
    if (props.name === 'passwordConfirmation') return 'off'
    return props.passwordContext === 'new' ? 'new-password' : 'current-password'
  }
  if (props.name === 'displayName') return 'name'
  return 'off'
})
</script>

<template>
  <div class="ur-field" :class="{ 'ur-field--error': error }">
    <div v-if="type === 'checkbox'" class="ur-field__checkbox-row">
      <Checkbox v-model="model as boolean" :input-id="name" :binary="true" />
      <label :for="name" class="ur-field__label ur-field__label--inline">{{ label }}</label>
    </div>

    <template v-else>
      <label :for="name" class="ur-field__label">{{ label }}</label>

      <Password
        v-if="type === 'password'"
        :id="name"
        v-model="model as string"
        :input-id="name"
        :name="name"
        toggle-mask
        :feedback="false"
        fluid
        :autocomplete="inputAutocomplete"
      />

      <InputOtp
        v-else-if="type === 'otp'"
        v-model="model as string"
        :length="otpLength"
        integer-only
      />

      <InputText
        v-else
        :id="name"
        v-model="model as string"
        :name="name"
        :type="type"
        fluid
        :autocomplete="inputAutocomplete"
      />
    </template>

    <small v-if="error" class="ur-field__error">{{ error }}</small>
    <small v-else-if="hint" class="ur-field__hint">{{ hint }}</small>
  </div>
</template>

<style scoped lang="scss">
.ur-field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.ur-field__label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ur-ink);
}

.ur-field__label--inline {
  margin: 0;
  cursor: pointer;
}

.ur-field__checkbox-row {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.ur-field__error {
  color: var(--p-red-500);
}

.ur-field__hint {
  color: var(--ur-ink-muted);
}

.ur-field--error :deep(.p-inputtext),
.ur-field--error :deep(.p-password input) {
  border-color: var(--p-red-400);
}
</style>

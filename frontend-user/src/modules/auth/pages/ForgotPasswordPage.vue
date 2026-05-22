<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import Message from 'primevue/message'
import AuthCard from '@/components/auth/AuthCard.vue'
import AuthFormField from '@/components/auth/AuthFormField.vue'
import AuthStepIndicator from '@/components/auth/AuthStepIndicator.vue'
import AuthSecurityNote from '@/components/auth/AuthSecurityNote.vue'
import { useFormState } from '@/composables/useFormState'
import { useAppToast } from '@/composables/useToast'
import { authApi } from '@/services/api'
import { normalizeApiError } from '@/services/api/errors'
import { isEmail, required } from '@/utils/validation'
import { ROUTE_NAMES } from '@/constants/routes'

const PASSWORD_RESET_STEPS = [
  { id: 'email', label: 'Email' },
  { id: 'code', label: 'Code' },
  { id: 'password', label: 'Password' },
]

const router = useRouter()
const toast = useAppToast()
const apiError = ref<string | null>(null)

const { values, submitting, validate, touch, fieldError } = useFormState(
  { email: '' },
  {
    email: [
      (v) => (required(v) ? null : 'Email is required'),
      (v) => (isEmail(String(v)) ? null : 'Enter a valid email'),
    ],
  },
)

async function onSubmit() {
  apiError.value = null
  if (!validate()) return

  submitting.value = true
  try {
    const email = String(values.email).trim().toLowerCase()
    const result = await authApi.requestPasswordReset({ email })

    if (result.devOtp) {
      toast.info('Development reset code', `Use code ${result.devOtp}.`)
    } else {
      toast.success('Check your email', 'If an account exists, we sent a 6-digit reset code.')
    }

    await router.push({
      name: ROUTE_NAMES.RESET_PASSWORD,
      query: { email, sent: '1' },
    })
  } catch (e) {
    apiError.value = normalizeApiError(e).message
    toast.error('Request failed', apiError.value)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="ur-auth-panel">
    <AuthCard
      title="Forgot password"
      subtitle="Enter your account email and we will send a secure reset code."
    >
      <AuthStepIndicator :steps="PASSWORD_RESET_STEPS" current="email" />

      <form class="ur-auth-form ur-stack-lg" @submit.prevent="onSubmit">
        <Message v-if="apiError" severity="error" :closable="false">{{ apiError }}</Message>

        <AuthSecurityNote>
          Codes expire in 10 minutes. We never share whether an email is registered.
        </AuthSecurityNote>

        <AuthFormField
          v-model="values.email"
          label="Email"
          name="email"
          type="email"
          autocomplete="email"
          :error="fieldError('email')"
          @blur="touch('email')"
        />

        <div class="ur-form-actions">
          <Button
            type="submit"
            label="Send reset code"
            icon="pi pi-envelope"
            :loading="submitting"
            fluid
          />
        </div>

        <p class="ur-form-footer">
          <RouterLink :to="{ name: ROUTE_NAMES.LOGIN }">Back to sign in</RouterLink>
        </p>
      </form>
    </AuthCard>
  </div>
</template>

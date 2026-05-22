<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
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
import { isEmail, minLength, required } from '@/utils/validation'
import { OTP_LENGTH } from '@/constants/auth'
import { ROUTE_NAMES } from '@/constants/routes'

const PASSWORD_RESET_STEPS = [
  { id: 'email', label: 'Email' },
  { id: 'code', label: 'Code' },
  { id: 'password', label: 'Password' },
]

const route = useRoute()
const router = useRouter()
const toast = useAppToast()

const email = computed(() =>
  typeof route.query.email === 'string' ? route.query.email.trim().toLowerCase() : '',
)
const sentBanner = computed(() => route.query.sent === '1')

const apiError = ref<string | null>(null)
const resending = ref(false)

const { values, submitting, validate, touch, fieldError } = useFormState(
  {
    email: '',
    code: '',
    password: '',
    passwordConfirmation: '',
  },
  {
    email: [
      (v) => (required(v) ? null : 'Email is required'),
      (v) => (isEmail(String(v)) ? null : 'Enter a valid email'),
    ],
    code: [(v) => (required(v) ? null : 'Reset code is required')],
    password: [
      (v) => (required(v) ? null : 'Password is required'),
      (v) => (minLength(String(v), 6) ? null : 'At least 6 characters'),
    ],
    passwordConfirmation: [(v) => (required(v) ? null : 'Confirm your password')],
  },
)

async function onSubmit() {
  apiError.value = null
  if (!validate()) return

  if (values.password !== values.passwordConfirmation) {
    apiError.value = 'Passwords do not match'
    return
  }

  if (String(values.code).length < OTP_LENGTH) {
    apiError.value = `Enter the ${OTP_LENGTH}-digit code from your email.`
    return
  }

  submitting.value = true
  try {
    await authApi.resetPassword({
      email: String(values.email).trim().toLowerCase(),
      code: String(values.code).trim(),
      password: String(values.password),
    })

    toast.success('Password updated', 'Sign in with your new password.')
    await router.push({
      name: ROUTE_NAMES.LOGIN,
      query: { reset: '1' },
    })
  } catch (e) {
    apiError.value = normalizeApiError(e).message
    toast.error('Reset failed', apiError.value)
  } finally {
    submitting.value = false
  }
}

watch(
  email,
  (value) => {
    if (value) values.email = value
  },
  { immediate: true },
)

async function onResend() {
  const targetEmail = String(values.email).trim().toLowerCase()
  if (!targetEmail) return

  resending.value = true
  try {
    const result = await authApi.resendPasswordResetOtp(targetEmail)
    if (result.devOtp) {
      toast.info('Development reset code', `Use code ${result.devOtp}.`)
    } else {
      toast.info('Code sent', 'Check your inbox for a new reset code.')
    }
  } catch (e) {
    toast.error('Could not resend', normalizeApiError(e).message)
  } finally {
    resending.value = false
  }
}
</script>

<template>
  <div class="ur-auth-panel">
    <AuthCard
      title="Reset password"
      :subtitle="
        email
          ? `Enter the code we sent to ${email} and choose a new password.`
          : 'Enter your reset code and new password.'
      "
    >
      <AuthStepIndicator :steps="PASSWORD_RESET_STEPS" current="password" />

      <form class="ur-auth-form ur-stack-lg" @submit.prevent="onSubmit">
        <Message v-if="sentBanner" severity="success" :closable="false">
          If an account exists for this email, a reset code has been sent.
        </Message>
        <Message v-if="apiError" severity="error" :closable="false">{{ apiError }}</Message>

        <AuthSecurityNote>
          Choose a strong password you have not used on UniRoom before.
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

        <AuthFormField
          v-model="values.code"
          label="Reset code"
          name="code"
          type="otp"
          :otp-length="OTP_LENGTH"
          :error="fieldError('code')"
          @blur="touch('code')"
        />

        <AuthFormField
          v-model="values.password"
          label="New password"
          name="password"
          type="password"
          password-context="new"
          autocomplete="new-password"
          :error="fieldError('password')"
          @blur="touch('password')"
        />

        <AuthFormField
          v-model="values.passwordConfirmation"
          label="Confirm new password"
          name="passwordConfirmation"
          type="password"
          autocomplete="new-password"
          :error="fieldError('passwordConfirmation')"
          @blur="touch('passwordConfirmation')"
        />

        <div class="ur-form-actions">
          <Button
            type="submit"
            label="Update password"
            icon="pi pi-lock"
            :loading="submitting"
            fluid
          />
          <Button
            type="button"
            label="Resend code"
            severity="secondary"
            outlined
            :loading="resending"
            fluid
            @click="onResend"
          />
        </div>

        <p class="ur-form-footer">
          <RouterLink :to="{ name: ROUTE_NAMES.FORGOT_PASSWORD }">Request a new code</RouterLink>
          ·
          <RouterLink :to="{ name: ROUTE_NAMES.LOGIN }">Back to sign in</RouterLink>
        </p>
      </form>
    </AuthCard>
  </div>
</template>

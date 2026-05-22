<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Button from 'primevue/button'
import Message from 'primevue/message'
import AuthCard from '@/components/auth/AuthCard.vue'
import AuthFormField from '@/components/auth/AuthFormField.vue'
import { useFormState } from '@/composables/useFormState'
import { useAuth } from '@/composables/useAuth'
import { useAppToast } from '@/composables/useToast'
import { normalizeApiError } from '@/services/api/errors'
import { isEmail, minLength, required } from '@/utils/validation'
import { ROUTE_NAMES } from '@/constants/routes'

const route = useRoute()
const router = useRouter()
const toast = useAppToast()
const { login, loading } = useAuth()

const apiError = ref<string | null>(null)
const verifiedBanner = computed(() => route.query.verified === '1')
const resetBanner = computed(() => route.query.reset === '1')

const { values, submitting, validate, touch, fieldError } = useFormState(
  { email: '', password: '' },
  {
    email: [
      (v) => (required(v) ? null : 'Email is required'),
      (v) => (isEmail(String(v)) ? null : 'Enter a valid email'),
    ],
    password: [
      (v) => (required(v) ? null : 'Password is required'),
      (v) => (minLength(String(v), 6) ? null : 'At least 6 characters'),
    ],
  },
)

async function onSubmit() {
  apiError.value = null
  if (!validate()) return

  submitting.value = true
  try {
    const user = await login({
      email: String(values.email).trim().toLowerCase(),
      password: String(values.password),
    })
    toast.success('Welcome back', user.displayName ?? user.email)

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : null
    if (!user.emailVerified) {
      await router.push({
        name: ROUTE_NAMES.VERIFY_EMAIL,
        query: { email: user.email },
      })
      return
    }
    await router.push(redirect ?? { name: ROUTE_NAMES.DASHBOARD })
  } catch (e) {
    const err = normalizeApiError(e)
    apiError.value = err.message
    toast.error('Sign in failed', err.message)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="ur-auth-panel">
    <AuthCard title="Welcome back" subtitle="Sign in to manage listings and saved rooms.">
      <form class="ur-auth-form ur-stack-lg" @submit.prevent="onSubmit">
        <Message v-if="verifiedBanner" severity="success" :closable="false">
          Email verified. Sign in to continue.
        </Message>
        <Message v-if="resetBanner" severity="success" :closable="false">
          Password updated. Sign in with your new password.
        </Message>
        <Message v-if="apiError" severity="error" :closable="false">{{ apiError }}</Message>

        <AuthFormField
          v-model="values.email"
          label="Email"
          name="email"
          type="email"
          :error="fieldError('email')"
          @blur="touch('email')"
        />

        <AuthFormField
          v-model="values.password"
          label="Password"
          name="password"
          type="password"
          :error="fieldError('password')"
          @blur="touch('password')"
        />

        <div class="ur-form-actions">
          <Button
            type="submit"
            label="Sign in"
            icon="pi pi-sign-in"
            :loading="submitting || loading"
            fluid
          />
        </div>

        <p class="ur-form-footer">
          <RouterLink :to="{ name: ROUTE_NAMES.FORGOT_PASSWORD }">Forgot password?</RouterLink>
        </p>
        <p class="ur-form-footer">
          No account?
          <RouterLink :to="{ name: ROUTE_NAMES.REGISTER }">Create one</RouterLink>
        </p>
      </form>
    </AuthCard>
  </div>
</template>

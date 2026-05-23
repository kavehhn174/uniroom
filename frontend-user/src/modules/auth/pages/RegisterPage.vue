<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import Message from 'primevue/message'
import AuthCard from '@/components/auth/AuthCard.vue'
import AuthFormField from '@/components/auth/AuthFormField.vue'
import { useFormState } from '@/composables/useFormState'
import { useAuth } from '@/composables/useAuth'
import { useAppToast } from '@/composables/useToast'
import { normalizeApiError } from '@/services/api/errors'
import { isEmail, minLength, required } from '@/utils/validation'
import { ROUTE_NAMES } from '@/constants/routes'

const router = useRouter()
const toast = useAppToast()
const { register, loading } = useAuth()

const apiError = ref<string | null>(null)

type RegisterForm = {
  displayName: string
  email: string
  password: string
  passwordConfirmation: string
  acceptTerms: boolean
}

const { values, submitting, validate, touch, fieldError } = useFormState<RegisterForm>(
  {
    displayName: '',
    email: '',
    password: '',
    passwordConfirmation: '',
    acceptTerms: false,
  },
  {
    displayName: [(v) => (required(v) ? null : 'Name is required')],
    email: [
      (v) => (required(v) ? null : 'Email is required'),
      (v) => (isEmail(String(v)) ? null : 'Enter a valid email'),
    ],
    password: [
      (v) => (required(v) ? null : 'Password is required'),
      (v) => (minLength(String(v), 6) ? null : 'At least 6 characters'),
    ],
    passwordConfirmation: [(v) => (required(v) ? null : 'Confirm your password')],
    acceptTerms: [
      (v) =>
        v === true
          ? null
          : 'You must agree to the Terms and Conditions and acknowledge the Privacy Policy',
    ],
  },
)

async function onSubmit() {
  apiError.value = null
  if (values.password !== values.passwordConfirmation) {
    apiError.value = 'Passwords do not match'
    return
  }
  if (!validate()) {
    ;(['displayName', 'email', 'password', 'passwordConfirmation', 'acceptTerms'] as const).forEach(
      (field) => touch(field),
    )
    return
  }

  submitting.value = true
  try {
    const { user, devOtp } = await register({
      email: String(values.email).trim().toLowerCase(),
      password: String(values.password),
      displayName: String(values.displayName).trim(),
    })
    if (devOtp) {
      toast.info('Development verification code', `Use code ${devOtp} on the next screen.`)
    } else {
      toast.success('Account created', 'Check your email for a verification code.')
    }
    await router.push({
      name: ROUTE_NAMES.VERIFY_EMAIL,
      query: { email: user.email },
    })
  } catch (e) {
    const err = normalizeApiError(e)
    apiError.value = err.message
    toast.error('Registration failed', err.message)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="ur-auth-panel">
    <AuthCard title="Create account" subtitle="For University of Bologna students looking for housing.">
      <form class="ur-auth-form ur-stack-lg" @submit.prevent="onSubmit">
        <Message v-if="apiError" severity="error" :closable="false">{{ apiError }}</Message>

        <AuthFormField
          v-model="values.displayName"
          label="Full name"
          name="displayName"
          :error="fieldError('displayName')"
          @blur="touch('displayName')"
        />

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
          password-context="new"
          hint="At least 6 characters"
          :error="fieldError('password')"
          @blur="touch('password')"
        />

        <AuthFormField
          v-model="values.passwordConfirmation"
          label="Confirm password"
          name="passwordConfirmation"
          type="password"
          :error="fieldError('passwordConfirmation')"
          @blur="touch('passwordConfirmation')"
        />

        <div class="ur-field" :class="{ 'ur-field--error': fieldError('acceptTerms') }">
          <div class="ur-field__checkbox-row">
            <Checkbox
              v-model="values.acceptTerms"
              input-id="acceptTerms"
              :binary="true"
              @blur="touch('acceptTerms')"
            />
            <label for="acceptTerms" class="ur-field__label ur-field__label--inline">
              I agree to the
              <RouterLink :to="{ name: ROUTE_NAMES.TERMS }" target="_blank" rel="noopener">
                Terms and Conditions
              </RouterLink>
              and acknowledge the
              <RouterLink :to="{ name: ROUTE_NAMES.PRIVACY }" target="_blank" rel="noopener">
                Privacy Policy
              </RouterLink>
              .
            </label>
          </div>
          <small v-if="fieldError('acceptTerms')" class="ur-field__error">
            {{ fieldError('acceptTerms') }}
          </small>
        </div>

        <div class="ur-form-actions">
          <Button
            type="submit"
            label="Create account"
            icon="pi pi-user-plus"
            :loading="submitting || loading"
            fluid
          />
        </div>

        <p class="ur-form-footer">
          Already have an account?
          <RouterLink :to="{ name: ROUTE_NAMES.LOGIN }">Sign in</RouterLink>
        </p>
      </form>
    </AuthCard>
  </div>
</template>

<style scoped lang="scss">
.ur-field__checkbox-row {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.ur-field__label {
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.45;
  cursor: pointer;
}

.ur-field__error {
  color: var(--p-red-500);
}
</style>

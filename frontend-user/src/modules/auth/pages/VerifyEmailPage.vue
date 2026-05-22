<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Button from 'primevue/button'
import Message from 'primevue/message'
import AuthCard from '@/components/auth/AuthCard.vue'
import AuthFormField from '@/components/auth/AuthFormField.vue'
import AuthSecurityNote from '@/components/auth/AuthSecurityNote.vue'
import { useAuthStore } from '@/app/store/auth'
import { useAppToast } from '@/composables/useToast'
import { authApi } from '@/services/api'
import { normalizeApiError } from '@/services/api/errors'
import { OTP_LENGTH } from '@/constants/auth'
import { ROUTE_NAMES } from '@/constants/routes'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const toast = useAppToast()

const email = computed(
  () =>
    (typeof route.query.email === 'string' ? route.query.email : '') ||
    auth.user?.email ||
    '',
)
const code = ref('')
const loading = ref(false)
const resending = ref(false)
const apiError = ref<string | null>(null)

async function onVerify() {
  if (!email.value || code.value.length < OTP_LENGTH) {
    apiError.value = `Enter the ${OTP_LENGTH}-digit code from your email.`
    return
  }
  apiError.value = null
  loading.value = true
  try {
    await auth.verifyEmail(email.value, code.value)
    toast.success('Email verified', 'Sign in with your email and password.')
    await router.push({ name: ROUTE_NAMES.LOGIN, query: { verified: '1' } })
  } catch (e) {
    apiError.value = normalizeApiError(e).message
    toast.error('Verification failed', apiError.value)
  } finally {
    loading.value = false
  }
}

async function onResend() {
  if (!email.value) return
  resending.value = true
  try {
    const result = await authApi.resendOtp(email.value)
    if (result.devOtp) {
      toast.info('Development verification code', `Use code ${result.devOtp}.`)
    } else {
      toast.info('Code sent', 'Check your inbox.')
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
      title="Verify your email"
      :subtitle="`We sent a ${OTP_LENGTH}-digit code to ${email || 'your email'}.`"
    >
      <form class="ur-auth-form ur-stack-lg" @submit.prevent="onVerify">
        <Message v-if="apiError" severity="error" :closable="false">{{ apiError }}</Message>
        <AuthSecurityNote>
          Your verification code expires in 10 minutes. In local dev without SMTP, the code appears in a
          toast and the backend terminal.
        </AuthSecurityNote>

        <AuthFormField v-model="code" label="Verification code" name="code" type="otp" :otp-length="OTP_LENGTH" />

        <div class="ur-form-actions">
          <Button type="submit" label="Verify email" :loading="loading" fluid />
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
          <RouterLink :to="{ name: ROUTE_NAMES.LOGIN }">Back to sign in</RouterLink>
        </p>
      </form>
    </AuthCard>
  </div>
</template>

<script setup lang="ts">
import Checkbox from 'primevue/checkbox'

const model = defineModel<boolean>({ required: true })

defineProps<{
  error?: string
  inputId?: string
}>()
</script>

<template>
  <div class="ur-field" :class="{ 'ur-field--error': error }">
    <div class="ur-field__checkbox-row">
      <Checkbox :id="inputId ?? 'confirmListingLegal'" v-model="model" :binary="true" />
      <label :for="inputId ?? 'confirmListingLegal'" class="ur-field__label ur-field__label--inline">
        I confirm I have the legal right to rent or sublet this property, and I take full responsibility
        for the accuracy of this listing. I understand Uniroom is a passive hosting platform and holds no
        liability.
      </label>
    </div>
    <small v-if="error" class="ur-field__error">{{ error }}</small>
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

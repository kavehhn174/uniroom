<script setup lang="ts">
import Message from 'primevue/message'
import Button from 'primevue/button'

defineProps<{ message: string }>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <Message severity="error" :closable="false">{{ message }}</Message>
  <Button label="Try again" class="mt-3" @click="$emit('retry')" />
</template>

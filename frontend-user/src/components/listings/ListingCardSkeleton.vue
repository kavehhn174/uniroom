<script setup lang="ts">
import Card from 'primevue/card'
import Skeleton from 'primevue/skeleton'
</script>

<template>
  <Card>
    <template #header>
      <Skeleton height="10rem" />
    </template>
    <template #content>
      <Skeleton width="70%" class="mb-2" />
      <Skeleton width="40%" />
    </template>
  </Card>
</template>

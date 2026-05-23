<script setup lang="ts">
import Loading from './components/layout/loading.vue';
const { isLoading } = useLoadingIndicator()
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
    <Teleport to="body">
    <Loading v-if="isLoading" />
  </Teleport>

</template>

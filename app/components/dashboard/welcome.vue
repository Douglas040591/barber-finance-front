<template>
  <div class="w-full flex items-center justify-between">
    <div>
      <p class="text-muted-foreground text-sm">
        {{ new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }) }}
      </p>
      <h1 class="text-2xl font-bold mt-0.5">
        Olá, {{ props.name ?? '...' }}! 👋
      </h1>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  name: { type: String, default: null },
})
</script>
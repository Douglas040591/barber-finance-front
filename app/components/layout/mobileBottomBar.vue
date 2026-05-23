<script setup>
import { useRoute, navigateTo } from '#app'

import { House, Banknote, Scissors, ChartNoAxesCombined } from 'lucide-vue-next'

const route = useRoute()

const menuData = [
  { label: 'Início', to: '/dashboard', icon: House },
  { label: 'lançamentos', to: '/transactions', icon: Banknote },
  { label: 'Gerenciar Barbeiros', to: '/barbers', icon: Scissors },
  { label: 'relatórios', to: '/reports', icon: ChartNoAxesCombined },
]

const isActive = (path) => {
  return route.path === path
}
</script>

<template>
  <nav class="fixed bottom-0 left-0 w-full border-t bg-sidebar md:hidden">
    <div class="flex items-center justify-around h-16">
      <button v-for="item in menuData" :key="item.to" @click="navigateTo(item.to)"
        class="flex flex-col items-center justify-center text-xs gap-1 transition"
        :class="isActive(item.to) ? 'text-primary' : 'text-muted-foreground'">
        <component :is="item.icon" class="w-6 h-6" :class="isActive(item.to) ? 'scale-110' : ''" />
        <span>{{ item.label }}</span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
nav {
  backdrop-filter: blur(10px);
}
</style>
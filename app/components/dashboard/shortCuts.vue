<template>
  <div class="w-full flex flex-col gap-4 md:gap-6">
    <p>Atalhos Rápidos</p>
    <div class="grid grid-cols-2 gap-4">
      <NuxtLink to="/transactions">
        <Button variant="default" class="w-full">
          <span class="flex items-center gap-2">
            <PlusCircleIcon />
            Nova Entrada
          </span>
        </Button>
      </NuxtLink>
      <NuxtLink to="/transactions">
        <Button variant="destructive" class="w-full">
          <span class="flex items-center gap-2">
            <MinusCircleIcon />
            Nova Despesa
          </span>
        </Button>
      </NuxtLink>
    </div>
  </div>
</template>
<script setup>
import { PlusCircleIcon, MinusCircleIcon } from 'lucide-vue-next'
</script>

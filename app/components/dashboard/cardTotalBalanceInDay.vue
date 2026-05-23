<template>
  <Card class="p-4">
    <div class="flex items-center gap-3">
      <div class="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        <CalendarDays class="size-4 text-primary" />
      </div>
      <div>
        <p class="text-xs text-muted-foreground">Ganhos do Dia</p>
        <p class="text-xl font-bold">{{ formatCurrency(totalBalanceInDay) }}</p>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { CalendarDays } from 'lucide-vue-next'
import { Card } from '@/components/ui/card'

const props = defineProps({
  totalBalanceInDay: { type: Number, default: 0 },
})

const formatCurrency = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v ?? 0)
</script>
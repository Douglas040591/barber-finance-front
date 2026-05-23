<template>
  <Card class="p-4">
    <div class="flex items-center gap-3">
      <div class="w-9 h-9 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
        <BanknoteArrowDown class="size-4 text-red-500" />
      </div>
      <div>
        <p class="text-xs text-muted-foreground">Comissões Total</p>
        <p class="text-xl font-bold">{{ formatCurrency(totalCommission) }}</p>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { BanknoteArrowDown, CalendarDays } from 'lucide-vue-next'
import { Card } from '@/components/ui/card'

const props = defineProps({
  totalCommission: { type: Number, default: 0 },
})

const formatCurrency = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v ?? 0)
</script>
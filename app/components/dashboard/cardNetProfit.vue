<template>
  <Card class="p-5">
    <div class="flex items-start justify-between mb-3">
      <div>
        <p class="text-xs text-muted-foreground">Meta Mensal</p>
        <p class="text-2xl font-bold mt-0.5">{{ formatCurrency(netProfit) }}</p>
      </div>
      <div class="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
        <Target class="size-4 text-primary" />
      </div>
    </div>

    <div class="w-full bg-muted rounded-full h-2 overflow-hidden">
      <div
        class="h-2 rounded-full bg-primary transition-all duration-500"
        :style="{ width: `${Math.min(netProfitGoal, 100)}%` }"
      />
    </div>

    <div class="flex items-center justify-between mt-2">
      <p class="text-xs text-muted-foreground">Progresso</p>
      <p class="text-xs font-semibold" :class="netProfitGoal >= 100 ? 'text-green-500' : 'text-primary'">
        {{ netProfitGoal }}%
      </p>
    </div>
  </Card>
</template>

<script setup>
import { Target } from 'lucide-vue-next'
import { Card } from '@/components/ui/card'

const props = defineProps({
  netProfit:     { type: Number, default: 0 },
  netProfitGoal: { type: Number, default: 0 },
})

const formatCurrency = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v ?? 0)
</script>
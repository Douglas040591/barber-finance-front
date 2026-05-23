<template>
  <Card class="p-5">
    <p class="text-xs text-muted-foreground mb-1">Saldo do Período</p>
    <div class="flex items-end justify-between">
      <h2 class="text-3xl font-bold text-primary">{{ formatCurrency(totalBalance) }}</h2>
      <Wallet class="size-8 text-primary/10" />
    </div>

    <Separator class="my-4" />

    <div class="grid grid-cols-2 gap-3">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-full bg-green-500/15 flex items-center justify-center shrink-0">
          <TrendingUp class="size-4 text-green-500" />
        </div>
        <div>
          <p class="text-xs text-muted-foreground">Entradas</p>
          <p class="font-semibold text-green-500 text-sm">{{ formatCurrency(income) }}</p>
        </div>
      </div>
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-full bg-red-500/15 flex items-center justify-center shrink-0">
          <TrendingDown class="size-4 text-red-400" />
        </div>
        <div>
          <p class="text-xs text-muted-foreground">Saídas</p>
          <p class="font-semibold text-red-400 text-sm">{{ formatCurrency(expenses) }}</p>
        </div>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { Wallet, TrendingUp, TrendingDown } from 'lucide-vue-next'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const props = defineProps({
  totalBalance: { type: Number, default: 0 },
  income:       { type: Number, default: 0 },
  expenses:     { type: Number, default: 0 },
})

const formatCurrency = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v ?? 0)
</script>
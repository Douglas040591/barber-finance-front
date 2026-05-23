<template>
  <Card class="p-4">
    <div class="flex items-start justify-between mb-4">
      <div>
        <p class="text-sm font-semibold">Desempenho Financeiro</p>
        <p class="text-xs text-muted-foreground">Faturamento vs Despesas</p>
      </div>
      <div class="flex items-center gap-3 text-xs text-muted-foreground">
        <span class="flex items-center gap-1">
          <span class="w-2 h-2 rounded-full bg-primary inline-block" /> Receita
        </span>
        <span class="flex items-center gap-1">
          <span class="w-2 h-2 rounded-full bg-rose-400 inline-block" /> Despesas
        </span>
      </div>
    </div>

    <div v-if="dailyChart?.length" class="h-44">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
    <div v-else class="h-44 flex items-center justify-center">
      <p class="text-xs text-muted-foreground">Sem dados para o período</p>
    </div>
  </Card>
</template>

<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from 'chart.js'
import { Card } from '@/components/ui/card'

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip)

const props = defineProps({
  dailyChart:   { type: Array,  default: () => [] },
  primaryColor: { type: String, default: '#84cc16' },
})

const chartData = computed(() => ({
  labels: (props.dailyChart ?? []).map((d) =>
    new Date(d.date + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
  ),
  datasets: [
    {
      label: 'Receita',
      data: (props.dailyChart ?? []).map((d) => d.revenue ?? 0),
      backgroundColor: props.primaryColor,
      borderRadius: 4,
    },
    {
      label: 'Despesas',
      data: (props.dailyChart ?? []).map((d) => d.out ?? 0),
      backgroundColor: '#ef4444',
      borderRadius: 4,
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx) =>
          ` ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(ctx.raw)}`,
      },
    },
  },
  scales: {
    x: { grid: { display: false }, ticks: { font: { size: 10 } } },
    y: { display: false, grid: { display: false } },
  },
}
</script>
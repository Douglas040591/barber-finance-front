<template>
  <Card class="p-4">
    <p class="text-sm font-semibold mb-1">Ticket Médio</p>
    <p class="text-primary text-xl font-bold">{{ formatCurrency(avgTicket) }}</p>
    <div v-if="dailyChart?.length" class="h-16 mt-2">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </Card>
</template>

<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler,
} from 'chart.js'
import { Card } from '@/components/ui/card'

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Filler)

const props = defineProps({
  avgTicket:    { type: Number, default: 0 },
  dailyChart:   { type: Array,  default: () => [] },
  primaryColor: { type: String, default: '#ca9a04' },
})

const chartData = computed(() => ({
  labels: (props.dailyChart ?? []).map(() => ''),
  datasets: [
    {
      data: (props.dailyChart ?? []).map((d) => d.revenue ?? 0),
      borderColor: props.primaryColor,
      borderWidth: 2,
      pointRadius: 0,
      tension: 0.4,
      fill: true,
      backgroundColor: `${props.primaryColor}18`,
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { enabled: false } },
  scales: {
    x: { display: false },
    y: { display: false },
  },
}

const formatCurrency = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v ?? 0)
</script>
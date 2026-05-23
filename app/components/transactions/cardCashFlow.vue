<template>
  <div class="w-full grid grid-cols-2 gap-4">
    <Card>
      <CardContent>
        <span class="text-primary-text text-xs">Saldo do dia</span>
        <p class="text-2xl font-bold text-primary">R$ {{ props.daily_balance.toFixed(2) }}</p>
      </CardContent>
    </Card>
    <Card>
      <CardContent class="relative">
        <TrendingUp class="absolute right-6 top-0 opacity-25" />
        <span class="text-primary-text text-xs">Meta Diária</span>
        <p class="text-2xl font-bold">R$ {{ props.daily_goal.toFixed(2) }}</p>
      </CardContent>
    </Card>
  </div>
</template>

<script setup>
import { TrendingUp } from 'lucide-vue-next';


const props = defineProps({
  daily_balance: {
    type: Number,
    default: 0
  },
  daily_goal: {
    type: Number,
    default: 0
  }
})

</script>

<style>

</style>
<template>
  <div class="w-full grid grid-cols-2 gap-4">
    <Card>
      <CardContent>
        <span class="text-primary-text text-xs">Total de Barbeiros</span>
        <p class="text-2xl font-bold">{{ props.totalBarbers }}</p>
      </CardContent>
    </Card>
    <Card>
      <CardContent>
        <span class="text-primary-text text-xs">Média de Comissão</span>
        <p class="text-2xl font-bold">{{ props.commissionAverage }}%</p>
      </CardContent>
    </Card>
  </div>
</template>

<script setup>

const props = defineProps({
  totalBarbers: {
    type: Number,
    default: 0
  },
  commissionAverage: {
    type: Number,
    default: 0
  }
})

</script>

<style></style>
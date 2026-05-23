<template>
  <div class="w-full flex flex-col gap-4">
    <div class="w-full">
      <h1 class="text-xl font-bold">Gestão de Barbeiros</h1>
      <p class="text-primary-text mt-2 text-xs">
        Gerencie sua equipe, comissões e performance individual.
      </p>
    </div>
    <CardsBarbersData
      :total-barbers="barbersOverview?.total_barbers"
      :commission-average="barbersOverview?.avg_commission_rate_pct"
    />
    <AddBarber @save-barber="handleSaveBarber" />
    <BarbersTable :barber-data="barbers" @remove="handleRemoveBarber" />
  </div>
</template>

<script setup>
import AddBarber from '~/components/barbers/addBarber.vue'
import BarbersTable from '~/components/barbers/barbersTable.vue'
import CardsBarbersData from '~/components/barbers/cardsBarbersData.vue'

definePageMeta({ middleware: 'auth' })

const [
  { data: barbers,         refresh: refreshBarbers },
  { data: barbersOverview, refresh: refreshOverview },
] = await Promise.all([
  useAsyncData('barbers',          () => useBarbers().fetchBarbers()),
  useAsyncData('barbers-overview', () => useBarbers().fetchBarbersOverview()),
])

const refreshAll = () => Promise.all([refreshBarbers(), refreshOverview()])

const handleSaveBarber = async (payload) => {
  await useBarbers().createBarber(payload)
  await refreshAll()
}

const handleRemoveBarber = async (id) => {
  await useBarbers().deleteBarber(id)
  await refreshAll()
}
</script>
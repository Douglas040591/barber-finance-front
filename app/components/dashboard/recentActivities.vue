<template>
  <div class="w-full flex flex-col">
    <div class="flex justify-between items-center mb-4">
      <p>Lançamentos Recentes</p>
      <button
        type="button"
        class="text-primary text-xs font-medium hover:underline"
        @click="sheetOpen = true"
      >
        Ver tudo
      </button>
    </div>

    <Card class="border-none shadow-none p-4 space-y-6" v-if="recentActivities?.length > 0">
      <div
        v-for="(activity, index) in recentActivities"
        :key="index"
        class="flex items-center justify-between"
      >
        <div class="flex items-center space-x-4">
          <div
            class="w-12 h-12 rounded-full flex items-center justify-center bg-opacity-20"
            :class="activity.type === 'entrada' ? 'bg-green-500/25 text-green-500' : 'bg-red-500/25 text-red-500'"
          >
            <ArrowUpRight v-if="activity.type === 'entrada'" :size="24" class="text-status-in" />
            <ArrowDownLeft v-else :size="24" class="text-status-out" />
          </div>
          <div>
            <h3 class="text-base font-semibold leading-tight">
              {{ activity.service_name || activity.category }}
            </h3>
            <p class="opacity-60 text-sm truncate max-w-32">
              {{ activity.barbers?.name || activity.notes }}
            </p>
          </div>
        </div>
        <div class="text-right">
          <p class="font-bold text-base">
            {{ activity.type === 'entrada' ? '+' : '-' }}
            {{ formatCurrency(activity.amount) }}
          </p>
          <p class="opacity-50 text-xs mt-1">{{ formatTime(activity.created_at) }}</p>
        </div>
      </div>
    </Card>

    <div class="w-full text-center" v-else>
      <p class="font-light text-xs">Sem atividades recentes</p>
    </div>

    <!-- Sheet: Ver tudo -->
    <Sheet v-model:open="sheetOpen">
      <SheetContent side="bottom" class="h-[90dvh] flex flex-col p-0">
        <SheetHeader class="px-4 pt-6 pb-3 border-b">
          <SheetTitle>Todas as Transações</SheetTitle>
          <SheetDescription>Histórico completo — edite ou remova qualquer lançamento.</SheetDescription>
        </SheetHeader>

        <div class="flex-1 overflow-y-auto px-4 py-4">
          <TransactionsDataTable
            :transactions="allTransactions"
            @edit="handleEdit"
            @remove="handleRemove"
          />
        </div>
      </SheetContent>
    </Sheet>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { ArrowUpRight, ArrowDownLeft } from 'lucide-vue-next'
import { Card } from '@/components/ui/card'
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from '@/components/ui/sheet'
import TransactionsDataTable from '@/components/transactions/transactionsDataTable.vue'

const props = defineProps({
  recentActivities: { type: Array, default: () => [] },
})

const emit = defineEmits(['edit', 'remove'])

const sheetOpen      = ref(false)
const allTransactions = ref([])

watch(sheetOpen, async (open) => {
  if (open && !allTransactions.value.length) {
    allTransactions.value = await useTransactions().fetchTransactionData() ?? []
  }
})

const handleEdit = async ({ id, payload }) => {
  await useTransactions().updateTransaction(id, payload)
  const idx = allTransactions.value.findIndex((t) => t.id === id)
  if (idx !== -1) allTransactions.value[idx] = { ...allTransactions.value[idx], ...payload }
  emit('edit')
}

const handleRemove = async (id) => {
  await useTransactions().deleteTransaction(id)
  allTransactions.value = allTransactions.value.filter((t) => t.id !== id)
  emit('remove')
}

const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)

const formatTime = (dateString) => {
  const date = new Date(dateString)
  const now  = new Date()
  if (date.toDateString() === now.toDateString())
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (date.toDateString() === yesterday.toDateString()) return 'Ontem'
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}
</script>
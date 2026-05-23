<template>
  <div class="w-full flex flex-col gap-4">
    <div class="w-full">
      <h1 class="text-xl font-bold">Fluxo de Caixa</h1>
      <p class="text-primary-text mt-2 text-xs">
        REGISTRE NOVAS TRANSAÇÕES E GESTÃO DE COMISSÕES
      </p>
    </div>
    <div class="w-full flex flex-col gap-4">
      <CardCashFlow
        :daily_balance="cashFlowData?.daily_balance"
        :daily_goal="cashFlowData?.daily_goal"
      />
      <TransactionsTabs :barbers="barbers" @save-transaction="handleSave" />
      <RecentTransactions
        :recent-activities="transactionData"
        @edit="refreshAll"
        @remove="refreshAll"
      />
    </div>
  </div>
</template>

<script setup>
import CardCashFlow from '~/components/transactions/cardCashFlow.vue'
import RecentTransactions from '~/components/transactions/recentTransactions.vue'
import TransactionsTabs from '~/components/transactions/transactionsTabs.vue'

definePageMeta({ middleware: 'auth' })

const [
  { data: cashFlowData,    refresh: refreshCashFlow },
  { data: transactionData, refresh: refreshTransactions },
  { data: barbers },
] = await Promise.all([
  useAsyncData('transactions-cashflow', () => useTransactions().fetchCashFlow()),
  useAsyncData('transactions-list',     () => useTransactions().fetchTransactionData()),
  useAsyncData('barbers',               () => useBarbers().fetchBarbers()),
])

const refreshAll = () => Promise.all([refreshCashFlow(), refreshTransactions()])

const handleSave = async (payload) => {
  await useTransactions().createTransaction(payload)
  await refreshAll()
}
</script>
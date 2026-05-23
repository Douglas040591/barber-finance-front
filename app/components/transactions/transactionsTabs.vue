<script setup>
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import TransactionIncomeForm from './transactionIncomeForm.vue'
import TransactionExpenseForm from './transactionExpenseForm.vue'

const props = defineProps({
  barbers: { type: Array, default: () => [] },
})

const emit = defineEmits(['save-transaction'])
</script>

<template>
  <Tabs default-value="addTransaction" class="w-full rounded-xl border bg-card p-4">
    <TabsList class="grid w-full grid-cols-2">
      <TabsTrigger value="addTransaction">Entrada</TabsTrigger>
      <TabsTrigger value="expenseTransaction">Saída</TabsTrigger>
    </TabsList>

    <TabsContent value="addTransaction">
      <TransactionIncomeForm
        :barbers="props.barbers"
        @save-transaction="emit('save-transaction', $event)"
      />
    </TabsContent>

    <TabsContent value="expenseTransaction">
      <TransactionExpenseForm
        @save-transaction="emit('save-transaction', $event)"
      />
    </TabsContent>
  </Tabs>
</template>
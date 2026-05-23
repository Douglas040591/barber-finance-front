<template>
  <!-- Desktop: tabela completa -->
  <div class="hidden md:block rounded-lg border overflow-hidden">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Tipo</TableHead>
          <TableHead>Descrição</TableHead>
          <TableHead>Barbeiro</TableHead>
          <TableHead>Método</TableHead>
          <TableHead>Valor</TableHead>
          <TableHead>Data</TableHead>
          <TableHead class="text-right">Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="tx in transactions" :key="tx.id">
          <TableCell>
            <span
              class="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
              :class="tx.type === 'entrada'
                ? 'bg-green-500/15 text-green-500'
                : 'bg-red-500/15 text-red-400'"
            >
              <ArrowUpRight v-if="tx.type === 'entrada'" class="size-3" />
              <ArrowDownLeft v-else class="size-3" />
              {{ tx.type === 'entrada' ? 'Entrada' : 'Saída' }}
            </span>
          </TableCell>
          <TableCell class="font-medium">
            {{ tx.service_name || tx.category || '—' }}
          </TableCell>
          <TableCell class="text-muted-foreground text-sm">
            {{ tx.barbers?.name || '—' }}
          </TableCell>
          <TableCell>
            <Badge variant="outline" class="text-xs capitalize">
              {{ tx.payment_method }}
            </Badge>
          </TableCell>
          <TableCell
            class="font-semibold"
            :class="tx.type === 'entrada' ? 'text-green-500' : 'text-red-400'"
          >
            {{ tx.type === 'entrada' ? '+' : '-' }}{{ formatCurrency(tx.amount) }}
          </TableCell>
          <TableCell class="text-muted-foreground text-sm">
            {{ formatDate(tx.created_at) }}
          </TableCell>
          <TableCell class="text-right">
            <div class="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon"
                class="size-8 hover:bg-yellow-500/10 hover:text-yellow-400"
                @click="openEdit(tx)"
              >
                <Pencil class="size-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                class="size-8 hover:bg-red-500/10 hover:text-red-400"
                @click="openDelete(tx)"
              >
                <Trash2 class="size-3.5" />
              </Button>
            </div>
          </TableCell>
        </TableRow>

        <TableRow v-if="!transactions?.length">
          <TableCell colspan="7" class="text-center text-xs text-muted-foreground py-8">
            Nenhuma transação encontrada
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>

  <!-- Mobile: cards -->
  <div class="flex flex-col gap-3 md:hidden">
    <div
      v-for="tx in transactions"
      :key="tx.id"
      class="rounded-lg border bg-card p-4"
    >
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-3">
          <div
            class="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
            :class="tx.type === 'entrada' ? 'bg-green-500/15 text-green-500' : 'bg-red-500/15 text-red-400'"
          >
            <ArrowUpRight v-if="tx.type === 'entrada'" class="size-4" />
            <ArrowDownLeft v-else class="size-4" />
          </div>
          <div>
            <p class="font-semibold text-sm leading-tight">
              {{ tx.service_name || tx.category || '—' }}
            </p>
            <p class="text-xs text-muted-foreground mt-0.5">
              {{ tx.barbers?.name || tx.notes || '—' }}
            </p>
          </div>
        </div>

        <div class="text-right shrink-0">
          <p
            class="font-bold text-sm"
            :class="tx.type === 'entrada' ? 'text-green-500' : 'text-red-400'"
          >
            {{ tx.type === 'entrada' ? '+' : '-' }}{{ formatCurrency(tx.amount) }}
          </p>
          <p class="text-xs text-muted-foreground mt-0.5">{{ formatDate(tx.created_at) }}</p>
        </div>
      </div>

      <div class="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
        <Badge variant="outline" class="text-xs capitalize">{{ tx.payment_method }}</Badge>
        <div class="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            class="size-7 hover:bg-yellow-500/10 hover:text-yellow-400"
            @click="openEdit(tx)"
          >
            <Pencil class="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            class="size-7 hover:bg-red-500/10 hover:text-red-400"
            @click="openDelete(tx)"
          >
            <Trash2 class="size-3" />
          </Button>
        </div>
      </div>
    </div>

    <p v-if="!transactions?.length" class="text-center text-xs text-muted-foreground py-6">
      Nenhuma transação encontrada
    </p>
  </div>
  
  <Dialog v-model:open="editOpen">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Editar Transação</DialogTitle>
        <DialogDescription>Altere os campos desejados e salve.</DialogDescription>
      </DialogHeader>

      <form @submit="onEditSubmit" class="space-y-4 pt-2">
        <VeeField v-slot="{ value, errors }" name="amount">
          <Field :data-invalid="!!errors.length">
            <FieldLabel for="edit-amount">Valor (R$)</FieldLabel>
            <NumberField
              id="edit-amount"
              :min="0.01"
              :step="0.01"
              locale="pt-BR"
              :format-options="{ style: 'currency', currency: 'BRL' }"
              :model-value="value"
              @update:model-value="(v) => setFieldValue('amount', v ?? undefined)"
            >
              <NumberFieldContent>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldContent>
            </NumberField>
            <FieldError v-if="errors.length" :errors="errors" />
          </Field>
        </VeeField>

        <FormField v-slot="{ value, handleChange }" name="payment_method">
          <FormItem>
            <FormLabel>Método de Pagamento</FormLabel>
            <PaymentMethodSelector :model-value="value" @update:model-value="handleChange" />
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="notes">
          <FormItem>
            <FormLabel>Observações</FormLabel>
            <FormControl>
              <Textarea v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <DialogFooter>
          <Button type="button" variant="outline" @click="editOpen = false">Cancelar</Button>
          <Button type="submit">Salvar</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
  <AlertDialog v-model:open="deleteOpen">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Remover transação?</AlertDialogTitle>
        <AlertDialogDescription>
          Essa ação não pode ser desfeita. A transação será removida permanentemente.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancelar</AlertDialogCancel>
        <AlertDialogAction
          class="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          @click="confirmDelete"
        >
          Remover
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowUpRight, ArrowDownLeft, Pencil, Trash2 } from 'lucide-vue-next'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import { Badge }    from '@/components/ui/badge'
import { Button }   from '@/components/ui/button'
import { Field as VeeField } from 'vee-validate'
import { Field, FieldLabel, FieldError } from '@/components/ui/field'
import {
  NumberField, NumberFieldContent,
  NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput,
} from '@/components/ui/number-field'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import PaymentMethodSelector from './paymentMethodSelector.vue'

const props = defineProps({
  transactions: { type: Array, default: () => [] },
})

const emit = defineEmits(['edit', 'remove'])

const editOpen   = ref(false)
const editTarget = ref(null)

const editSchema = toTypedSchema(z.object({
  amount:         z.coerce.number().min(0.01, 'Valor obrigatório'),
  payment_method: z.enum(['pix', 'cartao', 'dinheiro']),
  notes:          z.string().optional(),
}))

const { handleSubmit: handleEditSubmit, resetForm, setValues, setFieldValue } = useForm({
  validationSchema: editSchema,
})

const openEdit = (tx) => {
  editTarget.value = tx
  setValues({
    amount:         tx.amount,
    payment_method: tx.payment_method,
    notes:          tx.notes ?? '',
  })
  editOpen.value = true
}

const onEditSubmit = handleEditSubmit((values) => {
  emit('edit', { id: editTarget.value.id, payload: values })
  editOpen.value = false
  resetForm()
})

const deleteOpen   = ref(false)
const deleteTarget = ref(null)

const openDelete = (tx) => {
  deleteTarget.value = tx
  deleteOpen.value   = true
}

const confirmDelete = () => {
  emit('remove', deleteTarget.value.id)
  deleteOpen.value = false
}

const formatCurrency = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v ?? 0)

const formatDate = (dateString) => {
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
<script setup>
import { z } from 'zod'
import { useForm, Field as VeeField } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import PaymentMethodSelector from './paymentMethodSelector.vue'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'

const emit = defineEmits(['save-transaction'])

const schema = toTypedSchema(
  z.object({
    category: z.enum(
      ['produtos', 'equipamentos', 'aluguel', 'marketing', 'utilidades', 'salarios', 'manutencao', 'outros'],
      { required_error: 'Selecione uma categoria' }
    ),
    amount: z
      .number({ required_error: 'Informe um valor', invalid_type_error: 'Informe um valor' })
      .min(0.01, 'O valor deve ser maior que zero'),
    payment_method: z.enum(['pix', 'cartao', 'dinheiro'], {
      required_error: 'Selecione um método',
    }),
    card_fee_rate: z.number().min(0).max(1).optional(),
    supplier: z.string().optional(),
    receipt_number: z.string().optional(),
    notes: z.string().optional(),
  })
)

const { handleSubmit, resetForm, setFieldValue, values } = useForm({
  validationSchema: schema,
  initialValues: {
    payment_method: 'dinheiro',
    supplier: '',
    receipt_number: '',
    notes: '',
  },
})

const onSubmit = handleSubmit((formValues) => {
  emit('save-transaction', { ...formValues, type: 'saida' })
  resetForm()
})
</script>

<template>
  <form @submit="onSubmit" class="space-y-4 py-4">
    <FormField v-slot="{ componentField }" name="category">
      <FormItem>
        <FormLabel>Categoria</FormLabel>
        <Select v-bind="componentField">
          <FormControl>
            <SelectTrigger><SelectValue placeholder="Selecione a categoria" /></SelectTrigger>
          </FormControl>
          <SelectContent>
            <SelectItem value="produtos">Produtos</SelectItem>
            <SelectItem value="equipamentos">Equipamentos</SelectItem>
            <SelectItem value="aluguel">Aluguel</SelectItem>
            <SelectItem value="salarios">Salários</SelectItem>
            <SelectItem value="utilidades">Contas (Luz/Água)</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
            <SelectItem value="manutencao">Manutenção</SelectItem>
            <SelectItem value="outros">Outros</SelectItem>
          </SelectContent>
        </Select>
        <FormMessage />
      </FormItem>
    </FormField>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <VeeField v-slot="{ value, errors }" name="amount">
        <Field :data-invalid="!!errors.length">
          <FieldLabel for="amount">Valor Bruto (R$)</FieldLabel>
          <NumberField
            id="amount"
            :min="0.01"
            :step="10.00"
            locale="pt-BR"
            :format-options="{
              style: 'currency',
              currency: 'BRL',
            }"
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
    </div>

    <FormField v-slot="{ value, handleChange }" name="payment_method">
      <FormItem>
        <FormLabel>Pagamento</FormLabel>
        <PaymentMethodSelector :model-value="value" @update:model-value="handleChange" />
        <FormMessage />
      </FormItem>
    </FormField>

    <VeeField v-if="values.payment_method === 'cartao'" v-slot="{ value, errors }" name="card_fee_rate">
      <Field :data-invalid="!!errors.length">
        <FieldLabel for="card_fee_rate">Taxa do Cartão</FieldLabel>
        <NumberField
          id="card_fee_rate"
          :min="0"
          :max="1"
          :step="0.001"
          :format-options="{
            style: 'percent',
            minimumFractionDigits: 1,
          }"
          :model-value="value"
          @update:model-value="(v) => setFieldValue('card_fee_rate', v ?? undefined)"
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

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FormField v-slot="{ componentField }" name="supplier">
        <FormItem>
          <FormLabel>Fornecedor</FormLabel>
          <FormControl>
            <Input placeholder="Nome do fornecedor" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField v-slot="{ componentField }" name="receipt_number">
        <FormItem>
          <FormLabel>Nº Recibo</FormLabel>
          <FormControl>
            <Input placeholder="Número do recibo" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
    </div>

    <FormField v-slot="{ componentField }" name="notes">
      <FormItem>
        <FormLabel>Observações</FormLabel>
        <FormControl>
          <Textarea v-bind="componentField" />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>

    <Button type="submit" variant="destructive" class="w-full">Registrar Saída</Button>
  </form>
</template>
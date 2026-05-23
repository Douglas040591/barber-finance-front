<script setup>
import { z } from 'zod'
import { useForm, Field as VeeField } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import PaymentMethodSelector from './paymentMethodSelector.vue'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'

const props = defineProps({
  barbers: { type: Array, default: () => [] },
})

const emit = defineEmits(['save-transaction'])

const schema = toTypedSchema(
  z.object({
    service_name: z.string().min(1, 'O nome do serviço é obrigatório'),
    amount: z
      .number({ required_error: 'Informe um valor', invalid_type_error: 'Informe um valor' })
      .min(0.01, 'O valor deve ser maior que zero'),
    payment_method: z.enum(['pix', 'cartao', 'dinheiro'], {
      required_error: 'Selecione um método',
    }),
    barber_id: z.string().uuid('Selecione um barbeiro válido').optional().or(z.literal('')),
    card_fee_rate: z.number().min(0).max(1).optional(),
    notes: z.string().optional(),
  })
)

const { handleSubmit, resetForm, setFieldValue, values } = useForm({
  validationSchema: schema,
  initialValues: {
    service_name: '',
    payment_method: 'pix',
    barber_id: undefined,
    notes: '',
  },
})

const onSubmit = handleSubmit((formValues) => {
  emit('save-transaction', { ...formValues, type: 'entrada' })
  resetForm()
})
</script>

<template>
  <form @submit="onSubmit" class="space-y-4 py-4">
    <FormField v-slot="{ componentField }" name="service_name">
      <FormItem>
        <FormLabel class="text-primary-text">Nome do Serviço</FormLabel>
        <FormControl>
          <Input placeholder="Ex: Corte e Barba" v-bind="componentField" />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <VeeField v-slot="{ value, errors }" name="amount">
        <Field :data-invalid="!!errors.length">
          <FieldLabel class="text-primary-text" for="amount">Valor (R$)</FieldLabel>
          <NumberField
            id="amount"
            :min="0.01"
            :step="0.01"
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

      <FormField v-slot="{ componentField }" name="barber_id">
        <FormItem>
          <FormLabel class="text-primary-text">Barbeiro</FormLabel>
          <Select v-bind="componentField">
            <FormControl>
              <SelectTrigger><SelectValue placeholder="Selecione o barbeiro" /></SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem v-for="b in props.barbers" :key="b.id" :value="b.id">
                {{ b.name }}
              </SelectItem>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      </FormField>
    </div>

    <FormField v-slot="{ value, handleChange }" name="payment_method">
      <FormItem>
        <FormLabel class="text-primary-text">Método de Pagamento</FormLabel>
        <PaymentMethodSelector :model-value="value" @update:model-value="handleChange" />
        <FormMessage />
      </FormItem>
    </FormField>

    <VeeField v-if="values.payment_method === 'cartao'" v-slot="{ value, errors }" name="card_fee_rate">
      <Field :data-invalid="!!errors.length">
        <FieldLabel class="text-primary-text" for="card_fee_rate">Taxa do Cartão</FieldLabel>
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

    <FormField v-slot="{ componentField }" name="notes">
      <FormItem>
        <FormLabel class="text-primary-text">Observações</FormLabel>
        <FormControl>
          <Textarea v-bind="componentField" />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>

    <Button type="submit" class="w-full">Registrar Entrada</Button>
  </form>
</template>
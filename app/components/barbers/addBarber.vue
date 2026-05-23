<template>
  <div class="w-full">
    <Dialog v-model:open="open">
      <DialogTrigger as-child>
        <Button><UserPlusIcon class="size-4 mr-2" /> Adicionar Barbeiro</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicionar Barbeiro</DialogTitle>
          <DialogDescription>
            Preencha os dados do novo barbeiro. Ele ficará vinculado à sua conta.
          </DialogDescription>
        </DialogHeader>

        <form @submit="onSubmit" class="space-y-4 pt-2">
          <FormField v-slot="{ componentField }" name="name">
            <FormItem>
              <FormLabel>Nome</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Gabriel Santos" v-bind="componentField" />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <VeeField v-slot="{ value, errors }" name="commission_rate">
            <Field :data-invalid="!!errors.length">
              <FieldLabel for="commission_rate">Taxa de Comissão</FieldLabel>
              <NumberField
                id="commission_rate"
                :min="0"
                :max="1"
                :step="0.01"
                :format-options="{
                  style: 'percent',
                  minimumFractionDigits: 0,
                }"
                :model-value="value"
                @update:model-value="(v) => setFieldValue('commission_rate', v ?? undefined)"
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

          <FormField v-slot="{ value, handleChange }" name="phone">
            <FormItem>
              <FormLabel>Telefone <span class="text-muted-foreground text-xs">(opcional)</span></FormLabel>
              <FormControl>
                <Input
                  v-maska="'(##) #####-####'"
                  :value="value"
                  placeholder="(11) 91234-5678"
                  @input="handleChange"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <DialogFooter class="pt-2">
            <Button type="button" variant="outline" @click="open = false">Cancelar</Button>
            <Button type="submit">Salvar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { z } from 'zod'
import { useForm, Field as VeeField } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { UserPlusIcon } from 'lucide-vue-next'
import { vMaska } from 'maska/vue'
import {
  Dialog, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog'
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { Field, FieldLabel, FieldError } from '@/components/ui/field'
import {
  NumberField, NumberFieldContent,
  NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput,
} from '@/components/ui/number-field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const emit = defineEmits(['save-barber'])

const open = ref(false)

const schema = toTypedSchema(
  z.object({
    name: z.string().min(1, 'O nome é obrigatório'),
    commission_rate: z
      .number({ required_error: 'Informe a taxa de comissão', invalid_type_error: 'Informe a taxa de comissão' })
      .min(0, 'Mínimo 0%')
      .max(1, 'Máximo 100%'),
    phone: z.string().optional(),
  })
)

const { handleSubmit, resetForm, setFieldValue } = useForm({
  validationSchema: schema,
  initialValues: {
    name: '',
    phone: '',
  },
})

const onSubmit = handleSubmit((values) => {
  emit('save-barber', values)
  resetForm()
  open.value = false
})
</script>
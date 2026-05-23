<template>
  <div class="w-full max-w-85 flex flex-col">

    <div class="mb-8">
      <h1 class="text-2xl font-bold  mb-1 tracking-tight">
        Bem-vindo de volta
      </h1>
      <p class="text-sm text-primary/40 font-light">
        Entre na sua conta para continuar
      </p>
    </div>

    <form @submit="onSubmit" class="flex flex-col gap-5">

      <FormField v-slot="{ componentField }" name="email">
        <FormItem>
          <FormLabel class="text-[10px] font-medium uppercase tracking-[0.12em] text-primary/55">
            E-mail
          </FormLabel>
          <FormControl>
            <Input v-bind="componentField" type="email" placeholder="seu@email.com" class="bg-white/4 border-white/8 placeholder:text-gray-50/25
                     focus-visible:ring-0 focus-visible:border-primary/45
                     h-11 rounded-lg transition-colors" />
          </FormControl>
          <FormMessage class="text-xs text-red-400/80" />
        </FormItem>
      </FormField>

      <FormField v-slot="{ componentField }" name="password">
        <FormItem>
          <div class="flex items-center justify-between mb-2">
            <FormLabel class="text-[10px] font-medium uppercase tracking-[0.12em] text-primary/55 mb-0">
              Senha
            </FormLabel>
            <a href="#" class="text-[11px] text-primary/60 hover:text-primary transition-colors">
              Esqueceu a senha?
            </a>
          </div>
          <FormControl>
            <Input v-bind="componentField" type="password" placeholder="••••••••" class="bg-white/4 border-white/8 placeholder:text-gray-50/25
                     focus-visible:ring-0 focus-visible:border-primary/45
                     h-11 rounded-lg transition-colors" />
          </FormControl>
          <FormMessage class="text-xs text-red-400/80" />
        </FormItem>
      </FormField>

      <Button type="submit" :disabled="isLoading" class="h-11 w-full mt-1 rounded-lg text-[13px] font-medium uppercase tracking-[0.08em]
               bg-primary/80 hover:bg-primary text-black
               disabled:bg-white/10 disabled:text-white/30
               transition-all duration-200 border-0">
        {{ isLoading ? 'Entrando…' : 'Entrar' }}
      </Button>

    </form>

  </div>
</template>

<script setup>
definePageMeta({
  layout: 'login',
})

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { z } from 'zod'

const isLoading = ref(false)
const router = useRouter()

const schema = toTypedSchema(
  z.object({
    email: z.string().email({ message: 'Email inválido' }),
    password: z.string().min(1, { message: 'Digite a sua senha' }),
  })
)

const form = useForm({
  validationSchema: schema,
  initialValues: { email: '', password: '' },
})

const onSubmit = form.handleSubmit(async (values) => {
  isLoading.value = true
  const data = await useAuth().login(values.email, values.password)
  isLoading.value = false
  if (data) router.push('/dashboard')
})
</script>
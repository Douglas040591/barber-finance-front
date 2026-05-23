<template>
  <div class="w-full flex flex-col gap-3">
    <p class="font-medium">Barbeiros Cadastrados</p>
    <Card v-for="barber in barberData" :key="barber.id" class="border-none shadow-none p-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4">
          <div class="relative">
            <Avatar class="w-12 h-12">
              <AvatarImage :src="barber.avatar_url" :alt="barber.name" />
              <AvatarFallback>{{ initials(barber.name) }}</AvatarFallback>
            </Avatar>
            <span class="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background"
              :class="barber.active ? 'bg-green-500' : 'bg-yellow-500'" />
          </div>

          <div>
            <p class="font-semibold leading-tight">{{ barber.name }}</p>
            <p class="text-sm text-muted-foreground flex items-center gap-1 mt-0.5" v-if="barber.phone">
              <Phone class="size-3" />
              {{ formatPhone(barber.phone) }}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-1">
          <Button class="bg-transparent text-white hover:bg-yellow-400 hover:text-black" size="icon"
            @click="emit('edit', barber)">
            <Pencil class="size-4" />
          </Button>
          <Button class="bg-transparent text-white hover:bg-red-400 hover:text-black" size="icon"
            @click="emit('remove', barber.id)">
            <Trash2 class="size-4" />
          </Button>
        </div>
      </div>
    </Card>

    <p v-if="!barberData?.length" class="text-center text-xs font-light text-muted-foreground py-4">
      Nenhum barbeiro cadastrado
    </p>
  </div>
</template>

<script setup>
import { Phone, Pencil, Trash2 } from 'lucide-vue-next'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'

const props = defineProps({
  barberData: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['edit', 'remove'])

const initials = (name = '') =>
  name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
const formatPhone = (phone = '') => {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 11)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
  if (digits.length === 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  return phone
}
</script>
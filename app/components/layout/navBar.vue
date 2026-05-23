<template>
  <header class="w-full border-b bg-sidebar">
    <div class="max-w-300 mx-auto flex h-16 items-center justify-between px-4">

      <div class="flex items-center gap-2">
        <Logo :size="75" />
      </div>

      <nav class="hidden md:flex items-center gap-6">
        <NuxtLink v-for="item in menuData.links" :key="item.to" :to="item.to" class="text-sm font-medium transition"
          :class="isActive(item.to) ? 'text-primary' : 'text-muted-foreground hover:text-primary'">
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="hidden md:flex items-center gap-2">
        <Button v-for="action in menuData.actions" :key="action.label"
          :variant="action.variant === 'outline' ? 'outline' : 'default'" size="sm" @click="action.onClick">
          {{ action.label }}
        </Button>
      </div>

      <!-- <div class="md:hidden">
        <Sheet>
          <SheetTrigger as-child>
            <Button variant="outline" size="icon">
              <Menu />
            </Button>
          </SheetTrigger>

          <SheetContent side="right" class="w-75">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>

            <nav class="flex flex-col gap-4 mt-6">
              <NuxtLink v-for="item in menuData.links" :key="item.to" :to="item.to" class="text-sm font-medium"
                :class="isActive(item.to) ? 'text-primary' : 'text-muted-foreground'">
                {{ item.label }}
              </NuxtLink>
            </nav>
            <div class="flex flex-col gap-2 mt-6">
              <Button v-for="action in menuData.actions" :key="action.label"
                :variant="action.variant === 'outline' ? 'outline' : 'default'" class="w-full" @click="action.onClick">
                {{ action.label }}
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div> -->
    </div>
  </header>
</template>

<script setup>
import Logo from '../icons/logo.vue'
import { Menu } from 'lucide-vue-next'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet'


const route = useRoute()

const menuData = {
  links: [
    { label: 'Início', to: '/dashboard' },
    { label: 'Gerenciar Barbeiros', to: '/barbers' },
    { label: 'Lançamentos', to: '/transactions' },
    { label: 'Relatórios', to: '/reports' }
  ],
  actions: [
    { label: 'Logout', variant: 'outline', onClick: () => console.log('logout') }
  ]
}

const isActive = (path) => route.path.startsWith(path)
</script>
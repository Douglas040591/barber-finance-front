<template>
  <Loading />
  <Toaster position="top-center" />
  <div class="w-full bg-background">
    <nav-bar />
    <div class="w-full max-w-300 mx-auto flex flex-col gap-4 md:gap-6 mb-20 p-4 md:mb-0 md:p-6">
      <slot />
    </div>
    <mobile-bottom-bar />
  </div>
</template>
<script setup>
import 'vue-sonner/style.css'
import { Toaster } from '@/components/ui/sonner'
import MobileBottomBar from '~/components/layout/mobileBottomBar.vue'
import NavBar from '~/components/layout/navBar.vue'
import Loading from '~/components/layout/loading.vue';
</script>

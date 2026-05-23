<script setup lang="ts">
import Logo from '~/components/icons/logo.vue';

</script>

<template>
  <div class="relative w-full h-screen flex items-center justify-center 
              overflow-hidden bg-[#0A0A0A]">

    <div class="hidden lg:flex flex-col justify-between w-[44%] h-full 
                bg-[#111111] px-10 py-12 relative overflow-hidden shrink-0">

      <div class="absolute -top-20 -left-20 w-80 h-80 rounded-full 
                  border border-primary/10 pointer-events-none" />
      <div class="absolute -top-10 -left-10 w-44 h-44 rounded-full 
                  border border-primary/15 pointer-events-none" />

      <div class="flex items-center gap-3 z-10">
        <Logo :size="156" />
      </div>

      <div class="z-10">
        <div class="w-8 h-px bg-primary/70 mb-4" />
        <h2 class="text-3xl font-bold text-white leading-snug mb-3">
          Gestão que<br><em class="text-primary not-italic">respeita</em><br>seu ofício.
        </h2>
        <p class="text-sm text-primary/40 font-light leading-relaxed">
          Controle financeiro, agenda e equipe — tudo em um lugar.
        </p>
      </div>
    </div>

    <div class="flex-1 flex items-center justify-center h-full 
                bg-[#0F0F0F] relative px-8">
      <slot />
    </div>

  </div>
  <Toaster position="top-center" />
</template>
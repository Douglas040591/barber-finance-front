<template>
  <Transition name="loading-fade">
    <div
      v-show="visible"
      id="loading"
      class="w-full h-screen fixed inset-0 bg-background z-999 overflow-hidden"
    >
      <div class="w-full h-full flex flex-col items-center justify-center">
        <DotLottieVue
          class="w-24 h-24"
          autoplay
          loop
          src="https://lottie.host/8ea8413d-97a8-490b-89aa-46755ea291e0/6NWFxoGkYz.lottie"
        />
        <p class="text-center font-bold">Carregando ...</p>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { DotLottieVue } from '@lottiefiles/dotlottie-vue'

const visible = useState('loading-visible', () => true)
</script>

<style scoped>
.loading-fade-enter-active {
  transition: opacity 0.2s ease;
}
.loading-fade-leave-active {
  transition: opacity 0.5s ease;
}
.loading-fade-enter-from,
.loading-fade-leave-to {
  opacity: 0;
}
</style>
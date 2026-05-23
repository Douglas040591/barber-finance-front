<script setup>
import { QrCode, CreditCard, Banknote } from 'lucide-vue-next'

const props = defineProps({
  modelValue: { type: String, default: null },
})

const emit = defineEmits(['update:modelValue'])

const methods = [
  { value: 'pix',      label: 'PIX',     icon: QrCode    },
  { value: 'cartao',   label: 'CARTÃO',  icon: CreditCard },
  { value: 'dinheiro', label: 'Dinheiro', icon: Banknote  },
]

function select(value) {
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="grid grid-cols-3 gap-2">
    <button
      v-for="method in methods"
      :key="method.value"
      type="button"
      @click="select(method.value)"
      :class="[
        'flex flex-col items-center justify-center gap-2 rounded-lg border-2 py-4 px-2 transition-all',
        'hover:border-primary/60 hover:bg-primary/5',
        modelValue === method.value
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-border bg-muted text-muted-foreground',
      ]"
    >
      <component :is="method.icon" class="size-6" />
      <span class="text-xs font-semibold tracking-wide">{{ method.label }}</span>
    </button>
  </div>
</template>
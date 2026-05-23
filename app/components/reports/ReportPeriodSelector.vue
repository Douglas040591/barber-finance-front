<template>
  <div class="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
    <button
      v-for="opt in periodOptions"
      :key="opt.value"
      type="button"
      @click="select(opt)"
      :class="[
        'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all',
        isActive(opt)
          ? 'bg-primary text-primary-foreground'
          : 'bg-muted text-muted-foreground hover:text-foreground',
      ]"
    >
      {{ opt.label }}
    </button>

    <Popover v-model:open="popoverOpen">
      <PopoverTrigger as-child>
        <button
          type="button"
          :class="[
            'shrink-0 flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all',
            modelValue.period === 'custom'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:text-foreground',
          ]"
        >
          <CalendarIcon class="size-3.5" />
          {{ customLabel }}
        </button>
      </PopoverTrigger>

      <PopoverContent class="w-auto p-3" align="end">
        <RangeCalendar
          v-model="range"
          locale="pt-BR"
          :number-of-months="1"
          @update:model-value="onRangeChange"
        />
      </PopoverContent>
    </Popover>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { CalendarIcon } from 'lucide-vue-next'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RangeCalendar } from '@/components/ui/range-calendar'

const props = defineProps({
  modelValue: { type: Object, required: true },
})
const emit = defineEmits(['update:modelValue'])

const periodOptions = [
  { label: 'Hoje',   value: 'day'   },
  { label: 'Semana', value: 'week'  },
  { label: 'Mês',    value: 'month' },
]

const popoverOpen = ref(false)

const range = ref({ start: undefined, end: undefined })

const isActive = (opt) => props.modelValue.period === opt.value

const customLabel = computed(() => {
  if (
    props.modelValue.period === 'custom' &&
    props.modelValue.start_date &&
    props.modelValue.end_date
  ) {
    const fmt = (d) =>
      new Date(d + 'T00:00:00').toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
      })
    return `${fmt(props.modelValue.start_date)} – ${fmt(props.modelValue.end_date)}`
  }
  return 'Personalizado'
})

const select = (opt) => emit('update:modelValue', { period: opt.value })

const toIso = (calDate) =>
  `${calDate.year}-${String(calDate.month).padStart(2, '0')}-${String(calDate.day).padStart(2, '0')}`

const onRangeChange = (value) => {
  if (!value?.start || !value?.end) return

  emit('update:modelValue', {
    period: 'custom',
    start_date: toIso(value.start),
    end_date: toIso(value.end),
  })

  popoverOpen.value = false
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
<template>
  <div class="w-full flex flex-col gap-3">

    <!-- Header -->
    <div class="flex items-center justify-between">
      <p class="font-semibold text-sm">Histórico de Transações</p>
      <button
        type="button"
        class="text-primary text-xs font-medium flex items-center gap-1 hover:underline"
        @click="emit('export-pdf')"
      >
        <FileDown class="size-3.5" /> Ver PDF
      </button>
    </div>

    <!-- Desktop table -->
    <Card class="overflow-hidden hidden md:block">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead class="text-xs w-8"></TableHead>
            <TableHead class="text-xs">Serviço / Categoria</TableHead>
            <TableHead class="text-xs">Barbeiro</TableHead>
            <TableHead class="text-xs">Método</TableHead>
            <TableHead class="text-xs">Valor</TableHead>
            <TableHead class="text-xs">Líquido</TableHead>
            <TableHead class="text-xs">Comissão</TableHead>
            <TableHead class="text-xs text-right">Data</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="tx in transactions" :key="tx.id">
            <!-- Tipo -->
            <TableCell class="pr-0">
              <div
                class="w-7 h-7 rounded-full flex items-center justify-center"
                :class="tx.type === 'entrada'
                  ? 'bg-green-500/15 text-green-500'
                  : 'bg-red-500/15 text-red-400'"
              >
                <ArrowUpRight v-if="tx.type === 'entrada'" class="size-3.5" />
                <ArrowDownLeft v-else class="size-3.5" />
              </div>
            </TableCell>

            <!-- Serviço / Categoria -->
            <TableCell>
              <p class="font-medium text-sm leading-tight">
                {{ tx.service_name || categoryLabel(tx.category) }}
              </p>
              <p v-if="tx.supplier" class="text-xs text-muted-foreground mt-0.5">
                Fornecedor: {{ tx.supplier }}
              </p>
              <p v-if="tx.notes" class="text-xs text-muted-foreground mt-0.5 italic">
                {{ tx.notes }}
              </p>
            </TableCell>

            <!-- Barbeiro -->
            <TableCell class="text-sm">
              <span v-if="tx.barbers?.name">{{ tx.barbers.name }}</span>
              <span v-else class="text-muted-foreground text-xs">Sem barbeiro</span>
            </TableCell>

            <!-- Método -->
            <TableCell>
              <Badge variant="outline" class="text-xs capitalize gap-1">
                <QrCode v-if="tx.payment_method === 'pix'" class="size-3" />
                <CreditCard v-else-if="tx.payment_method === 'cartao'" class="size-3" />
                <Banknote v-else class="size-3" />
                {{ methodLabel(tx.payment_method) }}
              </Badge>
            </TableCell>

            <!-- Valor bruto -->
            <TableCell
              class="font-semibold text-sm"
              :class="tx.type === 'entrada' ? 'text-green-500' : 'text-red-400'"
            >
              {{ tx.type === 'entrada' ? '+' : '-' }}{{ formatCurrency(tx.amount) }}
            </TableCell>

            <!-- Líquido -->
            <TableCell class="text-sm text-muted-foreground">
              {{ formatCurrency(tx.net_amount) }}
              <span v-if="tx.card_fee_rate" class="text-xs block text-rose-400">
                Taxa {{ (tx.card_fee_rate * 100).toFixed(1) }}%
              </span>
            </TableCell>

            <!-- Comissão -->
            <TableCell class="text-sm">
              <span v-if="tx.commission > 0" class="text-primary font-medium">
                {{ formatCurrency(tx.commission) }}
              </span>
              <span v-else class="text-muted-foreground text-xs">—</span>
            </TableCell>

            <!-- Data -->
            <TableCell class="text-xs text-muted-foreground text-right">
              {{ formatDate(tx.created_at) }}
            </TableCell>
          </TableRow>

          <TableRow v-if="!transactions?.length">
            <TableCell colspan="8" class="text-center text-xs text-muted-foreground py-8">
              Nenhuma transação no período
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Card>

    <!-- Mobile cards -->
    <div class="flex flex-col gap-2 md:hidden">
      <div
        v-for="tx in transactions"
        :key="tx.id"
        class="rounded-lg border bg-card p-3"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <div
              class="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              :class="tx.type === 'entrada'
                ? 'bg-green-500/15 text-green-500'
                : 'bg-red-500/15 text-red-400'"
            >
              <ArrowUpRight v-if="tx.type === 'entrada'" class="size-4" />
              <ArrowDownLeft v-else class="size-4" />
            </div>
            <div class="min-w-0">
              <p class="font-medium text-sm leading-tight truncate">
                {{ tx.service_name || categoryLabel(tx.category) }}
              </p>
              <p class="text-xs text-muted-foreground mt-0.5">
                {{ tx.barbers?.name || 'Sem barbeiro' }}
              </p>
            </div>
          </div>

          <div class="text-right shrink-0">
            <p
              class="font-bold text-sm"
              :class="tx.type === 'entrada' ? 'text-green-500' : 'text-red-400'"
            >
              {{ tx.type === 'entrada' ? '+' : '-' }}{{ formatCurrency(tx.amount) }}
            </p>
            <p class="text-xs text-muted-foreground">{{ formatDate(tx.created_at) }}</p>
          </div>
        </div>

        <div class="flex items-center justify-between mt-2.5 pt-2.5 border-t border-border/50">
          <div class="flex items-center gap-2">
            <Badge variant="outline" class="text-xs gap-1">
              <QrCode v-if="tx.payment_method === 'pix'" class="size-3" />
              <CreditCard v-else-if="tx.payment_method === 'cartao'" class="size-3" />
              <Banknote v-else class="size-3" />
              {{ methodLabel(tx.payment_method) }}
            </Badge>
            <span v-if="tx.card_fee_rate" class="text-xs text-rose-400">
              Taxa {{ (tx.card_fee_rate * 100).toFixed(1) }}%
            </span>
          </div>

          <div class="flex items-center gap-2 text-xs text-muted-foreground">
            <span v-if="tx.net_amount !== tx.amount">
              Líq. {{ formatCurrency(tx.net_amount) }}
            </span>
            <span v-if="tx.commission > 0" class="text-primary font-medium">
              Com. {{ formatCurrency(tx.commission) }}
            </span>
          </div>
        </div>

        <p v-if="tx.notes || tx.supplier" class="text-xs text-muted-foreground mt-2 italic">
          {{ tx.supplier ? `Fornecedor: ${tx.supplier}` : '' }}{{ tx.supplier && tx.notes ? ' · ' : '' }}{{ tx.notes }}
        </p>
      </div>

      <p v-if="!transactions?.length" class="text-center text-xs text-muted-foreground py-6">
        Nenhuma transação no período
      </p>
    </div>

    <!-- Resumo financeiro -->
    <Card class="p-4 space-y-3">
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div>
          <p class="text-xs text-muted-foreground">Faturamento Bruto</p>
          <p class="font-semibold text-sm mt-0.5">{{ formatCurrency(totalRevenue) }}</p>
        </div>
        <div>
          <p class="text-xs text-muted-foreground">Total Saídas</p>
          <p class="font-semibold text-sm mt-0.5 text-red-400">{{ formatCurrency(totalOut) }}</p>
        </div>
        <div>
          <p class="text-xs text-muted-foreground">Comissões ({{ commissionPct }}%)</p>
          <p class="font-semibold text-sm mt-0.5 text-primary">{{ formatCurrency(totalCommissions) }}</p>
        </div>
        <div>
          <p class="text-xs text-muted-foreground">Lucro Líquido</p>
          <p class="font-bold text-sm mt-0.5 text-primary">{{ formatCurrency(profit) }}</p>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  FileDown, ArrowUpRight, ArrowDownLeft,
  QrCode, CreditCard, Banknote,
} from 'lucide-vue-next'
import { Card }      from '@/components/ui/card'
import { Badge }     from '@/components/ui/badge'
import {
  Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow,
} from '@/components/ui/table'

const props = defineProps({
  transactions:      { type: Array,  default: () => [] },
  totalRevenue:      { type: Number, default: 0 },
  totalOut:          { type: Number, default: 0 },
  totalCommissions:  { type: Number, default: 0 },
  profit:            { type: Number, default: 0 },
  avgCommissionRate: { type: Number, default: 0 },
})

const emit = defineEmits(['export-pdf'])

const commissionPct = computed(() =>
  Math.round((props.avgCommissionRate ?? 0) * 100)
)

const formatCurrency = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v ?? 0)

const formatDate = (dateString) => {
  if (!dateString) return '—'
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  })
}

const methodLabel = (method) => ({
  pix:      'Pix',
  cartao:   'Cartão',
  dinheiro: 'Dinheiro',
}[method] ?? method)

const categoryLabel = (cat) => ({
  produtos:      'Produtos',
  equipamentos:  'Equipamentos',
  aluguel:       'Aluguel',
  marketing:     'Marketing',
  utilidades:    'Utilidades',
  salarios:      'Salários',
  manutencao:    'Manutenção',
  outros:        'Outros',
}[cat] ?? cat ?? '—')
</script>
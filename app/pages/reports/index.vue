<template>
  <div class="w-full flex flex-col gap-4">
    <div>
      <h1 class="text-xl font-bold">Reports</h1>
    </div>
    
    <div class="grid grid-cols-1 gap-4 md:gap-6">
      <div class="grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-4">
        <ReportPeriodSelector v-model="filter" class="col-span-1 md:col-span-4" />
        <ReportRevenueChart :daily-chart="report?.daily_chart" class="col-span-1 md:col-span-3"/>
        <ReportAvgTicket
          :avg-ticket="report?.avg_ticket"
          :daily-chart="report?.daily_chart"
          :primary-color="'#84cc16'"
        />
      </div>
    </div>

    <ReportTransactionsTable
      :transactions="report?.transactions"
      :total-revenue="report?.total_revenue"
      :total-out="report?.total_out"
      :total-commissions="report?.total_commissions"
      :profit="report?.profit"
      :avg-commission-rate="report?.avg_commission_rate"
      @export-pdf="handleExportPdf"
    />

  </div>
</template>

<script setup>
import ReportPeriodSelector    from '@/components/reports/ReportPeriodSelector.vue'
import ReportRevenueChart      from '@/components/reports/ReportRevenueChart.vue'
import ReportAvgTicket         from '@/components/reports/ReportAvgTicket.vue'
import ReportTransactionsTable from '@/components/reports/ReportTransactionsTable.vue'

definePageMeta({ middleware: 'auth' })

const filter = ref({ period: 'month' })

const buildParams = () => {
  const params = { ...filter.value }
  if (params.period === 'custom') delete params.period
  return params
}

const { data: report, refresh: refreshReport } = await useAsyncData(
  'reports',
  () => useReports().fetchReport(buildParams()),
)

watch(filter, () => refreshReport(), { deep: true })

const handleExportPdf = () => {
}
</script>
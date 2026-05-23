<template>
  <div class="w-full flex flex-col gap-4 md:gap-6">
    <Welcome :name="userData?.fantasy_name" />
    <div class="grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-3">
      <CardTotalBalance :totalBalance="dashboardData?.balance" :income="dashboardData?.total_in"
        :expenses="dashboardData?.total_out" />
      <CardNetProfit :net-profit="dashboardData?.monthly_goal" :net-profit-goal="dashboardData?.goal_progress_pct" />
      <div class="grid grid-cols-1 gap-4 md:gap-6">
        <CardTotalBalanceInDay :total-balance-in-day="dashboardData?.daily_earnings" />
        <CardTotalCommission :total-commission="dashboardData?.pending_commissions" />
      </div>
    </div>
    <div class="grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-2">
      <ShortCuts />
      <RecentActivities :recent-activities="dashboardData?.recent_activities || []" />
    </div>
  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })

import CardNetProfit from '~/components/dashboard/cardNetProfit.vue'
import CardTotalBalance from '~/components/dashboard/cardTotalBalance.vue'
import CardTotalBalanceInDay from '~/components/dashboard/cardTotalBalanceInDay.vue'
import CardTotalCommission from '~/components/dashboard/cardTotalCommissions.vue'
import RecentActivities from '~/components/dashboard/recentActivities.vue'
import ShortCuts from '~/components/dashboard/shortCuts.vue'
import Welcome from '~/components/dashboard/welcome.vue'


const [
  { data: dashboardData },
  { data: userData },
] = await Promise.all([
  useAsyncData('dashboard', () => useDashboard().fetchDashboardData()),
  useAsyncData('dashboard-user', () => useAuth().profile()),
])
</script>
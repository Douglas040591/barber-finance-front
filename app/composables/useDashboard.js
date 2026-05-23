export const useDashboard = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase
  const token = useCookie('access_token')
  const { $api } = useNuxtApp()

  const fetchDashboardData = async () => {
    try {
      const response = await $api(`${baseURL}/dashboard/`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token.value}`
        }
      })
      return response
    } catch (error) {
      return null
    }
  }

  return {
    fetchDashboardData
  }
}
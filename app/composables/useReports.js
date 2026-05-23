import { toast } from 'vue-sonner'

export const useReports = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase
  const token = useCookie('access_token')
  const { $api } = useNuxtApp()

  const fetchReport = async (params = {}) => {
    try {
      const query = new URLSearchParams()

      if (params.period && params.period !== 'custom') {
        query.set('period', params.period)
      }
      if (params.start_date) query.set('start_date', params.start_date)
      if (params.end_date) query.set('end_date', params.end_date)

      const qs = query.toString()
      const url = `${baseURL}/reports${qs ? `?${qs}` : ''}`

      const response = await $api(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      })

      return response
    } catch {
      toast('Erro ao carregar o relatório, tente novamente em instantes')
      return null
    }
  }

  return {
    fetchReport,
  }
}
import { toast } from 'vue-sonner'

export const useBarbers = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase
  const token = useCookie('access_token')
  const { $api } = useNuxtApp()

  const fetchBarbers = async () => {
    try {
      const response = await $api(`${baseURL}/barbers`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      })
      return response
    } catch {
      return null
    }
  }

  const fetchBarbersOverview = async () => {
    try {
      const response = await $api(`${baseURL}/barbers/overview`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      })
      return response
    } catch {
      return null
    }
  }

  const createBarber = async (data) => {
    try {
      const response = await $api(`${baseURL}/barbers`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
        body: data,
      })
      toast('Barbeiro criado com sucesso!')
      return response
    } catch {
      toast('Erro ao cadastrar o Barbeiro, tente novamente em instantes')
      return null
    }
  }

  const deleteBarber = async (id) => {
    try {
      const response = await $api(`${baseURL}/barbers/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      })
      toast('Barbeiro Desativado com sucesso!')
      return response
    } catch {
      toast('Erro ao desativar o barbeiro, tente novamente')
      return null
    }
  }

  return {
    fetchBarbers,
    createBarber,
    fetchBarbersOverview,
    deleteBarber
  }
}

import { toast } from 'vue-sonner'

export const useTransactions = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase
  const token = useCookie('access_token')
  const { $api } = useNuxtApp()

  const fetchTransactionData = async () => {
    try {
      const response = await $api(`${baseURL}/transactions`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token.value}` },
      })
      return response
    } catch {
      return null
    }
  }

  const fetchCashFlow = async () => {
    try {
      const response = await $api(`${baseURL}/dashboard/cashflow`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token.value}` },
      })
      return response
    } catch {
      return null
    }
  }

  const createTransaction = async (data) => {
    try {
      const response = await $api(`${baseURL}/transactions`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token.value}` },
        body: data,
      })
      toast('Transação criada com sucesso!')
      return response
    } catch {
      toast('Erro ao criar a transação, tente novamente')
      return null
    }
  }

  const updateTransaction = async (id, data) => {
    try {
      const response = await $api(`${baseURL}/transactions/${id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token.value}` },
        body: data,
      })
      toast('Transação atualizada com sucesso!')
      return response
    } catch {
      toast('Erro ao atualizar a transação, tente novamente')
      return null
    }
  }

  const deleteTransaction = async (id) => {
    try {
      const response = await $api(`${baseURL}/transactions/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token.value}` },
      })
      toast('Transação removida com sucesso!')
      return response
    } catch {
      toast('Erro ao remover a transação, tente novamente')
      return null
    }
  }

  return {
    fetchTransactionData,
    fetchCashFlow,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  }
}
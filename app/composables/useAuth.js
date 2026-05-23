import { toast } from 'vue-sonner'

export const useAuth = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  const accessToken = useCookie('access_token')
  const refreshToken = useCookie('refresh_token')

  const user = useState('user', () => null)
  const authenticated = useState('authenticated', () => false)
  
  const authFetch = async (url, options = {}) => {
    return await $fetch(url, {
      ...options,
      baseURL,
      headers: {
        Authorization: `Bearer ${accessToken.value}`,
        ...options.headers,
      },
      async onResponseError({ response, options }) {
        if (response.status === 401 && refreshToken.value) {
          const newToken = await refresh()
          if (newToken) {
            options.headers = {
              ...options.headers,
              Authorization: `Bearer ${newToken}`,
            }
            await $fetch(url, options)
          }
        }
      },
    })
  }

  const login = async (email, password) => {
    try {
      const response = await $fetch(`${baseURL}/auth/login`, {
        method: 'POST',
        body: { email, password },
      })

      accessToken.value = response.access_token
      refreshToken.value = response.refresh_token

      authenticated.value = true

      await profile()

      return true
    } catch (error) {
      toast('Algo deu errado. Verifique suas informações e tente novamente.')
      logout()
      return false
    }
  }

  const logout = () => {
    user.value = null
    authenticated.value = false

    accessToken.value = null
    refreshToken.value = null

    return navigateTo('/login')
  }

  const refresh = async () => {
    if (!refreshToken.value) {
      logout()
      return null
    }

    try {
      const response = await $fetch(`${baseURL}/auth/refresh`, {
        method: 'POST',
        body: {
          refresh_token: refreshToken.value,
        },
      })

      accessToken.value = response.access_token
      return response.access_token
    } catch (error) {
      logout()
      return null
    }
  }

  const profile = async () => {
    if (!accessToken.value) {
      if (refreshToken.value) await refresh()
      else return null
    }

    try {
      const data = await authFetch('/users/me')
      user.value = data
      authenticated.value = true
      return data
    } catch (error) {
      return null
    }
  }

  return {
    login,
    logout,
    profile,
    refresh,
    user,
    authenticated,
  }
}

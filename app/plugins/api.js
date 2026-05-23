// plugins/api.ts
export default defineNuxtPlugin((nuxtApp) => {
  const { refresh, authenticated } = useAuth()
  const accessToken = useCookie('access_token')

  const api = $fetch.create({
    baseURL: useRuntimeConfig().public.apiBase,

    onRequest({ options }) {
      if (accessToken.value) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${accessToken.value}`,
        }
      }
    },

    async onResponseError({ request, response, options }) {
      if (response.status === 401) {
        try {
          await refresh()

          return $fetch(request, {
            ...options,
            headers: {
              ...options.headers,
              Authorization: `Bearer ${accessToken.value}`,
            },
          })
        } catch (refreshError) {
          authenticated.value = false
          return navigateTo('/login')
        }
      }
    },
  })

  return {
    provide: { api },
  }
})
